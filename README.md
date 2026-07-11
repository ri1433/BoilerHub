# BoilerHub — AI-Powered Job Search & Personal Command Center

BoilerHub is a unified personal dashboard and automation engine designed to simplify, track, and optimize your job application funnel. It integrates a responsive Vite React frontend and Python backend with **career-ops**, a local multi-agent CLI runner that utilizes LLMs (via OpenRouter and Gemini) to scan job portals, evaluate alignment scores, and compile custom, ATS-tailored resume PDFs on the fly.

---

## 🌟 Key Features

*   **Kanban Application Funnel**: A visual pipeline board to drag-and-drop active applications through stages (*Evaluated*, *Applied*, *Interviewing*, *Offer*, *Rejected*).
*   **Discovered Inbox**: A scrollable inbox containing job postings automatically scraped from portals.
    *   **Smart Filters**: Search by role (e.g. `pm intern` expands to `apm`, `ai pm`, etc.; `swe` expands to `sde`, `software engineer`) and date keywords.
    *   **Evaluation Score Trigger**: Evaluate alignment fit (yielding an A–F grade) with a single click.
    *   **Individual & Bulk Cleanups**: Easily dismiss individual postings or clear the inbox.
*   **Structured Profile & CV Editor**: 
    *   Set target roles, desired start date (e.g., *Spring 2027*), location settings, and professional narrative headlines.
    *   Edit your master CV in a clean Markdown editor.
*   **Direct PDF CV Upload**: Upload your existing PDF resume directly. The Python backend extracts the text, normalizes formatting (headings, bullets), and saves it as your base `cv.md` automatically.
*   **Resume Tailoring**: Generate custom, job-specific PDF resumes with one click from your Kanban cards, using the AI evaluation report recommendations.
*   **Log Console**: Toggle a dark-themed terminal log drawer to see real-time stdout/stderr execution details of background scripts.

---

## ⚙️ Architecture

```
                       +-------------------+
                       | Vite + React UI   |
                       +---------+---------+
                                 |  API calls
                                 v
                       +---------+---------+
                       | Python Server.py  | <--- Loads global .env
                       +---------+---------+
                                 |  Spawns subprocesses
                                 v
                       +---------+---------+
                       | career-ops (Node) | <--- Evaluates JDs & Tailors PDFs
                       +-------------------+
```

*   **Frontend**: React + CSS hosted inside `frontend/`. Proxies API endpoints in dev mode.
*   **Backend Server**: A lightweight Python `server.py` handling data persistence, file uploads, PDF text parsing, and CLI command execution.
*   **Execution Core**: `career-ops/` handles API requests to OpenRouter/Gemini, scans portals, and compiles HTML templates to PDF.

---

## 🚀 Setup & Installation

### 1. Prerequisites
Ensure you have the following installed on your machine:
*   **Python 3.9+**
*   **Node.js 18+** & **npm**

### 2. Project Setup
1. Clone the repository and navigate into the project directory:
   ```bash
   cd BoilerHub
   ```
2. Create your global environment configuration file:
   ```bash
   cp career-ops/.env.example .env
   ```
3. Open the newly created `.env` file in the root directory and add your credentials:
   *   `PORT=8765` (Set your preferred server listening port)
   *   `OPENROUTER_API_KEY=your_key_here` (Required for AI job evaluation)
   *   *Optional*: Other API keys for Apify, Notion, or Gmail integrations if you plan to enable their plugins.

### 3. Build the Frontend
Install frontend dependencies and build the static bundle:
   ```bash
   cd frontend
   npm install
   npm run build
   cd ..
   ```

### 4. Run the Application
Start the Python backend server from the `BoilerHub` root directory:
   ```bash
   python3 server.py
   ```
The server will start up, automatically load variables from `.env`, install the necessary node modules and Playwright browsers inside `career-ops`, and serve the web interface. 

Open your browser and navigate to:
**`http://localhost:8765`** (or your configured custom port).

---

## 🛠️ Usage Guide

### Managing Your Profile & CV
1. Go to the **Resume & Settings** tab in the dashboard.
2. Select **My Profile** to update your contact info, target roles (e.g. `Product Manager Intern`), employment preferences, and headline.
3. Select **CV Editor** and click **Upload PDF CV** to parse your current PDF resume directly into editable Markdown. Modify the text as needed and click **Save CV**.

### Discovering & Evaluating Jobs
1. Open the **Portal Scraper** tab and click **Quick Scan** or **Full Playwright Scan** to pull latest JDs from your configured boards (Greenhouse, Ashby, Lever).
2. Go to the **Discovered Inbox** tab. Use filters to locate relevant matches (e.g. "Spring 2027").
3. Click **Evaluate Fit** on any posting. The worker runner will spin up an LLM to calibrate the description against your target profile and assign an alignment grade.
4. Click **View Report** to read the feedback or click the plus icon to add the job directly into your Kanban Pipeline.

### Compiling Tailored PDF CVs
1. Find the application card on the **Pipeline Board** tab.
2. Click the **📄 (Compile)** button.
3. The server will merge your base CV with the AI alignment recommendations for that company, output a custom styled HTML, and compile it to a printable, ATS-optimized PDF.
4. Once completed, click the green PDF icon to open or print your tailored resume.

---

## 🔒 Git & Security Guidelines
*   **Global Configuration**: Always use the root-level `.env` for credentials.
*   **Ignored Files**: The `.gitignore` is configured to prevent committing `.env`, python caches, and generated PDF/HTML resumes to GitHub. Never commit these files.
