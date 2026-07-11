import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';

const CANONICAL_STATUSES = [
  { key: "Evaluated", label: "Evaluated", color: "var(--text-muted)" },
  { key: "Applied", label: "Applied", color: "#3b82f6" },
  { key: "Responded", label: "Responded", color: "#f59e0b" },
  { key: "Interview", label: "Interviewing", color: "#10b981" },
  { key: "Offer", label: "Offer / Accepted", color: "#8b5cf6" },
  { key: "Rejected", label: "Rejected", color: "#ef4444" },
  { key: "Discarded", label: "Discarded", color: "#6b7280" },
  { key: "SKIP", label: "Skipped", color: "#4b5563" }
];

export default function JobTracker() {
  const { data, loading, saveData } = useData();
  const [activeTab, setActiveTab] = useState('pipeline'); // pipeline, inbox, scraper, config
  
  // Career-ops data state
  const [doctor, setDoctor] = useState(null);
  const [inbox, setInbox] = useState([]);
  const [applications, setApplications] = useState([]);
  
  // Loading states
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [loadingInbox, setLoadingInbox] = useState(true);
  const [loadingApps, setLoadingApps] = useState(true);
  
  // UI states
  const [selectedJob, setSelectedJob] = useState(null); // application row for modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null); // report content for markdown modal
  const [terminalLog, setTerminalLog] = useState([]);
  const [isRunningCmd, setIsRunningCmd] = useState(false);
  const [runningCmdName, setRunningCmdName] = useState("");
  const [evaluatingPostUrl, setEvaluatingPostUrl] = useState(null);
  const [resultSummary, setResultSummary] = useState(null);
  const [showTerminalDrawer, setShowTerminalDrawer] = useState(false);
  
  // Inbox filter state
  const [roleFilter, setRoleFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  
  // Config Editor state
  const [editingFile, setEditingFile] = useState('config/profile.yml');
  const [fileContent, setFileContent] = useState('');
  const [isLoadingFile, setIsLoadingFile] = useState(false);
  const [isSavingFile, setIsSavingFile] = useState(false);
  
  // Resume Builder state
  const [configSubTab, setConfigSubTab] = useState('profile'); // profile, cv, files
  const [profileForm, setProfileForm] = useState({
    fullName: '', email: '', phone: '', location: '', linkedin: '', github: '',
    targetRole: '', employmentType: 'Internship', startDate: '', preferredLocations: '',
    headline: '', exitStory: '', remoteOk: true
  });
  const [cvContent, setCvContent] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingCv, setIsSavingCv] = useState(false);
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);

  // Forms state
  const [newInboxForm, setNewInboxForm] = useState({
    url: '', company: '', role: '', location: '', compensation: ''
  });
  const [newAppForm, setNewAppForm] = useState({
    company: '', role: '', status: 'Applied', score: '—', notes: ''
  });

  // Fetch Career-Ops doctor status
  const fetchDoctor = async () => {
    setLoadingDoc(true);
    try {
      const res = await fetch('/api/cops/doctor');
      const d = await res.json();
      setDoctor(d);
    } catch (e) {
      console.error("Failed to fetch doctor status:", e);
    } finally {
      setLoadingDoc(false);
    }
  };

  // Fetch Inbox (data/pipeline.md)
  const fetchInbox = async () => {
    setLoadingInbox(true);
    try {
      const res = await fetch('/api/cops/inbox');
      const data = await res.json();
      setInbox(data);
    } catch (e) {
      console.error("Failed to fetch inbox:", e);
    } finally {
      setLoadingInbox(false);
    }
  };

  // Fetch Applications (data/applications.md)
  const fetchApplications = async () => {
    setLoadingApps(true);
    try {
      const res = await fetch('/api/cops/applications');
      const data = await res.json();
      setApplications(data);
    } catch (e) {
      console.error("Failed to fetch applications:", e);
    } finally {
      setLoadingApps(false);
    }
  };

  // Initial data load
  useEffect(() => {
    fetchDoctor();
    fetchInbox();
    fetchApplications();
  }, []);

  // Fetch file content for editor
  const fetchFileContent = async (file) => {
    setIsLoadingFile(true);
    try {
      const res = await fetch(`/api/cops/read_file?file=${encodeURIComponent(file)}`);
      const d = await res.json();
      setFileContent(d.content || '');
    } catch (e) {
      console.error("Failed to load file content:", e);
    } finally {
      setIsLoadingFile(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'config') {
      fetchFileContent(editingFile);
    }
  }, [editingFile, activeTab]);

  // Onboarding Setup: Initialize file from example/template
  const handleInitializeFile = async (file) => {
    if (window.confirm(`Initialize ${file} from template?`)) {
      try {
        const readRes = await fetch(`/api/cops/read_file?file=${encodeURIComponent(file)}`);
        const readData = await readRes.json();
        const saveRes = await fetch('/api/cops/save_file', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ file, content: readData.content })
        });
        if (saveRes.ok) {
          alert(`Successfully initialized ${file}`);
          fetchDoctor();
        } else {
          alert(`Failed to save: ${file}`);
        }
      } catch (e) {
        alert(`Error initializing ${file}: ${e}`);
      }
    }
  };

  // Add posting manually to discovered inbox
  const handleAddInbox = async (e) => {
    e.preventDefault();
    if (!newInboxForm.url || !newInboxForm.company || !newInboxForm.role) return;

    try {
      const res = await fetch('/api/cops/add_inbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInboxForm)
      });
      if (res.ok) {
        setNewInboxForm({ url: '', company: '', role: '', location: '', compensation: '' });
        fetchInbox();
        alert("Added to discovered inbox!");
      } else {
        const err = await res.json();
        alert(`Error: ${err.error}`);
      }
    } catch (e) {
      alert(`Network error: ${e}`);
    }
  };

  // Add manual application directly to applications pipeline
  const handleAddApplication = async (e) => {
    e.preventDefault();
    if (!newAppForm.company || !newAppForm.role) return;

    try {
      const res = await fetch('/api/cops/add_application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAppForm)
      });
      const d = await res.json();
      if (res.ok && d.ok) {
        setNewAppForm({ company: '', role: '', status: 'Applied', score: '—', notes: '' });
        fetchApplications();
        alert(`Successfully added row #${d.n}`);
      } else {
        alert(`Error adding application: ${d.error || 'Unknown'}`);
      }
    } catch (e) {
      alert(`Network error: ${e}`);
    }
  };

  // Drag and Drop
  const handleDragStart = (e, n) => {
    e.dataTransfer.setData("rowNum", n);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, targetStatus) => {
    e.preventDefault();
    const rowNum = e.dataTransfer.getData("rowNum");
    if (!rowNum) return;
    await handleStatusChange(rowNum, targetStatus);
  };

  // Update Status in applications.md
  const handleStatusChange = async (n, newStatus) => {
    try {
      const res = await fetch('/api/cops/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ n, status: newStatus })
      });
      const d = await res.json();
      if (res.ok && d.ok) {
        // Find the application card to sync interview details to Calendar
        const app = applications.find(a => a.n === n);
        
        // Sync interview to Calendar
        if (newStatus.toLowerCase() === 'interview' && app) {
          // Open edit modal directly to allow setting date/time
          setSelectedJob(app);
          setIsEditModalOpen(true);
        } else if (app) {
          // Remove synced calendar event if status changed away from interview
          const calendarEvents = data.calendar || [];
          saveData('calendar', calendarEvents.filter(evt => evt.id !== `cal-e-interview-cops-${n}`));
        }
        
        fetchApplications();
      } else {
        alert(`Status update failed: ${d.error || 'Unknown error'}`);
      }
    } catch (e) {
      alert(`Status update failed: ${e}`);
    }
  };

  // Sync manual details/notes edits to Calendar (uses local calendar context)
  const syncJobInterviewToCalendar = (app, date, time) => {
    const calendarEvents = data.calendar || [];
    const filteredCal = calendarEvents.filter(e => e.id !== `cal-e-interview-cops-${app.n}`);
    
    if (date) {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const parsedDate = new Date(date + 'T00:00:00');
      const dayName = days[parsedDate.getDay()];

      const newEvent = {
        id: `cal-e-interview-cops-${app.n}`,
        title: `Interview: ${app.role} (${app.company})`,
        type: 'interview',
        day: dayName,
        time: time || '12:00 PM',
        desc: `Date: ${date} | Notes: ${app.notes || 'No extra notes'}`
      };
      saveData('calendar', [...filteredCal, newEvent]);
    } else {
      saveData('calendar', filteredCal);
    }
  };

  // Handle Edit/Save details (e.g. updating notes or adding interview date)
  const handleSaveJobDetail = async (e) => {
    e.preventDefault();
    if (!selectedJob) return;

    // Check if we need to sync to Calendar
    if (selectedJob.status.toLowerCase() === 'interview' && selectedJob.interviewDate) {
      syncJobInterviewToCalendar(selectedJob, selectedJob.interviewDate, selectedJob.interviewTime);
    } else {
      // Remove calendar event if not interview
      const calendarEvents = data.calendar || [];
      saveData('calendar', calendarEvents.filter(evt => evt.id !== `cal-e-interview-cops-${selectedJob.n}`));
    }

    try {
      const res = await fetch('/api/cops/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ n: selectedJob.n, status: selectedJob.status })
      });
      
      const mdRes = await fetch('/api/cops/read_file?file=data/applications.md');
      const mdData = await mdRes.json();
      const lines = mdData.content.split('\n');
      
      // Find row notes column index
      let notesIdx = 8;
      for (const l of lines) {
        if (!l.trim().startsWith('|')) continue;
        const cells = l.split('|').map((c) => c.trim().toLowerCase());
        const idx = cells.findIndex((c) => c === 'notes');
        if (idx > 0) {
          notesIdx = idx;
          break;
        }
      }

      for (let i = 0; i < lines.length; i++) {
        if (!lines[i].trim().startsWith('|')) continue;
        const parts = lines[i].split('|');
        if (parts.length < 8) continue;
        if (parts[1].trim() === String(selectedJob.n)) {
          parts[notesIdx] = ` ${selectedJob.notes || ''} `;
          lines[i] = parts.join('|');
          break;
        }
      }

      const saveRes = await fetch('/api/cops/save_file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: 'data/applications.md', content: lines.join('\n') })
      });

      if (saveRes.ok) {
        fetchApplications();
        setIsEditModalOpen(false);
        alert("Changes saved!");
      }
    } catch (e) {
      alert(`Save failed: ${e}`);
    }
  };

  // Delete application row
  const handleDeleteJob = async (n, e) => {
    if (e) e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this job application? This runs `node tracker.mjs delete` to remove it from applications.md.")) {
      try {
        const res = await fetch('/api/cops/delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ n })
        });
        if (res.ok) {
          fetchApplications();
          // Remove calendar event
          const calendarEvents = data.calendar || [];
          saveData('calendar', calendarEvents.filter(evt => evt.id !== `cal-e-interview-cops-${n}`));
          setIsEditModalOpen(false);
          alert("Deleted successfully!");
        } else {
          const err = await res.json();
          alert(`Error deleting row: ${err.error || 'Unknown'}`);
        }
      } catch (e) {
        alert(`Network error: ${e}`);
      }
    }
  };

  // Build a short human-readable summary from command output
  const buildSummary = (cmd, stdout, stderr, ok) => {
    const out = (stdout || '').trim();
    if (!ok) {
      const errSnippet = (stderr || stdout || 'Unknown error').split('\n').filter(l => l.trim()).slice(-3).join('\n');
      return { status: 'error', summary: errSnippet };
    }
    if (cmd === 'scan') {
      const matchLine = out.match(/(\d+)\s+matches.*?(\d+)\s+new/i);
      if (matchLine) return { status: 'success', summary: `Found ${matchLine[1]} matching jobs. ${matchLine[2]} new entries added to your inbox.` };
      return { status: 'success', summary: 'Scan completed. Check your Discovered Inbox for results.' };
    }
    if (cmd === 'evaluate') {
      const scoreMatch = out.match(/(?:score|puntuaci[oó]n)[^\d]*(\d+\.?\d*)/i);
      const reportMatch = out.match(/Report saved:\s*(.+)/i);
      const gradeMatch = out.match(/overall[^:]*:\s*([A-F][+-]?)/i);
      let summary = '✅ Evaluation complete.';
      if (gradeMatch) summary += ` Overall grade: ${gradeMatch[1]}.`;
      else if (scoreMatch) summary += ` Score: ${scoreMatch[1]}/5.`;
      if (reportMatch) summary += ` Report: ${reportMatch[1].trim()}`;
      return { status: 'success', summary };
    }
    if (cmd === 'scan_full') return { status: 'success', summary: 'Playwright deep scan completed. Check your inbox for newly discovered jobs.' };
    if (cmd === 'verify_portals') return { status: 'success', summary: 'Portal verification finished. All configured ATS portals have been checked.' };
    if (cmd === 'generate_pdf') {
      const pdfMatch = out.match(/saved.*?([\w/.-]+\.pdf)/i);
      return { status: 'success', summary: pdfMatch ? `PDF generated: ${pdfMatch[1]}` : 'Resume PDF has been compiled successfully.' };
    }
    return { status: 'success', summary: 'Command completed successfully.' };
  };

  // Run Scripts in backend (scan, verify, pdf)
  const handleRunScript = async (cmd, args = [], name) => {
    setIsRunningCmd(true);
    setRunningCmdName(name);
    setTerminalLog(prev => [...prev, `\n> Running: ${name}...`]);
    try {
      const controller = new AbortController();
      const timeoutMs = (cmd === 'scan_full' || cmd === 'verify_portals') ? 10 * 60 * 1000 : 5 * 60 * 1000;
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
      const res = await fetch('/api/cops/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cmd, args }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const d = await res.json();
      if (res.ok && d.ok) {
        setTerminalLog(prev => [...prev, d.stdout, `✓ Command completed successfully.`]);
        fetchInbox();
        fetchApplications();
        const summary = buildSummary(cmd, d.stdout, d.stderr, true);
        setResultSummary({ title: name, ...summary });
      } else {
        const errMsg = d.stderr || d.error || "Failed execution";
        if (errMsg.toLowerCase().includes('api_key') || errMsg.toLowerCase().includes('not found')) {
          setTerminalLog(prev => [...prev, errMsg, `\n⚠ Hint: Make sure your .env file in career-ops/ has the required API key (OPENROUTER_API_KEY or GEMINI_API_KEY).`, `✗ Command failed.`]);
        } else {
          setTerminalLog(prev => [...prev, errMsg, `✗ Command failed.`]);
        }
        const summary = buildSummary(cmd, d.stdout, errMsg, false);
        setResultSummary({ title: name, ...summary });
      }
    } catch (e) {
      if (e.name === 'AbortError') {
        const mins = (cmd === 'scan_full' || cmd === 'verify_portals') ? '10' : '5';
        setTerminalLog(prev => [...prev, `✗ Request timed out after ${mins} minutes. Try running the command directly in the terminal.`]);
        setResultSummary({ title: name, status: 'error', summary: `Request timed out after ${mins} minutes. Try running the command directly in the terminal.` });
      } else {
        setTerminalLog(prev => [...prev, `✗ Error executing script: ${e}`]);
        setResultSummary({ title: name, status: 'error', summary: `Error: ${e}` });
      }
    } finally {
      setIsRunningCmd(false);
      setEvaluatingPostUrl(null);
    }
  };

  // Clear all pending inbox entries
  const handleClearInbox = async () => {
    if (!window.confirm(`Clear all ${inbox.filter(p => !p.done).length} pending postings from the inbox?`)) return;
    try {
      const res = await fetch('/api/cops/clear_inbox', { method: 'POST' });
      const d = await res.json();
      if (d.ok) {
        fetchInbox();
        setResultSummary({ title: 'Clear Inbox', status: 'success', summary: `Cleared ${d.cleared} pending posting(s) from the discovery inbox.` });
      } else {
        alert(`Error: ${d.error}`);
      }
    } catch (e) {
      alert(`Network error: ${e}`);
    }
  };

  // Clear a single posting from inbox
  const handleClearPosting = async (url) => {
    try {
      const res = await fetch('/api/cops/clear_posting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const d = await res.json();
      if (d.ok) {
        fetchInbox();
      } else {
        alert(`Error: ${d.error}`);
      }
    } catch (e) {
      alert(`Network error: ${e}`);
    }
  };

  // Load profile form from profile.yml
  const loadProfileForm = async () => {
    try {
      const res = await fetch('/api/cops/read_file?file=config/profile.yml');
      const d = await res.json();
      const yml = d.content || '';
      // Parse YAML values with simple regex
      const get = (key) => { const m = yml.match(new RegExp(key + ':\\s*"?([^"\\n]*?)"?\\s*$', 'm')); return m ? m[1] : ''; };
      const getList = (key) => { const m = yml.match(new RegExp(key + ':\\s*\\n((?:\\s+-\\s+.*\\n?)+)', 'm')); return m ? m[1].split('\n').map(l => l.replace(/^\s*-\s*"?|"?\s*$/g, '')).filter(Boolean).join(', ') : ''; };
      setProfileForm({
        fullName: get('full_name'),
        email: get('email'),
        phone: get('phone'),
        location: get('location'),
        linkedin: get('linkedin'),
        github: get('github'),
        targetRole: getList('primary'),
        employmentType: get('level') || 'Internship',
        startDate: '',
        preferredLocations: getList('preferred'),
        headline: get('headline'),
        exitStory: get('exit_story'),
        remoteOk: yml.includes('remote_ok: true')
      });
    } catch (e) { /* ignore parse errors */ }
  };

  // Load CV content
  const loadCvContent = async () => {
    try {
      const res = await fetch('/api/cops/read_file?file=cv.md');
      const d = await res.json();
      setCvContent(d.content || '');
    } catch (e) { /* ignore */ }
  };

  // Save profile form → profile.yml
  const handleSaveProfile = async () => {
    setIsSavingProfile(true);
    const roles = profileForm.targetRole.split(',').map(r => r.trim()).filter(Boolean);
    const locs = profileForm.preferredLocations.split(',').map(l => l.trim()).filter(Boolean);
    const yml = `# Career-Ops Profile Configuration\n# Auto-generated from BoilerHub Resume Builder\n\ncandidate:\n  full_name: "${profileForm.fullName}"\n  email: "${profileForm.email}"\n  phone: "${profileForm.phone}"\n  location: "${profileForm.location}"\n  linkedin: "${profileForm.linkedin}"\n  github: "${profileForm.github}"\n\ntarget_roles:\n  primary:\n${roles.map(r => `    - "${r}"`).join('\n')}\n  archetypes:\n${roles.map(r => `    - name: "${r}"\n      level: "${profileForm.employmentType}"\n      fit: "primary"`).join('\n')}\n\nnarrative:\n  headline: "${profileForm.headline}"\n  exit_story: "${profileForm.exitStory}"\n\nlocation_policy:\n  willing_to_relocate: true\n  preferred:\n${locs.map(l => `    - "${l}"`).join('\n')}\n  remote_ok: ${profileForm.remoteOk}\n`;
    try {
      await fetch('/api/cops/save_file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: 'config/profile.yml', content: yml })
      });
      setResultSummary({ title: 'Profile Saved', status: 'success', summary: 'Your profile has been saved to config/profile.yml.' });
    } catch (e) {
      alert(`Error saving profile: ${e}`);
    } finally {
      setIsSavingProfile(false);
    }
  };

  // Save CV content → cv.md
  const handleSaveCv = async () => {
    setIsSavingCv(true);
    try {
      await fetch('/api/cops/save_file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: 'cv.md', content: cvContent })
      });
      setResultSummary({ title: 'CV Saved', status: 'success', summary: 'Your CV has been saved to cv.md.' });
    } catch (e) {
      alert(`Error saving CV: ${e}`);
    } finally {
      setIsSavingCv(false);
    }
  };

  const handlePdfUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setIsUploadingPdf(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/cops/upload_pdf_cv', {
        method: 'POST',
        body: formData
      });
      const d = await res.json();
      if (d.ok) {
        setCvContent(d.content);
        setResultSummary({
          title: 'PDF Extracted',
          status: 'success',
          summary: 'Your PDF CV has been parsed and converted to Markdown. Remember to click "Save CV" to save your edits permanently!'
        });
      } else {
        alert(`Failed to extract PDF: ${d.error}`);
      }
    } catch (e) {
      alert(`Network error uploading PDF: ${e}`);
    } finally {
      setIsUploadingPdf(false);
    }
  };

  // Smart role filtering with synonym expansion
  const ROLE_SYNONYMS = {
    'pm': ['pm', 'product manager', 'product management', 'apm', 'associate product manager'],
    'product manager': ['pm', 'product manager', 'product management', 'apm', 'associate product manager', 'ai pm', 'ai product manager', 'technical product manager', 'tpm'],
    'swe': ['swe', 'sde', 'software engineer', 'software developer', 'software development engineer', 'backend engineer', 'frontend engineer', 'full stack engineer', 'fullstack engineer'],
    'sde': ['swe', 'sde', 'software engineer', 'software developer', 'software development engineer'],
    'data scientist': ['data scientist', 'data science', 'ml engineer', 'machine learning engineer', 'ai engineer'],
    'designer': ['designer', 'ux designer', 'ui designer', 'product designer', 'ux/ui designer'],
  };

  const expandKeywords = (keyword) => {
    const lower = keyword.toLowerCase().trim();
    // Check exact match first
    if (ROLE_SYNONYMS[lower]) return ROLE_SYNONYMS[lower];
    // Check partial match
    for (const [key, synonyms] of Object.entries(ROLE_SYNONYMS)) {
      if (lower.includes(key) || key.includes(lower)) return synonyms;
    }
    return [lower];
  };

  const getFilteredInbox = () => {
    const pending = inbox.filter(p => !p.done);
    if (!roleFilter && !dateFilter) return pending;
    
    const roleKeywords = roleFilter.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    const expandedRoleSet = new Set(roleKeywords.flatMap(expandKeywords));
    const dateKeywords = dateFilter.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    
    return pending.filter(post => {
      const roleText = (post.role || '').toLowerCase();
      const fullText = `${roleText} ${(post.company || '').toLowerCase()} ${(post.location || '').toLowerCase()}`;
      
      const matchesRole = expandedRoleSet.size === 0 || [...expandedRoleSet].some(k => roleText.includes(k));
      const matchesDate = dateKeywords.length === 0 || dateKeywords.some(dk => fullText.includes(dk));
      
      return matchesRole && matchesDate;
    });
  };

  const filteredInbox = getFilteredInbox();

  // Edit config file
  const handleSaveConfigFile = async () => {
    setIsSavingFile(true);
    try {
      const res = await fetch('/api/cops/save_file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: editingFile, content: fileContent })
      });
      if (res.ok) {
        alert(`${editingFile} saved successfully!`);
        fetchDoctor();
      } else {
        alert("Failed to save configuration.");
      }
    } catch (e) {
      alert(`Error saving configuration: ${e}`);
    } finally {
      setIsSavingFile(false);
    }
  };

  // Load A-F Markdown Report in modal
  const handleViewReport = async (reportLink) => {
    const m = reportLink.match(/\(([^)]+)\)/);
    if (!m) {
      alert("No report link found or report not yet generated.");
      return;
    }
    const reportPath = m[1];
    try {
      const res = await fetch(`/api/cops/read_file?file=${encodeURIComponent(reportPath)}`);
      const d = await res.json();
      setSelectedReport({
        title: `Evaluation Report: ${reportPath.split('/').pop()}`,
        content: d.content || "Empty report"
      });
    } catch (e) {
      alert(`Failed to load report: ${e}`);
    }
  };

  if (loadingDoc || loadingInbox || loadingApps) {
    return <div style={{ padding: '2rem' }}>Loading Career-Ops Command Center...</div>;
  }

  const getGroupedApps = (statusKey) => {
    return applications.filter(a => a.status.toLowerCase() === statusKey.toLowerCase());
  };

  return (
    <>
      <header className="main-header">
        <div className="header-title">
          <h2>Job Command Center</h2>
          <p className="text-muted">AI-powered multi-agent job search. Synchronized locally with your CLI workflows.</p>
        </div>
      </header>

      <div className="content-viewport" style={{ overflowY: 'auto', padding: '24px' }}>
        
        {/* Onboarding Checklist Banner */}
        {doctor?.onboardingNeeded && (
          <div className="card mb-6" style={{ borderLeft: '4px solid var(--accent)', background: 'rgba(139, 92, 246, 0.05)' }}>
            <div className="card-header-bold flex-row align-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="material-symbols-outlined text-purple">healing</span>
              <h3 style={{ margin: 0 }}>Career-Ops Setup Required</h3>
            </div>
            <div className="card-body mt-2">
              <p className="text-sm text-muted">
                Before utilizing the Command Center, initialize the four prerequisite files. These store your CV, target company list, and AI preference rules.
              </p>
              <div className="grid grid-4 gap-4 mt-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                {["cv.md", "config/profile.yml", "modes/_profile.md", "portals.yml"].map(file => {
                  const isPresent = !doctor.missing.includes(file);
                  return (
                    <div key={file} className="card p-3" style={{ border: '1px solid var(--border)', background: 'var(--card-hover)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
                      <div className="flex-row align-center justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="text-xs font-semibold">{file}</span>
                        <span className={`material-symbols-outlined ${isPresent ? 'text-green' : 'text-muted'}`}>
                          {isPresent ? 'check_circle' : 'pending'}
                        </span>
                      </div>
                      {!isPresent && (
                        <button className="btn btn-secondary btn-sm" onClick={() => handleInitializeFile(file)}>
                          <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>publish</span>
                          <span>Initialize</span>
                        </button>
                      )}
                      {isPresent && (
                        <span className="text-xs text-green" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>check</span> Ready
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab Selector */}
        <div className="tabs-container mb-6" style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
          <button className={`btn ${activeTab === 'pipeline' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('pipeline')}>
            <span className="material-symbols-outlined">view_kanban</span>
            <span>Pipeline Board</span>
          </button>
          <button className={`btn ${activeTab === 'inbox' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('inbox')}>
            <span className="material-symbols-outlined">inbox</span>
            <span>Discovered Inbox ({inbox.length})</span>
          </button>
          <button className={`btn ${activeTab === 'scraper' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('scraper')}>
            <span className="material-symbols-outlined">travel_explore</span>
            <span>Portal Scraper</span>
          </button>
          <button className={`btn ${activeTab === 'config' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('config')}>
            <span className="material-symbols-outlined">settings</span>
            <span>Resume & Settings</span>
          </button>
        </div>

        {/* ── Active Tab Content ───────────────────────────────────────────── */}
        {activeTab === 'pipeline' && (
          <div className="grid grid-3-1">
            {/* Kanban Pipeline Column Board */}
            <div className="card">
              <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>Active Application Funnel</h3>
                <span className="text-xs text-muted">{applications.length} applications tracked</span>
              </div>
              <div className="card-body p-0 mt-4">
                <div className="job-pipeline-board" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}>
                  {[
                    { key: "Evaluated", label: "Evaluated", statusGroup: "Evaluated" },
                    { key: "Applied", label: "Applied", statusGroup: "Applied" },
                    { key: "Interview", label: "Interviewing", statusGroup: "Interview" },
                    { key: "Offer", label: "Offer / Accepted", statusGroup: "Offer" },
                    { key: "Rejected", label: "Rejected", statusGroup: "Rejected" }
                  ].map(col => {
                    let colApps = getGroupedApps(col.key);
                    if (col.key === 'Applied') colApps = [...colApps, ...getGroupedApps('Responded')];
                    if (col.key === 'Rejected') colApps = [...colApps, ...getGroupedApps('Discarded'), ...getGroupedApps('SKIP')];

                    return (
                      <div 
                        key={col.key} 
                        className={`pipeline-column pipeline-col-${col.key.toLowerCase()}`}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, col.statusGroup)}
                        style={{ background: 'var(--card-hover)', borderRadius: 'var(--radius-md)', padding: '12px', minHeight: '500px' }}
                      >
                        <div className="pipeline-column-header mb-4" style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>
                          <h4 style={{ margin: 0, textTransform: 'uppercase', fontSize: '11px', fontWeight: 'bold' }}>{col.label}</h4>
                          <span className="pipeline-column-count" style={{ background: 'var(--border)', borderRadius: '999px', padding: '2px 6px', fontSize: '10px' }}>{colApps.length}</span>
                        </div>
                        
                        <div className="pipeline-column-body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {colApps.length === 0 ? (
                            <p className="text-xs text-muted text-center py-8">No applications</p>
                          ) : (
                            colApps.map(app => (
                              <div 
                                key={app.n} 
                                className="card stat-card"
                                draggable 
                                onDragStart={(e) => handleDragStart(e, app.n)}
                                onClick={() => {
                                  setSelectedJob(app);
                                  setIsEditModalOpen(true);
                                }}
                                style={{ padding: '12px', background: 'var(--card)', cursor: 'grab', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '6px' }}
                              >
                                <div className="flex-row align-center justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                  <strong style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--accent)' }}>{app.company}</strong>
                                  <span className="text-xs text-muted">#{app.n}</span>
                                </div>
                                <div style={{ fontSize: '13px', fontWeight: '600' }}>{app.role}</div>

                                <div className="flex-row align-center justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                                  <span className={`badge ${app.score.includes('A') || app.score.includes('4') ? 'badge-gold' : 'badge-dim'}`} style={{ fontSize: '10px', padding: '2px 6px' }}>
                                    Score: {app.score}
                                  </span>
                                  <span className="text-xs text-muted" style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                    PDF: <span className={app.pdf === '✅' ? 'text-green' : 'text-muted'}>{app.pdf}</span>
                                  </span>
                                </div>

                                <div className="job-card-action-row" onClick={e => e.stopPropagation()} style={{ display: 'flex', gap: '4px', borderTop: '1px solid var(--border)', paddingTop: '6px', marginTop: '4px', alignItems: 'center' }}>
                                  {app.report !== '—' && (
                                    <button className="job-card-action-btn" title="View Evaluation Report" onClick={() => handleViewReport(app.report)}>
                                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>analytics</span>
                                    </button>
                                  )}
                                  {app.pdf === '✅' && app.pdfPath && (
                                    <a 
                                      href={`/api/cops/output/${app.pdfPath}`} 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      className="job-card-action-btn" 
                                      title="Open tailored PDF CV"
                                      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                      <span className="material-symbols-outlined text-green" style={{ fontSize: '16px' }}>picture_as_pdf</span>
                                    </a>
                                  )}
                                  <button 
                                    className="job-card-action-btn" 
                                    title={app.pdf === '✅' ? 'Re-generate tailored CV PDF' : 'Generate tailored CV PDF'}
                                    onClick={() => handleRunScript('generate_pdf', [app.n], `Tailoring CV for #${app.n}`)}
                                    disabled={isRunningCmd}
                                  >
                                    {isRunningCmd && runningCmdName === `Tailoring CV for #${app.n}` ? (
                                      <span className="material-symbols-outlined" style={{ animation: 'spin 2s linear infinite', fontSize: '16px', color: 'var(--accent)' }}>progress_activity</span>
                                    ) : (
                                      <span className="material-symbols-outlined" style={{ fontSize: '16px', color: app.pdf === '✅' ? '#10b981' : 'var(--text-muted)' }}>description</span>
                                    )}
                                  </button>
                                  <button className="job-card-action-btn danger" title="Delete application" onClick={() => handleDeleteJob(app.n)}>
                                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>delete</span>
                                  </button>
                                </div>
                                <div style={{ width: '100%', marginTop: '6px' }} onClick={e => e.stopPropagation()}>
                                  <select 
                                    value={app.status} 
                                    onChange={(e) => handleStatusChange(app.n, e.target.value)}
                                    style={{ 
                                      width: '100%', 
                                      padding: '4px 8px', 
                                      fontSize: '10px', 
                                      background: '#151722', 
                                      border: '1px solid var(--border)', 
                                      color: 'var(--text)', 
                                      borderRadius: '6px', 
                                      cursor: 'pointer',
                                      height: '26px',
                                      outline: 'none',
                                      boxSizing: 'border-box'
                                    }}
                                  >
                                    {CANONICAL_STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
                                  </select>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right panel: Add Manual Application */}
            <div className="card">
              <div className="card-header-bold">
                <h3 style={{ margin: 0 }}>Add Application Row</h3>
              </div>
              <form className="student-form mt-4" onSubmit={handleAddApplication} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="form-group">
                  <label>Company</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Stripe" 
                    value={newAppForm.company}
                    onChange={e => setNewAppForm({ ...newAppForm, company: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Job Role</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Backend SWE Intern" 
                    value={newAppForm.role}
                    onChange={e => setNewAppForm({ ...newAppForm, role: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select 
                    value={newAppForm.status}
                    onChange={e => setNewAppForm({ ...newAppForm, status: e.target.value })}
                  >
                    {CANONICAL_STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Initial Score / Calibration</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 4.0/5 or A-" 
                    value={newAppForm.score}
                    onChange={e => setNewAppForm({ ...newAppForm, score: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Short Notes</label>
                  <textarea 
                    rows="2" 
                    placeholder="e.g. Found on HN Who is Hiring" 
                    value={newAppForm.notes}
                    onChange={e => setNewAppForm({ ...newAppForm, notes: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span className="material-symbols-outlined">add</span>
                  <span>Insert to Tracker</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'inbox' && (
          <div className="grid grid-3-1">
            {/* Left: Discovered Inbox Feed */}
            <div className="card">
              <div className="card-header-bold" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0 }}>Discovered Postings (Inbox)</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className="text-xs text-muted">{filteredInbox.length} of {inbox.filter(p => !p.done).length} shown</span>
                    {inbox.filter(p => !p.done).length > 0 && (
                      <button className="btn btn-secondary btn-sm" onClick={handleClearInbox} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', padding: '4px 10px' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>delete_sweep</span>
                        <span>Clear All</span>
                      </button>
                    )}
                  </div>
                </div>
                {/* Filter Bar */}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <span className="material-symbols-outlined" style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: 'var(--text-muted)' }}>search</span>
                    <input 
                      type="text" 
                      placeholder="Filter by role (e.g. pm intern, swe)" 
                      value={roleFilter} 
                      onChange={e => setRoleFilter(e.target.value)} 
                      style={{ width: '100%', padding: '6px 8px 6px 30px', fontSize: '12px', background: 'var(--card-hover)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text-light)' }}
                    />
                  </div>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <span className="material-symbols-outlined" style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: 'var(--text-muted)' }}>calendar_month</span>
                    <input 
                      type="text" 
                      placeholder="Date filter (e.g. spring 2027)" 
                      value={dateFilter} 
                      onChange={e => setDateFilter(e.target.value)} 
                      style={{ width: '100%', padding: '6px 8px 6px 30px', fontSize: '12px', background: 'var(--card-hover)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text-light)' }}
                    />
                  </div>
                  {(roleFilter || dateFilter) && (
                    <button className="btn btn-secondary btn-sm" onClick={() => { setRoleFilter(''); setDateFilter(''); }} style={{ padding: '6px 10px', fontSize: '11px' }}>
                      Clear Filters
                    </button>
                  )}
                </div>
              </div>
              <div className="card-body mt-4">
                <p className="text-sm text-muted mb-4">
                  These job postings were discovered from portals but have not been evaluated. Click "Evaluate" to run A-F calibrations. Use filters above to narrow by role or time period.
                </p>
                
                {filteredInbox.length === 0 ? (
                  <div className="text-center py-12">
                    <span className="material-symbols-outlined" style={{ fontSize: '48px', opacity: 0.3 }}>inbox</span>
                    <p className="text-muted mt-2">
                      {inbox.filter(p => !p.done).length === 0 
                        ? 'Inbox is clean! Run a portals scan to discover new offers.'
                        : `No postings match your filters. ${inbox.filter(p => !p.done).length} posting(s) available — try broadening your search.`
                      }
                    </p>
                  </div>
                ) : (
                  <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '4px' }}>
                    <div className="grid grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                      {filteredInbox.map((post, idx) => (
                        <div key={post.url || idx} className="card stat-card p-4" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid var(--border)', background: 'var(--card)', position: 'relative' }}>
                          {/* Delete single posting */}
                          <button 
                            onClick={() => handleClearPosting(post.url)} 
                            title="Remove posting"
                            style={{ position: 'absolute', top: '8px', right: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '2px', opacity: 0.5, transition: 'opacity 0.2s' }}
                            onMouseEnter={e => e.target.style.opacity = 1}
                            onMouseLeave={e => e.target.style.opacity = 0.5}
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>close</span>
                          </button>
                          <div>
                            <div className="flex-row align-center justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: '20px' }}>
                              <strong className="text-xs text-purple">{post.company}</strong>
                              {post.location && <span className="badge text-xs" style={{ background: 'rgba(255,255,255,0.05)' }}>{post.location}</span>}
                            </div>
                            <h4 style={{ margin: '4px 0', fontSize: '15px' }}>{post.role}</h4>
                            {post.compensation && <p className="text-xs text-muted mt-1">Salary: {post.compensation}</p>}
                          </div>

                          <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                            <a href={post.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ flexGrow: 1, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>public</span>
                              <span>JD Website</span>
                            </a>
                            <button 
                              className="btn btn-primary btn-sm" 
                              disabled={isRunningCmd}
                              onClick={() => {
                                setEvaluatingPostUrl(post.url);
                                handleRunScript('evaluate', [post.url], `A-F Evaluation for ${post.company} — ${post.role}`);
                              }}
                              style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                            >
                              {isRunningCmd && evaluatingPostUrl === post.url ? (
                                <span className="material-symbols-outlined" style={{ fontSize: '16px', animation: 'spin 2s linear infinite' }}>progress_activity</span>
                              ) : (
                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>psychology</span>
                              )}
                              <span>Evaluate Fit</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Add Discovered Posting */}
            <div className="card">
              <div className="card-header-bold">
                <h3 style={{ margin: 0 }}>Add Job URL to Inbox</h3>
              </div>
              <form className="student-form mt-4" onSubmit={handleAddInbox} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="form-group">
                  <label>Posting URL</label>
                  <input 
                    type="url" 
                    required 
                    placeholder="https://..." 
                    value={newInboxForm.url}
                    onChange={e => setNewInboxForm({ ...newInboxForm, url: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Company</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. OpenAI" 
                    value={newInboxForm.company}
                    onChange={e => setNewInboxForm({ ...newInboxForm, company: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. AI Product Manager" 
                    value={newInboxForm.role}
                    onChange={e => setNewInboxForm({ ...newInboxForm, role: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Location (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. SF or Remote" 
                    value={newInboxForm.location}
                    onChange={e => setNewInboxForm({ ...newInboxForm, location: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Compensation (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. $160K - $190K" 
                    value={newInboxForm.compensation}
                    onChange={e => setNewInboxForm({ ...newInboxForm, compensation: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span className="material-symbols-outlined">playlist_add</span>
                  <span>Add to Inbox</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'scraper' && (
          <div className="grid grid-3-1">
            {/* Playwright portal controls */}
            <div className="card">
              <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>Playwright Portal Scraper</h3>
                <span className="text-xs text-muted">Zero LLM tokens used</span>
              </div>
              <div className="card-body mt-4">
                <p className="text-sm text-muted mb-6">
                  Check and fetch job boards (Greenhouse, Ashby, Lever) for matching tech roles. This parses job titles directly using regular expressions against your settings.
                </p>
                
                <div className="flex-row gap-4 mb-6" style={{ display: 'flex', gap: '16px' }}>
                  <button 
                    className={`btn ${isRunningCmd && runningCmdName === 'HTTP Portals Scan' ? 'btn-primary' : 'btn-primary'}`}
                    disabled={isRunningCmd} 
                    onClick={() => handleRunScript('scan', [], 'HTTP Portals Scan')}
                    style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: isRunningCmd && runningCmdName !== 'HTTP Portals Scan' ? 0.5 : 1 }}
                  >
                    {isRunningCmd && runningCmdName === 'HTTP Portals Scan' ? (
                      <span className="material-symbols-outlined" style={{ animation: 'spin 2s linear infinite' }}>progress_activity</span>
                    ) : (
                      <span className="material-symbols-outlined">sync</span>
                    )}
                    <span>Quick Scan</span>
                  </button>
                  <button 
                    className={`btn ${isRunningCmd && runningCmdName === 'Playwright Deep Scan' ? 'btn-primary' : 'btn-secondary'}`}
                    disabled={isRunningCmd} 
                    onClick={() => handleRunScript('scan_full', [], 'Playwright Deep Scan')}
                    style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: isRunningCmd && runningCmdName !== 'Playwright Deep Scan' ? 0.5 : 1 }}
                  >
                    {isRunningCmd && runningCmdName === 'Playwright Deep Scan' ? (
                      <span className="material-symbols-outlined" style={{ animation: 'spin 2s linear infinite' }}>progress_activity</span>
                    ) : (
                      <span className="material-symbols-outlined">explore</span>
                    )}
                    <span>Full Scan</span>
                  </button>
                  <button 
                    className={`btn ${isRunningCmd && runningCmdName === 'Verify ATS Portals' ? 'btn-primary' : 'btn-secondary'}`}
                    disabled={isRunningCmd} 
                    onClick={() => handleRunScript('verify_portals', [], 'Verify ATS Portals')}
                    style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: isRunningCmd && runningCmdName !== 'Verify ATS Portals' ? 0.5 : 1 }}
                  >
                    {isRunningCmd && runningCmdName === 'Verify ATS Portals' ? (
                      <span className="material-symbols-outlined" style={{ animation: 'spin 2s linear infinite' }}>progress_activity</span>
                    ) : (
                      <span className="material-symbols-outlined">done_all</span>
                    )}
                    <span>Verify Portals</span>
                  </button>
                </div>

                {/* Console Log area */}
                <h4 className="text-xs uppercase tracking-wider text-muted font-bold mb-2">Terminal Execution Log</h4>
                <div className="terminal-logs" style={{ 
                  background: '#0a0b10', 
                  border: '1px solid var(--border)', 
                  borderRadius: 'var(--radius-md)', 
                  padding: '16px', 
                  fontFamily: 'monospace', 
                  fontSize: '12px', 
                  color: '#34d399', 
                  minHeight: '300px', 
                  maxHeight: '400px', 
                  overflowY: 'auto',
                  whiteSpace: 'pre-wrap'
                }}>
                  {terminalLog.length === 0 ? (
                    <span style={{ color: '#6b7280' }}>System ready. Trigger scan or evaluation to see progress output...</span>
                  ) : (
                    terminalLog.join('\n')
                  )}
                  {isRunningCmd && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', marginTop: '8px' }}>
                      <span className="material-symbols-outlined" style={{ animation: 'spin 2s linear infinite' }}>progress_activity</span>
                      <span>Worker in progress ({runningCmdName})...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick calibration parameters summary */}
            <div className="card">
              <div className="card-header-bold flex-row align-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined text-purple">info</span>
                <h3 style={{ margin: 0 }}>Scraper Strategy</h3>
              </div>
              <div className="card-body mt-4">
                <p className="text-xs text-muted mb-4">
                  Career-ops parses matching portals list. You can edit the companies directly in portals.yml on the next tab.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>
                    <span className="text-xs text-muted">Primary Role:</span>
                    <strong className="text-xs">{doctor?.plugins ? "SWE / Product" : "Product Management"}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>
                    <span className="text-xs text-muted">Scraper Engines:</span>
                    <strong className="text-xs text-green">Greenhouse, Lever, Ashby</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>
                    <span className="text-xs text-muted">Parallel Workers:</span>
                    <strong className="text-xs">10 Workers</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'config' && (
          <div>
            {/* Sub-tab navigation */}
            <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
              {[
                { key: 'profile', label: 'My Profile', icon: 'person' },
                { key: 'cv', label: 'CV Editor', icon: 'description' },
                { key: 'files', label: 'Config Files', icon: 'settings' }
              ].map(tab => (
                <button 
                  key={tab.key}
                  className={`btn ${configSubTab === tab.key ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setConfigSubTab(tab.key);
                    if (tab.key === 'profile') loadProfileForm();
                    if (tab.key === 'cv') loadCvContent();
                  }}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* ── Profile Sub-Tab ─────────────────────── */}
            {configSubTab === 'profile' && (
              <div className="grid grid-3-1">
                <div className="card">
                  <div className="card-header-bold" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}>Profile & Targeting</h3>
                    <button className="btn btn-primary" onClick={handleSaveProfile} disabled={isSavingProfile}>
                      <span className="material-symbols-outlined">save</span>
                      <span>{isSavingProfile ? 'Saving...' : 'Save Profile'}</span>
                    </button>
                  </div>
                  <div className="card-body mt-4">
                    <form className="student-form" onSubmit={e => { e.preventDefault(); handleSaveProfile(); }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" value={profileForm.fullName} onChange={e => setProfileForm({...profileForm, fullName: e.target.value})} placeholder="Rishith Ramakrishnan" />
                      </div>
                      <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={profileForm.email} onChange={e => setProfileForm({...profileForm, email: e.target.value})} placeholder="you@example.com" />
                      </div>
                      <div className="form-group">
                        <label>Phone</label>
                        <input type="text" value={profileForm.phone} onChange={e => setProfileForm({...profileForm, phone: e.target.value})} placeholder="+1 (XXX) XXX-XXXX" />
                      </div>
                      <div className="form-group">
                        <label>Location</label>
                        <input type="text" value={profileForm.location} onChange={e => setProfileForm({...profileForm, location: e.target.value})} placeholder="West Lafayette, IN" />
                      </div>
                      <div className="form-group">
                        <label>LinkedIn</label>
                        <input type="text" value={profileForm.linkedin} onChange={e => setProfileForm({...profileForm, linkedin: e.target.value})} placeholder="linkedin.com/in/..." />
                      </div>
                      <div className="form-group">
                        <label>GitHub</label>
                        <input type="text" value={profileForm.github} onChange={e => setProfileForm({...profileForm, github: e.target.value})} placeholder="github.com/..." />
                      </div>
                      
                      <div style={{ gridColumn: '1 / -1', borderTop: '1px solid var(--border)', paddingTop: '16px', marginTop: '8px' }}>
                        <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="material-symbols-outlined text-purple" style={{ fontSize: '18px' }}>target</span>
                          Job Targeting
                        </h4>
                      </div>
                      <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label>Target Roles (comma-separated)</label>
                        <input type="text" value={profileForm.targetRole} onChange={e => setProfileForm({...profileForm, targetRole: e.target.value})} placeholder="Product Manager Intern, APM, Technical PM Intern" />
                        <span className="text-xs text-muted" style={{ marginTop: '4px', display: 'block' }}>Include all variations you'd accept: PM Intern, APM, AI PM, Technical PM, etc.</span>
                      </div>
                      <div className="form-group">
                        <label>Employment Type</label>
                        <select value={profileForm.employmentType} onChange={e => setProfileForm({...profileForm, employmentType: e.target.value})}>
                          <option value="Internship">Internship</option>
                          <option value="Full-time">Full-time</option>
                          <option value="Co-op">Co-op</option>
                          <option value="Contract">Contract</option>
                          <option value="Part-time">Part-time</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Target Start Date (optional)</label>
                        <input type="text" value={profileForm.startDate} onChange={e => setProfileForm({...profileForm, startDate: e.target.value})} placeholder="e.g. Spring 2027" />
                        <span className="text-xs text-muted" style={{ marginTop: '4px', display: 'block' }}>Used as filter when scanning. Leave blank to match all dates.</span>
                      </div>
                      <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label>Preferred Locations (comma-separated)</label>
                        <input type="text" value={profileForm.preferredLocations} onChange={e => setProfileForm({...profileForm, preferredLocations: e.target.value})} placeholder="United States, Remote" />
                      </div>
                      <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input type="checkbox" checked={profileForm.remoteOk} onChange={e => setProfileForm({...profileForm, remoteOk: e.target.checked})} id="remote-ok-check" style={{ width: 'auto' }} />
                        <label htmlFor="remote-ok-check" style={{ margin: 0 }}>Open to remote roles</label>
                      </div>
                      
                      <div style={{ gridColumn: '1 / -1', borderTop: '1px solid var(--border)', paddingTop: '16px', marginTop: '8px' }}>
                        <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="material-symbols-outlined text-gold" style={{ fontSize: '18px' }}>auto_awesome</span>
                          Narrative
                        </h4>
                      </div>
                      <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label>Headline</label>
                        <input type="text" value={profileForm.headline} onChange={e => setProfileForm({...profileForm, headline: e.target.value})} placeholder="One-liner describing your value proposition" />
                      </div>
                      <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label>Career Story</label>
                        <textarea rows="3" value={profileForm.exitStory} onChange={e => setProfileForm({...profileForm, exitStory: e.target.value})} placeholder="Brief narrative about your career transition..." />
                      </div>
                    </form>
                  </div>
                </div>

                {/* Right panel: Resume PDF Tailoring */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="card-header-bold">
                    <h3 style={{ margin: 0 }}>Resume CV Tailoring</h3>
                  </div>
                  <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <p className="text-xs text-muted">
                      Compile an ATS-optimized PDF resume tailored to a specific application. Select the tracked application row below.
                    </p>
                    <div className="form-group">
                      <label>Application Row</label>
                      <select id="pdf-row-select" className="student-form">
                        {applications.map(app => (
                          <option key={app.n} value={app.n}>#{app.n} - {app.company} ({app.score})</option>
                        ))}
                      </select>
                    </div>
                    <button 
                      className="btn btn-primary w-full"
                      disabled={isRunningCmd}
                      onClick={() => {
                        const el = document.getElementById("pdf-row-select");
                        if (el) handleRunScript('generate_pdf', [el.value], `Tailoring Resume PDF for #${el.value}`);
                      }}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                      {isRunningCmd && runningCmdName.startsWith('Tailoring Resume PDF') ? (
                        <span className="material-symbols-outlined" style={{ animation: 'spin 2s linear infinite' }}>progress_activity</span>
                      ) : (
                        <span className="material-symbols-outlined">picture_as_pdf</span>
                      )}
                      <span>Compile PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── CV Editor Sub-Tab ───────────────────── */}
            {configSubTab === 'cv' && (
              <div className="card">
                <div className="card-header-bold" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="material-symbols-outlined text-gold">description</span>
                    <h3 style={{ margin: 0 }}>CV Editor (cv.md)</h3>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <label className="btn btn-secondary" style={{ cursor: 'pointer', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span className="material-symbols-outlined">upload_file</span>
                      <span>{isUploadingPdf ? 'Parsing...' : 'Upload PDF CV'}</span>
                      <input 
                        type="file" 
                        accept=".pdf" 
                        onChange={handlePdfUpload} 
                        style={{ display: 'none' }} 
                        disabled={isUploadingPdf}
                      />
                    </label>
                    <button className="btn btn-primary" onClick={handleSaveCv} disabled={isSavingCv}>
                      <span className="material-symbols-outlined">save</span>
                      <span>{isSavingCv ? 'Saving...' : 'Save CV'}</span>
                    </button>
                  </div>
                </div>
                <div className="card-body mt-4">
                  <p className="text-sm text-muted mb-4">
                    Edit your master CV in Markdown. This is the source used when generating tailored PDF resumes.
                  </p>
                  <textarea 
                    value={cvContent}
                    onChange={e => setCvContent(e.target.value)}
                    style={{ 
                      width: '100%', 
                      height: '600px', 
                      fontFamily: 'monospace', 
                      fontSize: '13px', 
                      background: 'var(--card-hover)', 
                      border: '1px solid var(--border)', 
                      borderRadius: 'var(--radius-md)', 
                      padding: '16px', 
                      color: 'var(--text-light)', 
                      lineHeight: '1.5',
                      resize: 'vertical'
                    }}
                  />
                </div>
              </div>
            )}

            {/* ── Config Files Sub-Tab ────────────────── */}
            {configSubTab === 'files' && (
              <div className="card">
                <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="flex-row align-center gap-2" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className="material-symbols-outlined text-gold">edit_note</span>
                    <select 
                      value={editingFile} 
                      onChange={e => setEditingFile(e.target.value)}
                      className="student-form"
                      style={{ width: 'auto', padding: '6px', fontWeight: 'bold' }}
                    >
                      <option value=".env">.env (API Keys & Credentials)</option>
                      <option value="config/profile.yml">profile.yml (Profile Data)</option>
                      <option value="modes/_profile.md">_profile.md (Targeting Narrative)</option>
                      <option value="portals.yml">portals.yml (Tracked Portals)</option>
                    </select>
                  </div>
                  <button className="btn btn-primary" onClick={handleSaveConfigFile} disabled={isSavingFile || isLoadingFile}>
                    <span className="material-symbols-outlined">save</span>
                    <span>{isSavingFile ? "Saving..." : "Save File"}</span>
                  </button>
                </div>
                <div className="card-body mt-4">
                  {isLoadingFile ? (
                    <div style={{ padding: '4rem', textAlign: 'center' }}>Loading file contents...</div>
                  ) : (
                    <textarea 
                      value={fileContent}
                      onChange={e => setFileContent(e.target.value)}
                      style={{ 
                        width: '100%', 
                        height: '500px', 
                        fontFamily: 'monospace', 
                        fontSize: '13px', 
                        background: 'var(--card-hover)', 
                        border: '1px solid var(--border)', 
                        borderRadius: 'var(--radius-md)', 
                        padding: '16px', 
                        color: 'var(--text-light)', 
                        lineHeight: '1.5',
                        resize: 'vertical'
                      }}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Edit Job Modal */}
      {isEditModalOpen && selectedJob && (
        <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && setIsEditModalOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '550px' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-title">Job Details / Edit (Row #{selectedJob.n})</span>
              <button className="modal-close" onClick={() => setIsEditModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="card-body mt-4">
              <form className="student-form" onSubmit={handleSaveJobDetail} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="form-group">
                  <label>Company</label>
                  <input type="text" readOnly disabled value={selectedJob.company || ''} />
                </div>
                <div className="form-group">
                  <label>Job Role</label>
                  <input type="text" readOnly disabled value={selectedJob.role || ''} />
                </div>
                <div className="form-group">
                  <label>Evaluation Score</label>
                  <input type="text" readOnly disabled value={selectedJob.score || '—'} />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select 
                    value={selectedJob.status} 
                    onChange={e => setSelectedJob({ ...selectedJob, status: e.target.value })}
                  >
                    {CANONICAL_STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
                  </select>
                </div>

                {selectedJob.status.toLowerCase() === 'interview' && (
                  <div style={{ border: '1px dashed var(--border)', padding: '12px', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span className="text-xs font-semibold text-gold">Interview Details (Syncs to Calendar)</span>
                    <div className="form-group">
                      <label>Interview Date</label>
                      <input 
                        type="date"
                        required
                        value={selectedJob.interviewDate || ''}
                        onChange={e => setSelectedJob({ ...selectedJob, interviewDate: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Interview Time</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 10:00 AM" 
                        value={selectedJob.interviewTime || ''} 
                        onChange={e => setSelectedJob({ ...selectedJob, interviewTime: e.target.value })} 
                      />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label>Notes</label>
                  <textarea 
                    rows="3" 
                    placeholder="Enter details..." 
                    value={selectedJob.notes || ''} 
                    onChange={e => setSelectedJob({ ...selectedJob, notes: e.target.value })} 
                  />
                </div>

                <div className="form-actions mt-4" style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  <button type="button" className="btn btn-danger" onClick={() => handleDeleteJob(selectedJob.n)}>Delete Application</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Evaluation Report Markdown View Modal */}
      {selectedReport && (
        <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && setSelectedReport(null)}>
          <div className="modal-card" style={{ maxWidth: '750px', maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-title">{selectedReport.title}</span>
              <button className="modal-close" onClick={() => setSelectedReport(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="card-body mt-4" style={{ overflowY: 'auto', flexGrow: 1 }}>
              <pre style={{ 
                whiteSpace: 'pre-wrap', 
                fontFamily: 'monospace', 
                fontSize: '12px', 
                lineHeight: '1.5',
                padding: '16px',
                background: 'var(--card-hover)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-light)'
              }}>
                {selectedReport.content}
              </pre>
            </div>
            <div className="form-actions mt-4" style={{ display: 'flex', justifyContent: 'flex-end', padding: '12px 0 0 0', borderTop: '1px solid var(--border)' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedReport(null)}>Close Report</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Result Summary Popup Modal ──────────────────────────────────── */}
      {resultSummary && (
        <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && setResultSummary(null)} style={{ zIndex: 1100 }}>
          <div className="modal-card" style={{ maxWidth: '480px', textAlign: 'center', padding: '32px' }}>
            <div style={{ marginBottom: '16px' }}>
              <span 
                className="material-symbols-outlined" 
                style={{ 
                  fontSize: '48px', 
                  color: resultSummary.status === 'success' ? '#10b981' : '#ef4444',
                  background: resultSummary.status === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                  borderRadius: '50%',
                  padding: '12px',
                  display: 'inline-flex'
                }}
              >
                {resultSummary.status === 'success' ? 'check_circle' : 'error'}
              </span>
            </div>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>{resultSummary.title}</h3>
            <p style={{ 
              color: 'var(--text-muted)', 
              fontSize: '14px', 
              lineHeight: '1.6',
              margin: '0 0 24px 0',
              whiteSpace: 'pre-wrap'
            }}>
              {resultSummary.summary}
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button 
                className="btn btn-secondary" 
                onClick={() => { setResultSummary(null); setShowTerminalDrawer(true); }}
                style={{ minWidth: '120px' }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>terminal</span>
                <span>View Full Log</span>
              </button>
              <button 
                className="btn btn-primary" 
                onClick={() => setResultSummary(null)}
                style={{ minWidth: '120px' }}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Terminal Log Drawer ───────────────────────────────────────── */}
      {showTerminalDrawer && (
        <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && setShowTerminalDrawer(false)} style={{ zIndex: 1050 }}>
          <div className="modal-card" style={{ maxWidth: '900px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', padding: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined text-green" style={{ fontSize: '20px' }}>terminal</span>
                <h3 style={{ margin: 0, fontSize: '16px' }}>Terminal Output</h3>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-secondary btn-sm" onClick={() => setTerminalLog([])} title="Clear log">
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>delete</span>
                  <span>Clear</span>
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => setShowTerminalDrawer(false)}>
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>close</span>
                </button>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', background: '#0a0b10' }}>
              {terminalLog.length === 0 ? (
                <p style={{ color: '#6b7280', fontFamily: 'monospace', fontSize: '13px' }}>No terminal output yet. Run a command to see output here.</p>
              ) : (
                <pre style={{ 
                  whiteSpace: 'pre-wrap', 
                  wordBreak: 'break-word',
                  fontFamily: '"Fira Code", "SF Mono", Consolas, monospace', 
                  fontSize: '12px', 
                  lineHeight: '1.6',
                  color: '#e5e5e5',
                  margin: 0
                }}>
                  {terminalLog.map((line, i) => {
                    let color = '#e5e5e5';
                    if (line.includes('✓') || line.includes('success') || line.includes('✅')) color = '#34d399';
                    else if (line.includes('✗') || line.includes('FAILED') || line.includes('error')) color = '#f87171';
                    else if (line.includes('⚠') || line.includes('WARNING') || line.includes('SKIP')) color = '#fbbf24';
                    else if (line.startsWith('>') || line.startsWith('Running')) color = '#818cf8';
                    return <span key={i} style={{ color, display: 'block' }}>{line}</span>;
                  })}
                  {isRunningCmd && (
                    <span style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                      <span className="material-symbols-outlined" style={{ animation: 'spin 2s linear infinite', fontSize: '16px' }}>progress_activity</span>
                      Running: {runningCmdName}...
                    </span>
                  )}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
