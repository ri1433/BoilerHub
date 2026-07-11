#!/usr/bin/env python3
"""
BoilerHub Job Scraper — v2.0
Scrapes free job board APIs and SimplifyJobs/Pitt CSC repositories on GitHub for tech internships.
Filters them by target role, location, term, and keywords from data/job_settings.json.
Outputs results to data/job_listings.json.

Designed to run as a GitHub Action every 3 hours.
"""

import json
import hashlib
import os
import sys
import re
from datetime import datetime, timezone
from pathlib import Path
from bs4 import BeautifulSoup
import requests

# ── Paths ────────────────────────────────────────────────────────────────────
SCRIPT_DIR = Path(__file__).parent
PROJECT_DIR = SCRIPT_DIR.parent
DATA_DIR = PROJECT_DIR / "data"
SETTINGS_PATH = DATA_DIR / "job_settings.json"
LISTINGS_PATH = DATA_DIR / "job_listings.json"

MAX_LISTINGS = 200  # Keep last N listings max
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}


def load_settings():
    """Load search parameters from job_settings.json."""
    if SETTINGS_PATH.exists():
        try:
            with open(SETTINGS_PATH) as f:
                return json.load(f)
        except Exception as e:
            print(f"[Scraper] Warning: Failed to parse job_settings.json: {e}")
    return {
        "role": "Product Management Intern",
        "location": "USA",
        "term": "Spring 2027",
        "keywords": ["product management", "PM intern", "product intern", "APM", "associate product manager", "product manager", "product development"],
        "jobTypes": ["remote", "onsite", "hybrid"],
        "autoScrape": True
    }


def load_existing_listings():
    """Load existing scraped listings."""
    if LISTINGS_PATH.exists():
        try:
            with open(LISTINGS_PATH) as f:
                return json.load(f)
        except Exception as e:
            print(f"[Scraper] Warning: Failed to parse job_listings.json: {e}")
    return []


def generate_id(title, company, url):
    """Generate a deterministic ID for deduplication."""
    raw = f"{title}|{company}|{url}".lower().strip()
    return f"listing-{hashlib.md5(raw.encode()).hexdigest()[:12]}"


def extract_job_type(text):
    """Try to infer job type from text."""
    text_lower = text.lower()
    if "remote" in text_lower:
        return "remote"
    elif "hybrid" in text_lower:
        return "hybrid"
    elif "onsite" in text_lower or "on-site" in text_lower or "in-office" in text_lower:
        return "onsite"
    return "onsite"  # Default if not specified


def extract_salary(text):
    """Try to extract salary/pay info from text."""
    patterns = [
        r'\$[\d,]+(?:\.\d{2})?(?:\s*[-–]\s*\$[\d,]+(?:\.\d{2})?)?\s*(?:per\s+)?(?:hour|hr|/hr|/hour)',
        r'\$[\d,]+(?:\.\d{2})?(?:\s*[-–]\s*\$[\d,]+(?:\.\d{2})?)?\s*(?:per\s+)?(?:month|mo|/mo|/month)',
        r'\$[\d,]+(?:\.\d{2})?(?:\s*[-–]\s*\$[\d,]+(?:\.\d{2})?)?\s*(?:per\s+)?(?:year|yr|/yr|annually|annual)',
        r'\$[\d,]+\s*[-–]\s*\$[\d,]+',
    ]
    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            return match.group(0).strip()
    return ""


def clean_text(text):
    """Clean emojis and special characters from text."""
    text = text.replace('🔥', '').replace('🛂', '').replace('🇺🇸', '').replace('🔒', '').strip()
    # Strip leading/trailing symbols
    return re.sub(r'^\s*[↳\-\*•]\s*', '', text).strip()


# ── Scraping Handlers ────────────────────────────────────────────────────────

def scrape_github_simplify_repos(settings):
    """Scrape Pitt CSC / SimplifyJobs markdown tables from dev branch."""
    print("[Scraper] Fetching from SimplifyJobs GitHub repo...")
    listings = []
    
    pages = [
        ("README.md", "Summer 2026"),
        ("README-Off-Season.md", "Unspecified Term")
    ]
    
    for filename, default_term in pages:
        url = f"https://raw.githubusercontent.com/SimplifyJobs/Summer2026-Internships/dev/{filename}"
        try:
            resp = requests.get(url, headers=HEADERS, timeout=15)
            if resp.status_code != 200:
                print(f"  ✗ Failed to fetch {filename} (HTTP {resp.status_code})")
                continue
                
            soup = BeautifulSoup(resp.text, 'html.parser')
            tables = soup.find_all('table')
            
            for table in tables:
                # Skip inactive tables inside details blocks
                if table.find_parent('details'):
                    continue
                    
                headers = [th.text.strip().lower() for th in table.find_all('th')]
                if 'role' not in headers or 'company' not in headers:
                    continue
                    
                company_idx = headers.index('company')
                role_idx = headers.index('role')
                loc_idx = headers.index('location') if 'location' in headers else None
                app_idx = headers.index('application') if 'application' in headers else None
                term_idx = headers.index('terms') if 'terms' in headers else None
                
                tbody = table.find('tbody')
                if not tbody:
                    continue
                    
                for tr in tbody.find_all('tr'):
                    tds = tr.find_all('td')
                    if len(tds) <= max(company_idx, role_idx):
                        continue
                        
                    # Extract company name
                    company_cell = tds[company_idx]
                    company = clean_text(company_cell.text)
                    
                    # Extract role
                    role_cell = tds[role_idx]
                    title = clean_text(role_cell.text)
                    
                    # Extract location
                    location = "USA"
                    if loc_idx is not None and len(tds) > loc_idx:
                        loc_cell = tds[loc_idx]
                        # Replace <br> with comma for clean formatting
                        for br in loc_cell.find_all('br'):
                            br.replace_with(', ')
                        location = clean_text(loc_cell.text)
                        
                    # Extract term
                    term = default_term
                    if term_idx is not None and len(tds) > term_idx:
                        term = clean_text(tds[term_idx].text)
                        
                    # Extract URL
                    url_val = ""
                    if app_idx is not None and len(tds) > app_idx:
                        app_cell = tds[app_idx]
                        a_tags = app_cell.find_all('a')
                        if a_tags:
                            url_val = a_tags[0].get('href', '')
                            
                    listings.append({
                        "id": generate_id(title, company, url_val),
                        "title": title,
                        "company": company,
                        "location": location,
                        "jobType": extract_job_type(f"{title} {location}"),
                        "salary": "",
                        "startDate": term,
                        "url": url_val,
                        "source": f"SimplifyJobs ({filename})",
                        "dateFound": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                        "term": term
                    })
            print(f"  → Parsed {len(listings)} listings from {filename}")
        except Exception as e:
            print(f"  ✗ GitHub {filename} parser error: {e}")
            
    return listings


def scrape_remotive(settings):
    """Scrape Remotive API for remote jobs."""
    print("[Scraper] Fetching from Remotive API...")
    listings = []
    try:
        resp = requests.get(
            "https://remotive.com/api/remote-jobs",
            params={"category": "product", "limit": 40},
            headers=HEADERS,
            timeout=15
        )
        resp.raise_for_status()
        jobs = resp.json().get("jobs", [])

        for job in jobs:
            title = job.get("title", "")
            company = job.get("company_name", "")
            desc = job.get("description", "")
            url = job.get("url", "")
            location = job.get("candidate_required_location", "Remote")
            
            listings.append({
                "id": generate_id(title, company, url),
                "title": title,
                "company": company,
                "location": location,
                "jobType": "remote",
                "salary": extract_salary(f"{job.get('salary', '')} {desc}") or job.get("salary", ""),
                "startDate": "",
                "url": url,
                "source": "Remotive",
                "dateFound": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                "term": "unspecified"
            })
        print(f"  → Fetched {len(listings)} jobs from Remotive")
    except Exception as e:
        print(f"  ✗ Remotive error: {e}")
    return listings


def scrape_arbeitnow(settings):
    """Scrape Arbeitnow API."""
    print("[Scraper] Fetching from Arbeitnow API...")
    listings = []
    try:
        resp = requests.get(
            "https://www.arbeitnow.com/api/job-board-api",
            headers=HEADERS,
            timeout=15
        )
        resp.raise_for_status()
        jobs = resp.json().get("data", [])

        for job in jobs:
            title = job.get("title", "")
            company = job.get("company_name", "")
            desc = job.get("description", "")
            job_location = job.get("location", "")
            url = job.get("url", "")
            
            listings.append({
                "id": generate_id(title, company, url),
                "title": title,
                "company": company,
                "location": job_location,
                "jobType": "remote" if job.get("remote", False) else extract_job_type(f"{title} {desc}"),
                "salary": extract_salary(desc) or "",
                "startDate": "",
                "url": url,
                "source": "Arbeitnow",
                "dateFound": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                "term": "unspecified"
            })
        print(f"  → Fetched {len(listings)} jobs from Arbeitnow")
    except Exception as e:
        print(f"  ✗ Arbeitnow error: {e}")
    return listings


def scrape_the_muse(settings):
    """Scrape The Muse API for internships."""
    print("[Scraper] Fetching from The Muse API...")
    listings = []
    try:
        for page in range(1, 3):  # First 2 pages
            resp = requests.get(
                "https://www.themuse.com/api/public/jobs",
                params={
                    "category": "Product",
                    "level": "Internship",
                    "location": "United States",
                    "page": page
                },
                headers=HEADERS,
                timeout=15
            )
            if not resp.ok:
                break

            jobs = resp.json().get("results", [])
            if not jobs:
                break

            for job in jobs:
                title = job.get("name", "")
                company = job.get("company", {}).get("name", "")
                desc = job.get("contents", "")
                locations = job.get("locations", [])
                loc_str = ", ".join(l.get("name", "") for l in locations) if locations else "USA"
                url = f"https://www.themuse.com/jobs/{job.get('id', '')}"
                
                listings.append({
                    "id": generate_id(title, company, url),
                    "title": title,
                    "company": company,
                    "location": loc_str,
                    "jobType": extract_job_type(f"{title} {desc} {loc_str}"),
                    "salary": extract_salary(desc),
                    "startDate": "",
                    "url": url,
                    "source": "The Muse",
                    "dateFound": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                    "term": "unspecified"
                })
        print(f"  → Fetched {len(listings)} jobs from The Muse")
    except Exception as e:
        print(f"  ✗ The Muse error: {e}")
    return listings


# ── Filter Logic ─────────────────────────────────────────────────────────────

def matches_listing(listing, settings):
    """Filter listing based on settings."""
    title = listing.get("title", "").lower()
    company = listing.get("company", "").lower()
    keywords = settings.get("keywords", [])
    
    if not keywords:
        keywords = ["product", "pm", "apm"]
        
    # Check if any keyword matches
    has_keyword = any(kw.lower() in title or kw.lower() in company for kw in keywords)
    if not has_keyword:
        return False
        
    # Check for intern keyword if target role contains 'intern'
    settings_role = settings.get("role", "").lower()
    if "intern" in settings_role:
        if not any(x in title for x in ["intern", "coop", "co-op", "apprentice"]):
            return False
            
    # Term filtering
    settings_term = settings.get("term", "").strip().lower()
    listing_term = listing.get("term", "").strip().lower()
    
    # If the listing specifies an academic term, and the user specifies one, it must match
    if settings_term and settings_term != "all" and listing_term and listing_term != "unspecified term":
        if settings_term not in listing_term:
            return False
            
    # Location filtering
    settings_loc = settings.get("location", "").strip().lower()
    listing_loc = listing.get("location", "").strip().lower()
    
    if settings_loc and settings_loc != "all":
        if settings_loc == "usa" or settings_loc == "united states":
            us_states = ["al", "ak", "az", "ar", "ca", "co", "ct", "de", "fl", "ga", "hi", "id", "il", "in", "ia", "ks", "ky", "la", "me", "md", "ma", "mi", "mn", "ms", "mo", "mt", "ne", "nv", "nh", "nj", "nm", "ny", "nc", "nd", "oh", "ok", "or", "pa", "ri", "sc", "sd", "tn", "tx", "ut", "vt", "va", "wa", "wv", "wi", "wy", "dc", "pr", "vi"]
            is_us = any(x in listing_loc for x in ["us", "usa", "united states", "america", "remote"])
            is_state = any(listing_loc.endswith(f" {st}") or f", {st}" in listing_loc or f" {st} " in listing_loc for st in us_states)
            if not (is_us or is_state):
                return False
        else:
            if settings_loc not in listing_loc:
                return False
                
    return True


# ── Main Scrape Controller ───────────────────────────────────────────────────

def main():
    print("=" * 60)
    print("  BoilerHub Job Scraper v2.0")
    print(f"  Time: {datetime.now(timezone.utc).isoformat()}")
    print("=" * 60)

    settings = load_settings()
    print(f"\n[Config] Role: {settings.get('role', 'N/A')}")
    print(f"[Config] Location: {settings.get('location', 'N/A')}")
    print(f"[Config] Term: {settings.get('term', 'N/A')}")
    print(f"[Config] Keywords: {', '.join(settings.get('keywords', []))}")

    if not settings.get("autoScrape", True):
        print("\n[Info] Auto-scrape is disabled in settings. Exiting.")
        sys.exit(0)

    # Load existing listings for dedup
    existing = load_existing_listings()
    existing_ids = {l["id"] for l in existing}
    print(f"\n[Data] Existing listings: {len(existing)}")

    # Fetch from all sources
    raw_listings = []
    raw_listings.extend(scrape_github_simplify_repos(settings))
    raw_listings.extend(scrape_remotive(settings))
    raw_listings.extend(scrape_arbeitnow(settings))
    raw_listings.extend(scrape_the_muse(settings))

    # Apply filters & deduplicate
    added = 0
    new_listings = []
    
    # We want to keep matching listings
    for listing in raw_listings:
        if matches_listing(listing, settings):
            # Normalise the term shown in UI
            if not listing.get("startDate"):
                listing["startDate"] = settings.get("term") or "Spring 2027"
                
            if listing["id"] not in existing_ids:
                new_listings.append(listing)
                existing_ids.add(listing["id"])
                added += 1

    # Prepend new listings so they show at the top of the feed
    all_listings = new_listings + existing
    
    # Limit database size
    if len(all_listings) > MAX_LISTINGS:
        all_listings = all_listings[:MAX_LISTINGS]

    # Save to data directory
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with open(LISTINGS_PATH, "w") as f:
        json.dump(all_listings, f, indent=2)

    print(f"\n{'=' * 60}")
    print(f"  Results: {added} new matching listings found ({len(all_listings)} total in list)")
    print(f"  Output: {LISTINGS_PATH}")
    print(f"{'=' * 60}")


if __name__ == "__main__":
    main()
