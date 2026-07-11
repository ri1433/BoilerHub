#!/usr/bin/env python3
"""
BoilerHub Local Server — v3.0
Run: python3 server.py
Then open: http://localhost:8765
Data is stored in ./data/*.json files (persist across browser sessions).
"""

import http.server
import json
import os
import csv
import io
import urllib.parse
import subprocess
from datetime import datetime, timezone
import threading
import shutil
import re
from pathlib import Path

PORT = 8765
BASE_DIR = Path(__file__).parent
DATA_DIR = BASE_DIR / "data"
CAREER_OPS_DIR = BASE_DIR / "career-ops"

def load_global_env():
    global PORT
    env_file = BASE_DIR / ".env"
    
    # Fallback to copy from example if it doesn't exist yet
    if not env_file.exists():
        example_file = CAREER_OPS_DIR / ".env.example"
        if example_file.exists():
            shutil.copy(example_file, env_file)
            print(f"[BoilerHub] Initialized global .env from {example_file}")
            
    if env_file.exists():
        content = env_file.read_text(encoding="utf-8")
        for line in content.split("\n"):
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if "=" in line:
                parts = line.split("=", 1)
                key = parts[0].strip()
                val = parts[1].strip().strip('"').strip("'")
                os.environ[key] = val
                
        # Also write the synchronized .env directly to career-ops/.env
        try:
            target_env = CAREER_OPS_DIR / ".env"
            target_env.write_text(content, encoding="utf-8")
        except Exception as e:
            print(f"[BoilerHub] Warning: Failed to sync .env to career-ops: {e}")
            
        # Dynamically set port if configured
        port_val = os.environ.get("PORT") or os.environ.get("BOILERHUB_PORT")
        if port_val:
            try:
                PORT = int(port_val)
            except ValueError:
                pass

def check_and_install_cops_deps():
    if not CAREER_OPS_DIR.exists():
        print(f"[BoilerHub] Warning: Career-Ops directory not found at {CAREER_OPS_DIR}")
        return

    node_modules = CAREER_OPS_DIR / "node_modules"
    if not node_modules.exists():
        print("[BoilerHub] node_modules not found in career-ops. Starting background npm install...")
        
        def run_install():
            try:
                # 1. Run npm install
                res = subprocess.run(["npm", "install"], cwd=str(CAREER_OPS_DIR), capture_output=True, text=True)
                if res.returncode == 0:
                    print("[BoilerHub] npm install completed successfully.")
                else:
                    print(f"[BoilerHub] npm install failed: {res.stderr}")
                    return
                
                # 2. Run playwright install
                print("[BoilerHub] Installing Playwright Chromium browser...")
                res_playwright = subprocess.run(["npx", "playwright", "install", "chromium"], cwd=str(CAREER_OPS_DIR), capture_output=True, text=True)
                if res_playwright.returncode == 0:
                    print("[BoilerHub] Playwright Chromium installed successfully.")
                else:
                    print(f"[BoilerHub] Playwright install failed: {res_playwright.stderr}")
            except Exception as e:
                print(f"[BoilerHub] Error installing career-ops dependencies: {e}")
                
        threading.Thread(target=run_install, daemon=True).start()
    else:
        print("[BoilerHub] Career-Ops dependencies already present.")


# ── Default seed data (used only on first run) ────────────────────────────────
DEFAULTS = {
    "expenses": [
        {"id": "exp-1", "desc": "Purdue Bookstore Textbooks", "amount": 145.00, "category": "academic", "date": "2026-08-25"},
        {"id": "exp-2", "desc": "Boba Tea at State Street",   "amount": 6.50,   "category": "dining",   "date": "2026-08-27"},
        {"id": "exp-3", "desc": "Target Run (Indian Spices)", "amount": 18.50,  "category": "misc",     "date": "2026-08-28"}
    ],
    "fixed_costs": {"rent": 650, "utilities": 50, "internet": 20, "budget_limit": 1000},
    "courses": [
        {"code": "SYS 500", "name": "Systems Engineering",              "prof": "Dr. A. Smith", "loc": "Rawls Hall 2020",   "schedule": "Mon/Wed 1:30 PM - 2:45 PM",  "credits": 3},
        {"code": "MGMT 600","name": "Financial Management",             "prof": "Dr. B. Jones", "loc": "Rawls Hall 1010",   "schedule": "Tue/Thu 10:30 AM - 11:45 AM","credits": 3},
        {"code": "IE 546",  "name": "Economic Decisions in Engineering","prof": "Dr. C. Davis", "loc": "Grissom Hall 130",  "schedule": "Mon/Wed 3:00 PM - 4:15 PM",  "credits": 3}
    ],
    "calendar": [
        {"id": "cal-e-1",  "title": "SYS 500 Class",            "type": "class",    "day": "Monday",    "time": "1:30 PM",  "desc": "Rawls 2020"},
        {"id": "cal-e-2",  "title": "IE 546 Class",             "type": "class",    "day": "Monday",    "time": "3:00 PM",  "desc": "Grissom 130"},
        {"id": "cal-e-3",  "title": "MGMT 600 Class",           "type": "class",    "day": "Tuesday",   "time": "10:30 AM", "desc": "Rawls 1010"},
        {"id": "cal-e-4",  "title": "SYS 500 Class",            "type": "class",    "day": "Wednesday", "time": "1:30 PM",  "desc": "Rawls 2020"},
        {"id": "cal-e-5",  "title": "IE 546 Class",             "type": "class",    "day": "Wednesday", "time": "3:00 PM",  "desc": "Grissom 130"},
        {"id": "cal-e-6",  "title": "MGMT 600 Class",           "type": "class",    "day": "Thursday",  "time": "10:30 AM", "desc": "Rawls 1010"},
        {"id": "cal-e-7",  "title": "Trash & Recycling Duty",   "type": "chore",    "day": "Tuesday",   "time": "7:00 PM",  "desc": "Rishith's turn this week"},
        {"id": "cal-e-8",  "title": "Kitchen Counter Wipe",     "type": "chore",    "day": "Thursday",  "time": "6:00 PM",  "desc": "Rotate: Rishith & B"},
        {"id": "cal-e-9",  "title": "Common Room Vacuuming",    "type": "chore",    "day": "Saturday",  "time": "11:00 AM", "desc": "Shared deep clean"},
        {"id": "cal-e-10", "title": "Fridge Shelf Wipe",        "type": "chore",    "day": "Sunday",    "time": "5:00 PM",  "desc": "Shared chore"}
    ],
    "planner": {
        "Monday":    {"breakfast": "oats-pb-banana",       "lunch": "pasta-creamy-tofu",         "dinner": "pasta-creamy-tofu"},
        "Tuesday":   {"breakfast": "oats-pb-banana",       "lunch": "pasta-creamy-tofu",         "dinner": "scramble-wrap"},
        "Wednesday": {"breakfast": "oats-overnight-berry", "lunch": "mediterranean-bowl-tofu",   "dinner": "mediterranean-bowl-tofu"},
        "Thursday":  {"breakfast": "oats-overnight-berry", "lunch": "mediterranean-bowl-tofu",   "dinner": "paneer-tikka-wrap"},
        "Friday":    {"breakfast": "oats-pb-banana",       "lunch": "paneer-tikka-wrap",         "dinner": "pasta-chicken"},
        "Saturday":  {"breakfast": "oats-savory-egg",      "lunch": "pasta-chicken",             "dinner": "mediterranean-bowl-chicken"},
        "Sunday":    {"breakfast": "oats-overnight-berry", "lunch": "mediterranean-bowl-chicken","dinner": "chickpea-curry"}
    },
    "assignments": [
        {"id": "task-1", "title": "Homework 1 - Requirements Engineering", "course": "SYS 500",       "due": "2026-09-10", "completed": False},
        {"id": "task-2", "title": "Case Study 1 - Cash Flow Analysis",     "course": "MGMT 600",      "due": "2026-09-15", "completed": False},
        {"id": "task-3", "title": "IE 546 Midterm Prep Quiz",              "course": "IE 546",        "due": "2026-09-22", "completed": False},
        {"id": "task-4", "title": "Purchase Textbooks",                    "course": "General Tasks", "due": "2026-08-30", "completed": True}
    ],
    "groceries_checked": {},
    "quantities": {},
    "jobs": [],
    "job_settings": {"role": "Product Management Intern", "location": "USA", "term": "Spring 2027", "keywords": ["product management", "PM intern", "product intern", "APM", "associate product manager"], "jobTypes": ["remote", "onsite", "hybrid"], "autoScrape": True},
    "job_listings": []
}

VALID_KEYS = set(DEFAULTS.keys())


# ── File helpers ──────────────────────────────────────────────────────────────
def ensure_data_dir():
    DATA_DIR.mkdir(exist_ok=True)
    for key, value in DEFAULTS.items():
        fpath = DATA_DIR / f"{key}.json"
        if not fpath.exists():
            with open(fpath, "w") as f:
                json.dump(value, f, indent=2)
    print(f"[BoilerHub] Data folder ready: {DATA_DIR}")


def load_pdf_index():
    index_path = CAREER_OPS_DIR / "data" / "pdf-index.tsv"
    if not index_path.exists():
        return {}
    mapping = {}
    try:
        content = index_path.read_text(encoding='utf-8')
        for line in content.split('\n'):
            line_strip = line.strip()
            if not line_strip or line_strip.startswith('#'):
                continue
            parts = line_strip.split('\t')
            if len(parts) >= 2:
                rep_num = parts[0].strip()
                pdf_path = parts[1].strip()
                pdf_filename = pdf_path.replace("output/", "").strip()
                key = str(int(rep_num)) if rep_num.isdigit() else rep_num
                mapping[key] = pdf_filename
    except Exception as e:
        print(f"[BoilerHub] Error parsing pdf-index.tsv: {e}")
    return mapping


def load_cops_applications():
    md_path = CAREER_OPS_DIR / "data" / "applications.md"
    if not md_path.exists():
        return []
    
    pdf_mapping = load_pdf_index()
    rows = []
    try:
        content = md_path.read_text(encoding='utf-8')
        for raw in content.split('\n'):
            line = raw.strip()
            if not line.startswith('|'):
                continue
            cells = [c.strip() for c in line.split('|')[1:-1]]
            if len(cells) < 8:
                continue
            # Skip header or divider lines
            if cells[0] == '#' or all(char == '-' or char == ':' for char in cells[0] if char.strip()):
                continue
            
            n = cells[0]
            date = cells[1]
            company = cells[2]
            role = cells[3]
            score = cells[4]
            status = cells[5]
            pdf = cells[6]
            report = cells[7]
            notes = " | ".join(cells[8:])
            
            # Check pdf-index.tsv first
            n_key = str(int(n)) if n.isdigit() else n
            pdf_path = pdf_mapping.get(n_key, "")
            
            # Fallback to applications.md parser
            if not pdf_path:
                if "(" in pdf and ")" in pdf:
                    match = re.search(r'\[.*?\]\((.*?)\)', pdf)
                    if match:
                        pdf_path = match.group(1).replace("output/", "").strip()
                elif pdf and pdf != "❌":
                    pdf_path = pdf.replace("output/", "").strip()
            
            rows.append({
                "n": int(n) if n.isdigit() else n,
                "date": date,
                "company": company,
                "role": role,
                "score": score,
                "status": status,
                "pdf": "✅" if pdf_path else "❌",
                "pdfPath": pdf_path,
                "report": report,
                "notes": notes
            })
    except Exception as e:
        print(f"[BoilerHub] Error parsing applications.md: {e}")
    return rows


def load_all_data():
    result = {}
    for key in VALID_KEYS:
        fpath = DATA_DIR / f"{key}.json"
        if fpath.exists():
            with open(fpath) as f:
                result[key] = json.load(f)
        else:
            result[key] = DEFAULTS[key]
            
    cops_apps = load_cops_applications()
    calendar_events = result.get("calendar", [])
    
    interview_map = {}
    for evt in calendar_events:
        if isinstance(evt, dict) and evt.get("id", "").startswith("cal-e-interview-cops-"):
            try:
                row_num = evt["id"].split("-")[-1]
                desc = evt.get("desc", "")
                date_part = ""
                if "Date:" in desc:
                    date_part = desc.split("|")[0].replace("Date:", "").strip()
                interview_map[row_num] = {
                    "date": date_part,
                    "time": evt.get("time", "")
                }
            except Exception:
                pass
                
    cops_jobs = []
    for app in cops_apps:
        row_num = str(app["n"])
        status = app["status"].lower()
        if status in ('responded', 'applied'):
            mapped_status = 'applied'
        elif status == 'interview':
            mapped_status = 'interview'
        elif status == 'offer':
            mapped_status = 'offer'
        elif status == 'rejected':
            mapped_status = 'rejected'
        else:
            mapped_status = 'discovered'
            
        job = {
            "id": f"cops-{row_num}",
            "company": app["company"],
            "title": app["role"],
            "status": mapped_status,
            "location": "",
            "jobType": "onsite",
            "salary": "",
            "startDate": "",
            "url": "",
            "source": "Career-Ops",
            "dateFound": app["date"],
            "notes": app["notes"],
            "score": app["score"],
            "pdf": app["pdf"],
            "pdfPath": app.get("pdfPath", ""),
            "report": app["report"]
        }
        if row_num in interview_map:
            job["interviewDate"] = interview_map[row_num]["date"]
            job["interviewTime"] = interview_map[row_num]["time"]
            
        cops_jobs.append(job)
        
    native_jobs = [j for j in result.get("jobs", []) if not str(j.get("id", "")).startswith("cops-")]
    result["jobs"] = native_jobs + cops_jobs
    return result


def save_key(key, value):
    fpath = DATA_DIR / f"{key}.json"
    with open(fpath, "w") as f:
        json.dump(value, f, indent=2)


# ── HTTP Handler ──────────────────────────────────────────────────────────────
class BoilerHubHandler(http.server.BaseHTTPRequestHandler):

    def do_OPTIONS(self):
        self.send_response(200)
        self._cors()
        self.end_headers()

    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path
        if path in ("/", "/index.html"):
            self._serve_static("index.html", "text/html; charset=utf-8")
        elif path.startswith("/assets/"):
            ext = path.split(".")[-1].lower()
            ctype = "application/octet-stream"
            if ext == "js":
                ctype = "application/javascript; charset=utf-8"
            elif ext == "css":
                ctype = "text/css; charset=utf-8"
            elif ext in ("png", "jpg", "jpeg", "gif", "svg", "webp"):
                ctype = f"image/{ext}"
            self._serve_static(path.lstrip("/"), ctype)
        elif path == "/api/load":
            self._api_load()
        elif path.startswith("/api/export/"):
            self._api_export(path.split("/")[-1])
        elif path == "/api/cops/doctor":
            self._api_cops_doctor()
        elif path == "/api/cops/inbox":
            self._api_cops_inbox()
        elif path == "/api/cops/applications":
            self._api_cops_applications()
        elif path.startswith("/api/cops/read_file"):
            self._api_cops_read_file()
        elif path.startswith("/api/cops/output/"):
            file_name = path.replace("/api/cops/output/", "")
            target_path = (CAREER_OPS_DIR / "output" / file_name).resolve()
            if not str(target_path).startswith(str((CAREER_OPS_DIR / "output").resolve())):
                self.send_error(403, "Access denied")
                return
            if not target_path.exists():
                self.send_error(404, "File not found")
                return
            self.send_response(200)
            if file_name.endswith(".pdf"):
                self.send_header("Content-Type", "application/pdf")
            else:
                self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(target_path.stat().st_size))
            self._cors()
            self.end_headers()
            self.wfile.write(target_path.read_bytes())
        else:
            # SPA fallback: serve index.html for client-side routes
            if not path.startswith("/api/") and "." not in path.split("/")[-1]:
                self._serve_static("index.html", "text/html; charset=utf-8")
            else:
                self.send_error(404, "Not found")

    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        if path == "/api/save":
            self._api_save()
        elif path == "/api/cops/save_file":
            self._api_cops_save_file()
        elif path == "/api/cops/status":
            self._api_cops_status()
        elif path == "/api/cops/delete":
            self._api_cops_delete()
        elif path == "/api/cops/add_inbox":
            self._api_cops_add_inbox()
        elif path == "/api/cops/add_application":
            self._api_cops_add_application()
        elif path == "/api/cops/run":
            self._api_cops_run()
        elif path == "/api/cops/clear_inbox":
            self._api_cops_clear_inbox()
        elif path == "/api/cops/clear_posting":
            self._api_cops_clear_posting()
        elif path == "/api/cops/upload_pdf_cv":
            self._api_cops_upload_pdf_cv()
        else:
            self.send_error(404, "Not found")

    def _serve_static(self, rel_path, content_type):
        fpath = (BASE_DIR / "frontend" / "dist" / rel_path).resolve()
        dist_dir = (BASE_DIR / "frontend" / "dist").resolve()
        # Security check: ensure path stays inside the build folder
        if not str(fpath).startswith(str(dist_dir)):
            self.send_error(403, "Access denied")
            return
        if not fpath.exists() or fpath.is_dir():
            self.send_error(404, f"{rel_path} not found")
            return
        data = fpath.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self._cors()
        self.end_headers()
        self.wfile.write(data)

    def _api_load(self):
        body = json.dumps(load_all_data()).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self._cors()
        self.end_headers()
        self.wfile.write(body)

    def _api_save(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw)
            key = payload.get("key", "")
            value = payload.get("value")
            if key not in VALID_KEYS:
                self.send_error(400, f"Unknown key: {key}")
                return
            save_key(key, value)
            resp = json.dumps({"ok": True, "key": key}).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(resp)))
            self._cors()
            self.end_headers()
            self.wfile.write(resp)
        except Exception as exc:
            self.send_error(500, str(exc))

    def _api_export(self, export_type):
        data = load_all_data()
        buf = io.StringIO()
        writer = csv.writer(buf)

        if export_type == "expenses":
            writer.writerow(["Description", "Amount ($)", "Category", "Date"])
            for e in data.get("expenses", []):
                writer.writerow([e.get("desc",""), e.get("amount",0), e.get("category",""), e.get("date","")])
            filename = "BoilerHub_Expenses.csv"
        elif export_type == "fixed_costs":
            fc = data.get("fixed_costs", {})
            writer.writerow(["Item", "Monthly Amount ($)"])
            writer.writerow(["Rent (Station 21)",  fc.get("rent", 0)])
            writer.writerow(["Utilities (Shared)", fc.get("utilities", 0)])
            writer.writerow(["Internet (Shared)",  fc.get("internet", 0)])
            filename = "BoilerHub_FixedCosts.csv"
        elif export_type == "classes":
            writer.writerow(["Code", "Name", "Professor", "Location", "Schedule", "Credits"])
            for c in data.get("courses", []):
                writer.writerow([c.get("code",""), c.get("name",""), c.get("prof",""),
                                  c.get("loc",""), c.get("schedule",""), c.get("credits",0)])
            filename = "BoilerHub_Classes.csv"
        elif export_type == "calendar":
            writer.writerow(["Title", "Type", "Day", "Time", "Details"])
            for e in data.get("calendar", []):
                writer.writerow([e.get("title",""), e.get("type",""), e.get("day",""),
                                  e.get("time",""), e.get("desc","")])
            filename = "BoilerHub_Calendar.csv"
        elif export_type == "meals":
            writer.writerow(["Day", "Breakfast ID", "Lunch ID", "Dinner ID"])
            for day, meals in data.get("planner", {}).items():
                writer.writerow([day, meals.get("breakfast",""), meals.get("lunch",""), meals.get("dinner","")])
            filename = "BoilerHub_MealPlan.csv"
        elif export_type == "assignments":
            writer.writerow(["Title", "Course", "Due Date", "Completed"])
            for a in data.get("assignments", []):
                writer.writerow([a.get("title",""), a.get("course",""), a.get("due",""),
                                  "Yes" if a.get("completed") else "No"])
            filename = "BoilerHub_Assignments.csv"
        elif export_type == "jobs":
            writer.writerow(["Title", "Company", "Location", "Job Type", "Salary", "Start Date", "URL", "Source", "Status", "Date Found", "Date Applied", "Interview Date", "Interview Time", "Notes"])
            for j in data.get("jobs", []):
                writer.writerow([j.get("title",""), j.get("company",""), j.get("location",""),
                                  j.get("jobType",""), j.get("salary",""), j.get("startDate",""),
                                  j.get("url",""), j.get("source",""), j.get("status",""),
                                  j.get("dateFound",""), j.get("dateApplied",""),
                                  j.get("interviewDate",""), j.get("interviewTime",""), j.get("notes","")])
            filename = "BoilerHub_Jobs.csv"
        elif export_type == "job_listings":
            writer.writerow(["Title", "Company", "Location", "Job Type", "Salary", "Start Date", "URL", "Source", "Date Found"])
            for j in data.get("job_listings", []):
                writer.writerow([j.get("title",""), j.get("company",""), j.get("location",""),
                                  j.get("jobType",""), j.get("salary",""), j.get("startDate",""),
                                  j.get("url",""), j.get("source",""), j.get("dateFound","")])
            filename = "BoilerHub_JobListings.csv"
        else:
            self.send_error(404, f"Unknown export type: {export_type}")
            return

        csv_bytes = ("\ufeff" + buf.getvalue()).encode("utf-8")  # BOM for Excel
        self.send_response(200)
        self.send_header("Content-Type", "text/csv; charset=utf-8")
        self.send_header("Content-Disposition", f'attachment; filename="{filename}"')
        self.send_header("Content-Length", str(len(csv_bytes)))
        self._cors()
        self.end_headers()
        self.wfile.write(csv_bytes)

    # ── Career-Ops Endpoints ─────────────────────────────────────────────────
    def _send_json(self, data, status=200):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self._cors()
        self.end_headers()
        self.wfile.write(body)

    def _api_cops_doctor(self):
        try:
            res = subprocess.run(["node", "doctor.mjs", "--json"], cwd=str(CAREER_OPS_DIR), capture_output=True, text=True)
            if res.returncode == 0:
                self._send_json(json.loads(res.stdout))
            else:
                self._send_json({"error": "doctor failed", "details": res.stderr}, 500)
        except Exception as e:
            # Fallback when Node/scripts aren't fully ready yet to prevent UI crashes
            missing = []
            for file in ["cv.md", "config/profile.yml", "modes/_profile.md", "portals.yml"]:
                if not (CAREER_OPS_DIR / file).exists():
                    missing.append(file)
            self._send_json({
                "onboardingNeeded": len(missing) > 0,
                "missing": missing,
                "warnings": [],
                "autoCopied": [],
                "plugins": [],
                "error": str(e)
            })

    def _api_cops_inbox(self):
        code = """
        const fs = require('fs');
        const path = require('path');
        const mdPath = path.join(process.cwd(), 'data', 'pipeline.md');
        if (!fs.existsSync(mdPath)) { console.log('[]'); process.exit(0); }
        const md = fs.readFileSync(mdPath, 'utf8');
        const jobs = [];
        for (const line of md.split('\\n')) {
          const m = line.match(/^\\s*-\\s*\\[([ xX])\\]\\s*(.+)$/);
          if (!m) continue;
          const parts = m[2].split('|').map((s) => s.trim());
          if (parts.length < 3 || !parts[0]) continue;
          jobs.push({
            done: m[1].toLowerCase() === 'x',
            url: parts[0],
            company: parts[1],
            role: parts[2],
            location: parts[3] || undefined,
            compensation: parts[4] || undefined,
          });
        }
        console.log(JSON.stringify(jobs));
        """
        try:
            res = subprocess.run(["node", "-e", code], cwd=str(CAREER_OPS_DIR), capture_output=True, text=True)
            self._send_json(json.loads(res.stdout))
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_applications(self):
        try:
            self._send_json(load_cops_applications())
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_read_file(self):
        query = urllib.parse.urlparse(self.path).query
        params = urllib.parse.parse_qs(query)
        file_param = params.get("file", [""])[0]
        if not file_param:
            self.send_error(400, "file param required")
            return
        try:
            # Handle global .env routing
            if file_param == ".env":
                target_path = BASE_DIR / ".env"
            else:
                target_path = (CAREER_OPS_DIR / file_param).resolve()
                if not str(target_path).startswith(str(CAREER_OPS_DIR.resolve())):
                    self.send_error(403, "Access denied")
                    return
            
            if not target_path.exists():
                # Special fallback for .env
                if file_param == ".env":
                    example_path = CAREER_OPS_DIR / ".env.example"
                else:
                    example_path = (CAREER_OPS_DIR / file_param.replace(".yml", ".example.yml").replace(".md", ".template.md"))
                
                if example_path.exists():
                    self._send_json({"content": example_path.read_text(encoding="utf-8"), "isExample": True})
                else:
                    self._send_json({"content": ""})
                return
            self._send_json({"content": target_path.read_text(encoding="utf-8")})
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_save_file(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw)
            file_param = payload.get("file", "")
            content = payload.get("content", "")
            if not file_param:
                self.send_error(400, "file field required")
                return
                
            # Handle global .env routing
            if file_param == ".env":
                target_path = BASE_DIR / ".env"
            else:
                target_path = (CAREER_OPS_DIR / file_param).resolve()
                if not str(target_path).startswith(str(CAREER_OPS_DIR.resolve())):
                    self.send_error(403, "Access denied")
                    return
            
            # Ensure parent folder exists
            target_path.parent.mkdir(parents=True, exist_ok=True)
            # Atomic write
            temp_file = target_path.with_suffix(target_path.suffix + ".tmp")
            with open(temp_file, "w", encoding="utf-8") as f:
                f.write(content)
            temp_file.replace(target_path)
            
            # If we updated the global .env, reload variables and sync to career-ops
            if file_param == ".env":
                load_global_env()
                
            self._send_json({"ok": True})
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_status(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw)
            n = payload.get("n")
            status = payload.get("status")
            if not n or not status:
                self.send_error(400, "n and status required")
                return
            
            md_path = CAREER_OPS_DIR / "data" / "applications.md"
            if not md_path.exists():
                self._send_json({"error": "tracker file not found"}, 404)
                return
            
            content = md_path.read_text(encoding='utf-8')
            lines = content.split('\n')
            
            # Find the status column index from the header row
            status_idx = 5  # default: 0-indexed columns after splitting by |
            for line in lines:
                if not line.strip().startswith('|'):
                    continue
                cells = [c.strip().lower() for c in line.split('|')[1:-1]]
                idx = next((i for i, c in enumerate(cells) if c == 'status'), -1)
                if idx >= 0:
                    status_idx = idx
                    break
                # If we hit the divider row, stop looking
                if cells and all(ch in '-:' for ch in cells[0] if ch.strip()):
                    break
            
            # Find and update the matching row
            target_n = str(n).strip()
            changed = False
            for i, line in enumerate(lines):
                if not line.strip().startswith('|'):
                    continue
                parts = line.split('|')
                if len(parts) < 8:
                    continue
                # parts[0] is empty (before first |), parts[1] is the # column
                row_n = parts[1].strip()
                # Match with zero-padding awareness: "001" matches 1, "1" matches "001"
                try:
                    if int(row_n) == int(target_n):
                        parts[status_idx + 1] = f' {status} '
                        lines[i] = '|'.join(parts)
                        changed = True
                        break
                except ValueError:
                    if row_n == target_n:
                        parts[status_idx + 1] = f' {status} '
                        lines[i] = '|'.join(parts)
                        changed = True
                        break
            
            if changed:
                tmp_path = md_path.with_suffix('.tmp')
                tmp_path.write_text('\n'.join(lines), encoding='utf-8')
                tmp_path.rename(md_path)
                self._send_json({"ok": True, "status": status})
            else:
                self._send_json({"error": f"row {target_n} not found"}, 404)
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_delete(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw)
            n = payload.get("n")
            if not n:
                self.send_error(400, "n field required")
                return
            res = subprocess.run(["node", "tracker.mjs", "delete", "--num", str(n)], cwd=str(CAREER_OPS_DIR), capture_output=True, text=True)
            if res.returncode == 0:
                self._send_json({"ok": True})
            else:
                self._send_json({"error": res.stderr}, 500)
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_add_inbox(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw)
            url = payload.get("url", "").strip()
            company = payload.get("company", "").strip()
            role = payload.get("role", "").strip()
            location = payload.get("location", "").strip() or "Remote"
            compensation = payload.get("compensation", "").strip() or "—"
            
            if not url or not company or not role:
                self.send_error(400, "url, company, and role are required")
                return
            
            file = CAREER_OPS_DIR / "data" / "pipeline.md"
            if not file.exists():
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_text("# Pipeline — Pending URLs\n\n## Pending\n\n## Processed\n", encoding="utf-8")
                
            # Read and inject under "## Pending"
            md = file.read_text(encoding="utf-8")
            new_row = f"- [ ] {url} | {company} | {role} | {location} | {compensation}"
            
            # Simple insertion logic
            if "## Pending" in md:
                parts = md.split("## Pending")
                md = parts[0] + "## Pending\n" + new_row + "\n" + parts[1].lstrip()
            else:
                md += f"\n{new_row}\n"
                
            # Atomic write
            temp_file = file.with_suffix(file.suffix + ".tmp")
            with open(temp_file, "w", encoding="utf-8") as f:
                f.write(md)
            temp_file.replace(file)
            
            self._send_json({"ok": True})
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_add_application(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw)
            date = payload.get("date", "").strip() or datetime.now(timezone.utc).strftime("%Y-%m-%d")
            company = payload.get("company", "").strip()
            role = payload.get("role", "").strip()
            status = payload.get("status", "Applied").strip()
            score = payload.get("score", "—").strip()
            notes = payload.get("notes", "").strip() or "Added manually via BoilerHub"
            pdf = "❌"
            report = "—"
            
            if not company or not role:
                self.send_error(400, "company and role are required")
                return
            
            # Execute inline JS to write applications.md atomically and increment id
            code = """
            const fs = require('fs');
            const path = require('path');
            const file = path.join(process.cwd(), 'data', 'applications.md');
            if (!fs.existsSync(file)) {
              const HEADER = '| # | Date | Company | Role | Score | Status | PDF | Report | Notes |\\n';
              const SEPARATOR = '|---|------|---------|------|-------|--------|-----|--------|-------|\\n';
              fs.mkdirSync(path.dirname(file), { recursive: true });
              fs.writeFileSync(file, HEADER + SEPARATOR, 'utf8');
            }
            let md = fs.readFileSync(file, 'utf8');
            const lines = md.split('\\n');
            let maxN = 0;
            for (const l of lines) {
              if (!l.trim().startsWith('|')) continue;
              const parts = l.split('|').map(c => c.trim());
              if (parts.length < 8) continue;
              const n = parseInt(parts[1], 10);
              if (!isNaN(n) && n > maxN) maxN = n;
            }
            const nextN = String(maxN + 1).padStart(3, '0');
            const row = `| ${nextN} | %s | %s | %s | %s | %s | %s | %s | %s |\\n`;
            fs.appendFileSync(file, row, 'utf8');
            console.log(JSON.stringify({ok: true, n: nextN}));
            """ % (date, company, role, score, status, pdf, report, notes)
            
            res = subprocess.run(["node", "-e", code], cwd=str(CAREER_OPS_DIR), capture_output=True, text=True)
            self._send_json(json.loads(res.stdout))
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_clear_inbox(self):
        """Clear all pending (unchecked) entries from pipeline.md"""
        try:
            file = CAREER_OPS_DIR / "data" / "pipeline.md"
            if not file.exists():
                self._send_json({"ok": True, "cleared": 0})
                return
            md = file.read_text(encoding="utf-8")
            kept = []
            cleared = 0
            for line in md.split("\n"):
                if line.strip().startswith("- [ ]"):
                    cleared += 1
                else:
                    kept.append(line)
            file.write_text("\n".join(kept), encoding="utf-8")
            self._send_json({"ok": True, "cleared": cleared})
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_clear_posting(self):
        """Clear a single pending posting identified by its URL"""
        try:
            length = int(self.headers.get("Content-Length", 0))
            raw = self.rfile.read(length)
            payload = json.loads(raw)
            target_url = payload.get("url", "").strip()
            file = CAREER_OPS_DIR / "data" / "pipeline.md"
            if not file.exists():
                self._send_json({"ok": False, "error": "pipeline.md not found"}, 404)
                return
            md = file.read_text(encoding="utf-8")
            lines = md.split("\n")
            new_lines = []
            removed = 0
            for line in lines:
                if line.strip().startswith("- [ ]") and target_url in line:
                    removed += 1
                    continue
                new_lines.append(line)
            file.write_text("\n".join(new_lines), encoding="utf-8")
            self._send_json({"ok": True, "removed": removed})
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_upload_pdf_cv(self):
        """Receive a multipart PDF CV, parse it using pypdf, format to markdown, and write to cv.md"""
        try:
            length = int(self.headers.get("Content-Length", 0))
            raw_body = self.rfile.read(length)
            
            content_type = self.headers.get('Content-Type', '')
            boundary = None
            for part in content_type.split(';'):
                if 'boundary=' in part:
                    boundary = part.split('boundary=')[1].strip()
            
            if not boundary:
                self.send_error(400, "Missing boundary in content-type")
                return
                
            boundary_bytes = f"--{boundary}".encode('utf-8')
            parts = raw_body.split(boundary_bytes)
            
            pdf_bytes = None
            for p in parts:
                if b'name="file"' in p:
                    header_body = p.split(b'\r\n\r\n', 1)
                    if len(header_body) == 2:
                        part_body = header_body[1]
                        if part_body.endswith(b'\r\n'):
                            part_body = part_body[:-2]
                        if part_body.endswith(b'--\r\n'):
                            part_body = part_body[:-4]
                        pdf_bytes = part_body
                        break
            
            if not pdf_bytes:
                self.send_error(400, "No file parameter found in multipart request")
                return
                
            import pypdf
            import io
            reader = pypdf.PdfReader(io.BytesIO(pdf_bytes))
            extracted_text = []
            for page in reader.pages:
                text = page.extract_text()
                if text:
                    extracted_text.append(text)
            
            full_text = "\n".join(extracted_text)
            
            # Simple heuristic conversion to markdown
            lines = full_text.split('\n')
            processed_lines = []
            for line in lines:
                stripped = line.strip()
                if not stripped:
                    processed_lines.append("")
                    continue
                # normalize bullets
                if stripped.startswith(('•', '▪', '◦', '∙', '■', '*')):
                    bullet_content = re.sub(r'^[•▪◦∙■\*]\s*', '', stripped)
                    processed_lines.append(f"- {bullet_content}")
                # normalize headers: if short and all upper-case
                elif len(stripped) < 40 and stripped.isupper():
                    processed_lines.append(f"\n## {stripped.title()}\n")
                else:
                    processed_lines.append(line)
            
            markdown_content = "\n".join(processed_lines)
            
            cv_file = CAREER_OPS_DIR / "cv.md"
            cv_file.write_text(markdown_content, encoding="utf-8")
            
            self._send_json({"ok": True, "content": markdown_content})
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _api_cops_run(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw)
            cmd = payload.get("cmd")
            args = payload.get("args", [])
            
            if not cmd:
                self.send_error(400, "cmd is required")
                return
            
            # Map known safe scripts to prevent execution of arbitrary host commands
            safe_commands = {
                "scan": ["node", "scan.mjs"],
                "scan_full": ["node", "scan-ats-full.mjs"],
                "verify_portals": ["node", "verify-portals.mjs"],
                "generate_pdf": ["node", "generate-pdf.mjs"],
                "evaluate": ["node", "openrouter-runner.mjs", "evaluate"]
            }
            
            if cmd == "generate_pdf":
                row_num = str(args[0]) if args else "1"
                cops_apps = load_cops_applications()
                target_app = next((a for a in cops_apps if str(a["n"]) == str(row_num)), None)
                
                html_file = "output/cv-base.html"
                if target_app:
                    company_slug = target_app["company"].lower().replace(" ", "-")
                    # Remove non-alphanumeric chars for slug check
                    company_slug = "".join(c for c in company_slug if c.isalnum() or c == "-")
                    output_dir = CAREER_OPS_DIR / "output"
                    if output_dir.exists():
                        custom_htmls = list(output_dir.glob(f"*{company_slug}*.html"))
                        if custom_htmls:
                            html_file = f"output/{custom_htmls[0].name}"
                
                if html_file == "output/cv-base.html":
                    subprocess.run(["python3", "compile_base_cv.py", "output/cv-base.html"], cwd=str(CAREER_OPS_DIR))
                    pdf_file = "output/cv-base.pdf"
                else:
                    pdf_file = html_file.replace(".html", ".pdf")
                
                run_cmd = ["node", "generate-pdf.mjs", html_file, pdf_file, f"--report={row_num}"]
            else:
                run_cmd = safe_commands.get(cmd)
                if not run_cmd:
                    self.send_error(400, f"Unsupported command: {cmd}")
                    return
                run_cmd.extend(args)
                
            # Per-command timeouts: scans need much more time than PDF generation
            cmd_timeouts = {
                "scan": 300, "scan_full": 600, "verify_portals": 600,
                "evaluate": 300, "generate_pdf": 90
            }
            timeout_secs = cmd_timeouts.get(cmd, 120)
            
            res = subprocess.run(run_cmd, cwd=str(CAREER_OPS_DIR), capture_output=True, text=True, timeout=timeout_secs)
            
            # Catch errors that exit with status 0 but printed failure details
            ok = (res.returncode == 0)
            stdout_lower = (res.stdout or "").lower()
            stderr_lower = (res.stderr or "").lower()
            if "error:" in stdout_lower or "error:" in stderr_lower:
                ok = False
            
            # Automatically merge additions if evaluating succeeded
            if ok and cmd == "evaluate":
                subprocess.run(["node", "merge-tracker.mjs"], cwd=str(CAREER_OPS_DIR), capture_output=True, text=True)
                
            self._send_json({
                "ok": ok,
                "stdout": res.stdout,
                "stderr": res.stderr,
                "code": res.returncode if ok else 1
            })
        except subprocess.TimeoutExpired as te:
            timeout_val = cmd_timeouts.get(cmd, 120) if 'cmd_timeouts' in dir() else 120
            self._send_json({"error": f"Command timed out after {timeout_val}s", "stdout": "", "stderr": f"Execution took longer than {timeout_val}s. This command may need more time — try running it directly in the terminal."}, 504)
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def log_message(self, fmt, *args):
        print(f"  [{self.address_string()}] {fmt % args}")


if __name__ == "__main__":
    load_global_env()
    ensure_data_dir()
    check_and_install_cops_deps()
    print(f"""
+----------------------------------------------+
|        BoilerHub Local Server  v3.0          |
|       Now with Job Tracker support!          |
|                                              |
|  URL  ->  http://localhost:{PORT}              |
|  Data ->  ./data/*.json  (open in Finder)   |
|  Stop ->  Ctrl + C                          |
+----------------------------------------------+
""")
    try:
        with http.server.HTTPServer(("localhost", PORT), BoilerHubHandler) as httpd:
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n[BoilerHub] Server stopped.")
