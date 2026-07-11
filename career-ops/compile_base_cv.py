#!/usr/bin/env python3
import sys
import re
from pathlib import Path

def parse_profile(profile_path):
    profile = {
        "full_name": "", "email": "", "phone": "", "location": "",
        "linkedin": "", "portfolio_url": "", "photo": ""
    }
    if not profile_path.exists():
        return profile
    
    content = profile_path.read_text(encoding='utf-8')
    # Simple YAML subset parser
    current_section = None
    for line in content.split('\n'):
        line_strip = line.strip()
        if not line_strip or line_strip.startswith('#'):
            continue
        
        # Check indentation section
        if line.startswith('candidate:'):
            current_section = 'candidate'
            continue
        elif line.startswith('target_roles:') or line.startswith('narrative:'):
            current_section = None
            continue
            
        if current_section == 'candidate' and ':' in line_strip:
            k, v = line_strip.split(':', 1)
            k = k.strip()
            v = v.strip()
            # strip quotes
            if (v.startswith('"') and v.endswith('"')) or (v.startswith("'") and v.endswith("'")):
                v = v[1:-1]
            if k in profile:
                profile[k] = v
    return profile

def markdown_to_html_list(md_text):
    html = "<ul>\n"
    for line in md_text.split('\n'):
        line_strip = line.strip()
        if line_strip.startswith('-') or line_strip.startswith('*'):
            bullet = line_strip[1:].strip()
            # simple bold parsing
            bullet = re.sub(r'\*\*(.*?)\*\*', r'<strong>\1</strong>', bullet)
            bullet = re.sub(r'\*(.*?)\*', r'<em>\1</em>', bullet)
            html += f"  <li>{bullet}</li>\n"
    html += "</ul>"
    return html

def parse_cv(cv_path):
    if not cv_path.exists():
        return {}
    
    content = cv_path.read_text(encoding='utf-8')
    sections = {}
    current_section = None
    current_text = []
    
    for line in content.split('\n'):
        if line.strip().startswith('## '):
            if current_section:
                sections[current_section] = '\n'.join(current_text).strip()
            current_section = line.replace('##', '').strip().lower()
            current_text = []
        elif current_section:
            current_text.append(line)
            
    if current_section:
        sections[current_section] = '\n'.join(current_text).strip()
        
    return sections

def compile_experience(md_text):
    html = ""
    # Experience items separated by '### '
    items = md_text.split('### ')
    for item in items:
        item = item.strip()
        if not item:
            continue
        lines = item.split('\n')
        header = lines[0].strip()
        body = '\n'.join(lines[1:]).strip()
        
        # Header format: Title | Company | Dates
        parts = [p.strip() for p in header.split('|')]
        role = parts[0] if len(parts) > 0 else ""
        company = parts[1] if len(parts) > 1 else ""
        period = parts[2] if len(parts) > 2 else ""
        
        html += '<div class="job">\n'
        html += '  <div class="job-header">\n'
        html += f'    <span class="job-company">{company}</span>\n'
        html += f'    <span class="job-period">{period}</span>\n'
        html += '  </div>\n'
        html += f'  <div class="job-role">{role}</div>\n'
        html += markdown_to_html_list(body)
        html += '\n</div>\n\n'
    return html

def compile_projects(md_text):
    html = ""
    items = md_text.split('### ')
    for item in items:
        item = item.strip()
        if not item:
            continue
        lines = item.split('\n')
        header = lines[0].strip()
        body = '\n'.join(lines[1:]).strip()
        
        parts = [p.strip() for p in header.split('|')]
        title = parts[0] if len(parts) > 0 else ""
        tech = parts[1] if len(parts) > 1 else ""
        
        desc = ""
        for line in body.split('\n'):
            if line.strip().startswith('-') or line.strip().startswith('*'):
                desc += f"• {line.strip()[1:].strip()}<br/>"
            else:
                desc += line.strip() + " "
        
        html += '<div class="project">\n'
        html += f'  <span class="project-title">{title}</span>\n'
        if tech:
            html += f'  <span class="project-badge">{tech}</span>\n'
        html += f'  <div class="project-desc">{desc.strip()}</div>\n'
        html += '</div>\n\n'
    return html

def compile_education(md_text):
    html = ""
    items = md_text.split('### ')
    for item in items:
        item = item.strip()
        if not item:
            continue
        lines = item.split('\n')
        header = lines[0].strip()
        body = '\n'.join(lines[1:]).strip()
        
        parts = [p.strip() for p in header.split('|')]
        degree = parts[0] if len(parts) > 0 else ""
        school = parts[1] if len(parts) > 1 else ""
        year = parts[2] if len(parts) > 2 else ""
        
        html += '<div class="edu-item">\n'
        html += '  <div class="edu-header">\n'
        html += f'    <span class="edu-title">{degree}</span>\n'
        html += f'    <span class="edu-org">{school}</span>\n'
        html += f'    <span class="edu-year">{year}</span>\n'
        html += '  </div>\n'
        if body:
            html += f'  <div class="edu-desc">{body}</div>\n'
        html += '</div>\n\n'
    return html

def main():
    base_dir = Path(__file__).parent
    cv_path = base_dir / "cv.md"
    profile_path = base_dir / "config" / "profile.yml"
    template_path = base_dir / "templates" / "cv-template.html"
    
    if len(sys.argv) < 2:
        print("Usage: python3 compile_base_cv.py <output.html>")
        sys.exit(1)
        
    output_html_path = Path(sys.argv[1])
    
    profile = parse_profile(profile_path)
    cv_sections = parse_cv(cv_path)
    
    template = template_path.read_text(encoding='utf-8')
    
    # Map placeholder values
    replacements = {
        "{{LANG}}": "en",
        "{{PAGE_WIDTH}}": "8.5in",
        "{{NAME}}": profile["full_name"],
        "{{EMAIL}}": profile["email"],
        "{{PHONE}}": f'<a href="tel:{profile["phone"]}">{profile["phone"]}</a>' if profile["phone"] else "",
        "{{LOCATION}}": profile["location"],
        "{{LINKEDIN_URL}}": f'https://{profile["linkedin"]}' if profile["linkedin"] else "",
        "{{LINKEDIN_DISPLAY}}": profile["linkedin"],
        "{{PORTFOLIO_URL}}": profile["portfolio_url"],
        "{{PORTFOLIO_DISPLAY}}": profile["portfolio_url"].replace("https://", "").replace("http://", ""),
        "{{PHOTO}}": "", # Photoless default
    }
    
    # Convert sections to HTML
    summary_text = cv_sections.get("summary", cv_sections.get("professional summary", ""))
    summary_text = re.sub(r'\*\*(.*?)\*\*', r'<strong>\1</strong>', summary_text)
    replacements["{{SUMMARY_TEXT}}"] = f'<p class="summary-text">{summary_text}</p>'
    
    comp_text = cv_sections.get("competencies", cv_sections.get("core competencies", ""))
    comp_html = '<div class="competencies-grid">\n'
    for tag in comp_text.split('\n'):
        tag = tag.strip().lstrip('-').lstrip('*').strip()
        if tag:
            comp_html += f'  <span class="competency-tag">{tag}</span>\n'
    comp_html += '</div>'
    replacements["{{COMPETENCIES}}"] = comp_html
    
    exp_text = cv_sections.get("work experience", cv_sections.get("experience", ""))
    replacements["{{EXPERIENCE}}"] = compile_experience(exp_text)
    
    proj_text = cv_sections.get("projects", "")
    replacements["{{PROJECTS}}"] = compile_projects(proj_text)
    
    edu_text = cv_sections.get("education", "")
    replacements["{{EDUCATION}}"] = compile_education(edu_text)
    
    # General section names mapping
    replacements["{{SECTION_SUMMARY}}"] = "Professional Summary"
    replacements["{{SECTION_COMPETENCIES}}"] = "Core Competencies"
    replacements["{{SECTION_EXPERIENCE}}"] = "Work Experience"
    replacements["{{SECTION_PROJECTS}}"] = "Projects"
    replacements["{{SECTION_EDUCATION}}"] = "Education"
    
    # Process replacements
    html_content = template
    for placeholder, val in replacements.items():
        html_content = html_content.replace(placeholder, val)
        
    output_html_path.write_text(html_content, encoding='utf-8')
    print(f"Successfully compiled base CV to HTML: {output_html_path}")

if __name__ == "__main__":
    main()
