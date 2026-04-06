import { useState } from "react";
import {
  LayoutDashboard, FilePlus, LayoutTemplate, FileText, Crown,
  LogOut, Copy, Trash2, Loader2, ChevronRight, Check, Mail, Zap, Star
} from "lucide-react";

// ── Helpers ──────────────────────────────────────────────────────────────────

const initForm = () => ({
  jobTitle: '', department: '', clientFeedback: '',
  vision: '', mission: '', culture: '', teamSize: '', hierarchy: '',
  keyResults: '', successMetrics: '', careerGrowth: '', targetCompanies: '', noGoCompanies: '',
  reportTeam: '', teamMission: '', problemsSolving: '', reasonApply: '',
  rolePurpose: '', problemSolve: '', dayToDay: '', mainProjects: '',
  seniority: '', personalityTraits: '', mandatorySkills: '', certifications: '', niceToHaves: '',
  whyHiring: '', noGos: '', screeningQuestions: '', searchBackground: '', languages: '',
  salary: '', location: '', remotePolicy: 'Hybrid', relocation: 'No', startDate: '', closeDate: '', contractType: '',
  stages: [
    { stage: 'Screening', owner: 'Hiire', assess: '', comments: '' },
    { stage: 'Cultural Interview - Teams', owner: '', assess: '', comments: '' },
    { stage: 'Challenge', owner: '', assess: '', comments: '' },
    { stage: 'Final Interview', owner: '', assess: '', comments: '' },
  ],
  partnership: 'No',
});

const TMPL = {
  'Senior Software Engineer': { jobTitle: 'Senior Software Engineer', department: 'Engineering', seniority: 'Senior (5+ years)', languages: 'English' },
  'Product Manager': { jobTitle: 'Product Manager', department: 'Product', seniority: 'Mid-Senior (3–6 years)', languages: 'English, Portuguese' },
  'Sales Manager': { jobTitle: 'Sales Manager', department: 'Sales', seniority: 'Senior (5+ years)', languages: 'English, Portuguese' },
};

const STEPS = ['Company', 'Product', 'Role', 'Requirements', 'Logistics', 'Process'];
const todayStr = () => new Date().toLocaleDateString('pt-PT');

function inlineBold(text) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  if (parts.length === 1) return text;
  return parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="text-slate-800">{p}</strong> : p);
}

function renderMarkdown(text) {
  if (!text) return null;
  const lines = text.split('\n'), out = [];
  let list = [];
  const flush = () => { if (list.length) { out.push(<ul key={`ul${out.length}`} className="list-disc ml-5 mb-2 space-y-1">{list}</ul>); list = []; } };
  lines.forEach((line, i) => {
    if (line.startsWith('### ')) { flush(); out.push(<h3 key={i} className="text-sm font-semibold text-slate-700 mt-4 mb-1">{line.slice(4)}</h3>); }
    else if (line.startsWith('## ')) { flush(); out.push(<h2 key={i} className="text-base font-bold text-slate-800 mt-6 mb-2 pb-1 border-b border-slate-200">{line.slice(3)}</h2>); }
    else if (line.startsWith('# ')) { flush(); out.push(<h1 key={i} className="text-xl font-bold text-slate-900 mb-4">{line.slice(2)}</h1>); }
    else if (line.startsWith('- ') || line.startsWith('* ')) { list.push(<li key={i} className="text-slate-600 text-sm">{inlineBold(line.slice(2))}</li>); }
    else if (line.trim() === '') { flush(); out.push(<div key={i} className="h-2" />); }
    else { flush(); out.push(<p key={i} className="text-slate-600 text-sm mb-1">{inlineBold(line)}</p>); }
  });
  flush();
  return out;
}

function Field({ label, k, form, upd, type = 'textarea', placeholder, rows = 3 }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">{label}</label>
      {type === 'textarea'
        ? <textarea value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={placeholder} rows={rows}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 resize-none text-slate-800 placeholder:text-slate-400 bg-white" />
        : <input type={type === 'email' ? 'email' : 'text'} value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={placeholder}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-800 placeholder:text-slate-400 bg-white" />
      }
    </div>
  );
}

// ── Auth pages ────────────────────────────────────────────────────────────────

function AuthShell({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <div className="bg-amber-500 rounded-xl px-4 py-2 text-white font-bold text-2xl tracking-tight">hi!re</div>
        </div>
        {children}
      </div>
    </div>
  );
}

function LoginPage({ onLogin, goSignup }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');

  const handle = () => {
    if (!name.trim() || !email.trim()) { setErr('Please fill in all fields.'); return; }
    if (!email.includes('@')) { setErr('Please enter a valid email address.'); return; }
    onLogin({ name: name.trim(), email: email.trim(), company: '' });
  };

  return (
    <AuthShell>
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Welcome back</h1>
        <p className="text-slate-400 text-sm mb-6">Log in to your Hiire account</p>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name"
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-slate-800 placeholder:text-slate-400" />
        </div>
        <div className="mb-2">
          <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" type="email"
            onKeyDown={e => e.key === 'Enter' && handle()}
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-slate-800 placeholder:text-slate-400" />
        </div>

        {err && <p className="text-red-500 text-xs mb-3 mt-2">{err}</p>}

        <button onClick={handle}
          className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-700 transition-colors mt-4">
          Log in
        </button>

        <p className="text-center text-sm text-slate-400 mt-5">
          Don't have an account?{' '}
          <button onClick={goSignup} className="text-amber-500 font-semibold hover:text-amber-600 transition-colors">Create one</button>
        </p>
      </div>
    </AuthShell>
  );
}

function SignupPage({ onSignup, goLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [err, setErr] = useState('');

  const handle = () => {
    if (!name.trim() || !email.trim() || !company.trim()) { setErr('Please fill in all fields.'); return; }
    if (!email.includes('@')) { setErr('Please enter a valid email address.'); return; }
    onSignup({ name: name.trim(), email: email.trim(), company: company.trim() });
  };

  return (
    <AuthShell>
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Create your account</h1>
        <p className="text-slate-400 text-sm mb-6">Start aligning every hire from day one</p>

        {[
          { label: 'Name', val: name, set: setName, ph: 'Your full name' },
          { label: 'Email', val: email, set: setEmail, ph: 'you@company.com' },
          { label: 'Company Name', val: company, set: setCompany, ph: 'Your company or agency' },
        ].map(({ label, val, set, ph }) => (
          <div key={label} className="mb-4">
            <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">{label}</label>
            <input value={val} onChange={e => set(e.target.value)} placeholder={ph}
              onKeyDown={e => e.key === 'Enter' && handle()}
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-slate-800 placeholder:text-slate-400" />
          </div>
        ))}

        {err && <p className="text-red-500 text-xs mb-2">{err}</p>}

        <button onClick={handle}
          className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-700 transition-colors mt-2">
          Create account
        </button>

        <p className="text-center text-sm text-slate-400 mt-5">
          Already have an account?{' '}
          <button onClick={goLogin} className="text-amber-500 font-semibold hover:text-amber-600 transition-colors">Log in</button>
        </p>
      </div>
    </AuthShell>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────

export default function App() {
  // Auth
  const [authView, setAuthView] = useState('login'); // 'login' | 'signup' | 'app'
  const [user, setUser] = useState(null);

  const handleLogin = (u) => { setUser(u); setAuthView('app'); };
  const handleSignup = (u) => { setUser(u); setAuthView('app'); };
  const handleLogout = () => { setUser(null); setAuthView('login'); setView('dashboard'); };

  // App
  const [view, setView] = useState('dashboard');
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initForm());
  const [intakes, setIntakes] = useState([
    { id: 1, title: 'Product Manager', dept: 'Product', date: '18/03/2026', status: 'draft', brief: '' },
    { id: 2, title: 'People & Culture Partner', dept: 'People', date: '17/03/2026', status: 'completed', brief: '# Hiring Brief: People & Culture Partner\n\n## Role Overview\nSample brief — complete an intake to generate a real one.' },
  ]);
  const [activeBrief, setActiveBrief] = useState({ title: '', brief: '' });
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (authView === 'login') return <LoginPage onLogin={handleLogin} goSignup={() => setAuthView('signup')} />;
  if (authView === 'signup') return <SignupPage onSignup={handleSignup} goLogin={() => setAuthView('login')} />;

  const upd = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const updStage = (i, k, v) => setForm(p => { const s = [...p.stages]; s[i] = { ...s[i], [k]: v }; return { ...p, stages: s }; });

  const startIntake = (tmpl = null) => {
    const base = initForm();
    if (tmpl) Object.assign(base, TMPL[tmpl]);
    setForm(base); setStep(0); setView('intake');
  };

  const saveDraft = () => {
    const d = { id: Date.now(), title: form.jobTitle || 'Untitled', dept: form.department || '—', date: todayStr(), status: 'draft', brief: '' };
    setIntakes(p => [d, ...p]); setView('dashboard');
  };

  const generate = async () => {
    setGenerating(true);
    setActiveBrief({ title: form.jobTitle || 'Hiring Brief', brief: '' });
    setView('brief');
    const prompt = `You are a senior recruitment consultant at Hiire, a Portuguese recruitment agency. Based on the intake data below, write a polished professional Hiring Brief in English. Use markdown with ##, ###, bullet points, and **bold**. Be specific and actionable. Skip empty fields gracefully.

Structure:
# Hiring Brief: ${form.jobTitle || 'Role'}
## Role Overview
## Company Context
## Team & Reporting Structure
## Main Responsibilities
## Ideal Candidate Profile
### Seniority & Experience
### Must-Have Personality Traits
### Technical Requirements
### Nice to Haves
## Red Flags & No-Gos
## Logistics
## Key Screening Questions
## Recruitment Process

Intake:
Role: ${form.jobTitle} | Dept: ${form.department} | Seniority: ${form.seniority} | Languages: ${form.languages}
Vision: ${form.vision} | Mission: ${form.mission} | Culture: ${form.culture}
Team: ${form.teamSize} people | Hierarchy: ${form.hierarchy}
Success metrics: ${form.successMetrics} | Career growth: ${form.careerGrowth}
Target companies: ${form.targetCompanies} | No-go companies: ${form.noGoCompanies}
Reports to/team: ${form.reportTeam} | Team mission: ${form.teamMission}
Problems solving: ${form.problemsSolving} | Why apply: ${form.reasonApply}
Role purpose: ${form.rolePurpose} | Problem to solve: ${form.problemSolve}
Day to day: ${form.dayToDay} | Main projects: ${form.mainProjects}
Personality must-haves: ${form.personalityTraits}
Mandatory skills: ${form.mandatorySkills} | Certifications: ${form.certifications}
Nice to haves: ${form.niceToHaves} | Why hiring: ${form.whyHiring} | No-gos: ${form.noGos}
Screening questions: ${form.screeningQuestions} | Search background: ${form.searchBackground}
Salary: ${form.salary} | Location: ${form.location} | Remote: ${form.remotePolicy} | Relocation: ${form.relocation}
Start: ${form.startDate} | Close by: ${form.closeDate} | Contract: ${form.contractType}
Process: ${form.stages.map(s => `${s.stage} (${s.owner})`).join(' → ')}`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1000, messages: [{ role: 'user', content: prompt }] })
      });
      const data = await res.json();
      const text = data.content?.find(b => b.type === 'text')?.text || 'Could not generate brief.';
      const entry = { id: Date.now(), title: form.jobTitle || 'Untitled', dept: form.department || '—', date: todayStr(), status: 'completed', brief: text };
      setIntakes(p => [entry, ...p]);
      setActiveBrief({ title: form.jobTitle || 'Hiring Brief', brief: text });
    } catch {
      setActiveBrief({ title: form.jobTitle || 'Hiring Brief', brief: 'Error generating brief. Please try again.' });
    }
    setGenerating(false);
  };

  const copyBrief = () => {
    navigator.clipboard.writeText(activeBrief.brief);
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  // ── Step content ────────────────────────────────────────────────────────────
  const steps = [
    <div key="co">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Job Title *" k="jobTitle" form={form} upd={upd} type="text" placeholder="e.g. Senior Product Manager" />
        <Field label="Department" k="department" form={form} upd={upd} type="text" placeholder="e.g. Product" />
      </div>
      <Field label="Client Feedback / Context" k="clientFeedback" form={form} upd={upd} placeholder="Any prior feedback or context from the client..." rows={2} />
      <Field label="Vision" k="vision" form={form} upd={upd} placeholder="Company vision..." />
      <Field label="Mission" k="mission" form={form} upd={upd} placeholder="Company mission..." />
      <Field label="Culture" k="culture" form={form} upd={upd} placeholder="Describe the culture..." />
      <div className="grid grid-cols-2 gap-4">
        <Field label="Nº of People" k="teamSize" form={form} upd={upd} type="text" placeholder="e.g. 80" />
        <Field label="Hierarchy" k="hierarchy" form={form} upd={upd} type="text" placeholder="e.g. Flat, Matrix…" />
      </div>
    </div>,
    <div key="pr">
      <Field label="Key Results" k="keyResults" form={form} upd={upd} placeholder="Key results for this quarter/year?" />
      <Field label="How would you measure success?" k="successMetrics" form={form} upd={upd} placeholder="Key metrics of success..." />
      <Field label="What career growth can this person have?" k="careerGrowth" form={form} upd={upd} placeholder="Career path and growth opportunities..." />
      <Field label="Target Companies or Industries" k="targetCompanies" form={form} upd={upd} placeholder="Where should we look?" />
      <Field label="No-go Companies (Off-limits)" k="noGoCompanies" form={form} upd={upd} placeholder="Companies we cannot approach..." />
    </div>,
    <div key="ro">
      <Field label="Report & Current Team" k="reportTeam" form={form} upd={upd} placeholder="Who does this person report to? Team composition?" />
      <Field label="Team Mission" k="teamMission" form={form} upd={upd} placeholder="What is the team's mission?" />
      <Field label="What type of problems is the team solving?" k="problemsSolving" form={form} upd={upd} placeholder="Key challenges..." />
      <Field label="What would make someone want this job?" k="reasonApply" form={form} upd={upd} placeholder="The compelling pitch for a top candidate..." />
      <Field label="What is the purpose of this role?" k="rolePurpose" form={form} upd={upd} placeholder="Why does this role exist?" />
      <Field label="What problem will they solve?" k="problemSolve" form={form} upd={upd} placeholder="The core problem this hire addresses..." />
      <Field label="Day to Day" k="dayToDay" form={form} upd={upd} placeholder="Typical activities..." />
      <Field label="Main Projects" k="mainProjects" form={form} upd={upd} placeholder="Key projects they'll work on..." />
    </div>,
    <div key="re">
      <Field label="Seniority" k="seniority" form={form} upd={upd} type="text" placeholder="e.g. Senior (5+ years)" />
      <Field label="Must-Have Personality Traits" k="personalityTraits" form={form} upd={upd} placeholder="e.g. Ownership mindset, structured thinker..." />
      <Field label="Technical Skills — What is Mandatory?" k="mandatorySkills" form={form} upd={upd} placeholder="Non-negotiable technical requirements..." />
      <Field label="Certifications" k="certifications" form={form} upd={upd} type="text" placeholder="e.g. AWS Certified, PMP..." />
      <Field label="Technical Nice to Haves" k="niceToHaves" form={form} upd={upd} placeholder="Bonus skills, not required..." />
      <Field label="Why Are We Hiring? (Backfill, New Role…)" k="whyHiring" form={form} upd={upd} type="text" placeholder="e.g. New role, backfill, expansion..." />
      <Field label="No-go's" k="noGos" form={form} upd={upd} placeholder="Candidate profiles to avoid..." />
      <Field label="Key Screening Questions (Technical)" k="screeningQuestions" form={form} upd={upd} placeholder="Questions to validate fit..." />
      <Field label="Job Title or Academic Background to Search" k="searchBackground" form={form} upd={upd} placeholder="e.g. Software Engineer, MSc Computer Science..." />
      <Field label="Languages" k="languages" form={form} upd={upd} type="text" placeholder="e.g. English (fluent), Portuguese (native)" />
    </div>,
    <div key="lo">
      <Field label="Salary Range + Benefits" k="salary" form={form} upd={upd} type="text" placeholder="e.g. €60k–€75k + equity + health" />
      <Field label="Location" k="location" form={form} upd={upd} type="text" placeholder="e.g. Lisbon, Portugal" />
      <div className="grid grid-cols-2 gap-4">
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Remote / Office</label>
          <select value={form.remotePolicy} onChange={e => upd('remotePolicy', e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 bg-white">
            {['On-site', 'Hybrid', 'Remote', 'Remote-first', 'Flexible'].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Open to Relocation?</label>
          <select value={form.relocation} onChange={e => upd('relocation', e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 bg-white">
            {['No', 'Yes', 'Yes (with support)'].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Starting Date" k="startDate" form={form} upd={upd} type="text" placeholder="e.g. ASAP, June 2026" />
        <Field label="Expected Close Date" k="closeDate" form={form} upd={upd} type="text" placeholder="e.g. End of May 2026" />
      </div>
      <Field label="Type of Contract" k="contractType" form={form} upd={upd} type="text" placeholder="e.g. Full-time, Contractor, Fixed-term" />
    </div>,
    <div key="po">
      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-600 mb-3 uppercase tracking-wide">Recruitment Process</label>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>{['Stage', 'Owner', 'What we assess', 'Comments'].map(h => (
                <th key={h} className="text-left px-3 py-2 font-semibold text-slate-600 text-xs border-b border-slate-200">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {form.stages.map((s, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-0">
                  {['stage', 'owner', 'assess', 'comments'].map(k => (
                    <td key={k} className="px-2 py-1.5">
                      <input value={s[k]} onChange={e => updStage(i, k, e.target.value)}
                        placeholder={k === 'assess' ? 'What we evaluate...' : k === 'comments' ? 'Notes...' : ''}
                        className="w-full text-sm focus:outline-none bg-transparent text-slate-700 placeholder:text-slate-300" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wide">Publicly announce partnership on social media?</label>
        <div className="flex gap-3">
          {['Yes', 'No'].map(opt => (
            <button key={opt} onClick={() => upd('partnership', opt)}
              className={`px-6 py-2 rounded-lg text-sm font-medium border transition-colors ${form.partnership === opt ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>,
  ];

  // ── Sidebar ─────────────────────────────────────────────────────────────────
  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U';

  const Sidebar = () => (
    <aside style={{ width: sidebarOpen ? 256 : 64 }} className="bg-slate-900 h-screen flex flex-col fixed top-0 left-0 z-20 transition-all duration-200 overflow-hidden">
      <div className="p-4 flex items-center gap-3 border-b border-slate-800 cursor-pointer" onClick={() => setSidebarOpen(p => !p)}>
        <div className="bg-amber-500 rounded px-2 py-1 text-white font-bold text-sm flex-shrink-0">hi!re</div>
        {sidebarOpen && <span className="text-slate-400 text-xs">Intake Assistant</span>}
      </div>
      <nav className="flex-1 p-3 overflow-y-auto">
        {sidebarOpen && <p className="text-slate-500 text-xs uppercase tracking-wider px-2 mb-2 mt-2">Main</p>}
        {[
          { Icon: LayoutDashboard, label: 'Dashboard', v: 'dashboard', fn: () => setView('dashboard') },
          { Icon: FilePlus, label: 'New Intake', v: 'intake', fn: () => startIntake() },
          { Icon: LayoutTemplate, label: 'Templates', v: 'templates', fn: () => setView('templates') },
        ].map(({ Icon, label, v, fn }) => (
          <button key={v} onClick={fn}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 text-sm transition-colors ${view === v ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            <Icon size={16} className="flex-shrink-0" />
            {sidebarOpen && label}
          </button>
        ))}
        {sidebarOpen && <p className="text-slate-500 text-xs uppercase tracking-wider px-2 mb-2 mt-5">Outputs</p>}
        <button onClick={() => setView('briefs')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 text-sm transition-colors ${view === 'briefs' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
          <FileText size={16} className="flex-shrink-0" />
          {sidebarOpen && 'Hiring Briefs'}
        </button>
        <button onClick={() => setView('upgrade')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm mt-3 transition-colors ${view === 'upgrade' ? 'bg-amber-500 text-white' : 'text-amber-400 hover:bg-slate-800'}`}>
          <Crown size={16} className="flex-shrink-0" />
          {sidebarOpen && 'Upgrade Plan'}
        </button>
      </nav>
      <div className="p-4 border-t border-slate-800">
        {sidebarOpen ? (
          <>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{initials}</div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-medium truncate">{user?.name}</p>
                <p className="text-slate-500 text-xs truncate">{user?.email}</p>
              </div>
              <span className="text-xs border border-slate-600 text-slate-400 px-2 py-0.5 rounded-full">Free</span>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 text-slate-500 hover:text-white text-xs transition-colors">
              <LogOut size={14} /> Sign out
            </button>
          </>
        ) : (
          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white text-xs font-bold">{initials}</div>
        )}
      </div>
    </aside>
  );

  const ml = sidebarOpen ? 256 : 64;

  // ── Views ───────────────────────────────────────────────────────────────────
  const Dashboard = () => (
    <div className="p-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage your hiring intakes and generate hiring briefs.{' '}
            <span className="text-slate-400">({intakes.length}/10 intakes used)</span>
          </p>
        </div>
        <button onClick={() => startIntake()}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
          <FilePlus size={16} /> New Intake
        </button>
      </div>
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <LayoutTemplate size={15} className="text-slate-400" />
          <h2 className="font-semibold text-slate-700 text-sm">Quick Start Templates</h2>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {Object.keys(TMPL).map(t => (
            <button key={t} onClick={() => startIntake(t)}
              className="bg-white rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-all border border-slate-100 text-left group">
              <div>
                <p className="font-semibold text-slate-800 text-sm">{t}</p>
                <p className="text-slate-400 text-xs mt-0.5">{TMPL[t].department}</p>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500 transition-colors flex-shrink-0" />
            </button>
          ))}
        </div>
      </section>
      <section>
        <div className="flex items-center gap-2 mb-4">
          <FileText size={15} className="text-slate-400" />
          <h2 className="font-semibold text-slate-700 text-sm">Recent Intakes</h2>
        </div>
        {intakes.length === 0 && <p className="text-slate-400 text-sm">No intakes yet.</p>}
        <div className="space-y-3">
          {intakes.map(intake => (
            <div key={intake.id} className="bg-white rounded-xl p-4 flex items-center justify-between border border-slate-100 hover:shadow-sm transition-shadow">
              <div className={intake.brief ? 'cursor-pointer' : ''} onClick={() => intake.brief && (setActiveBrief({ title: intake.title, brief: intake.brief }), setView('brief'))}>
                <p className="font-semibold text-slate-800">{intake.title}</p>
                <p className="text-slate-400 text-sm">{intake.dept} · {intake.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${intake.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                  {intake.status}
                </span>
                <button onClick={() => startIntake()} title="Duplicate" className="text-slate-300 hover:text-slate-600 p-1 transition-colors"><Copy size={15} /></button>
                <button onClick={() => setIntakes(p => p.filter(i => i.id !== intake.id))} title="Delete" className="text-slate-300 hover:text-red-400 p-1 transition-colors"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const IntakeForm = () => (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => setView('dashboard')} className="text-slate-400 hover:text-slate-700 text-sm transition-colors">← Back</button>
        <h1 className="text-xl font-bold text-slate-900">New Intake</h1>
        {form.jobTitle && <span className="text-slate-400 text-sm">— {form.jobTitle}</span>}
      </div>
      <div className="flex gap-1 mb-8">
        {STEPS.map((s, i) => (
          <button key={i} onClick={() => setStep(i)} className="flex-1">
            <div className={`py-1.5 text-xs font-medium rounded-lg transition-colors ${i === step ? 'bg-slate-800 text-white' : i < step ? 'bg-slate-300 text-slate-700' : 'bg-slate-100 text-slate-400'}`}>{s}</div>
          </button>
        ))}
      </div>
      <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm mb-6">
        <h2 className="text-base font-bold text-slate-800 mb-5">{STEPS[step]}</h2>
        {steps[step]}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {step > 0 && <button onClick={() => setStep(s => s - 1)} className="px-4 py-2 text-sm text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">← Back</button>}
          <button onClick={saveDraft} className="px-4 py-2 text-sm text-slate-400 hover:text-slate-700 transition-colors">Save Draft</button>
        </div>
        <button onClick={step < STEPS.length - 1 ? () => setStep(s => s + 1) : generate}
          className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-slate-700 transition-colors">
          {step < STEPS.length - 1 ? 'Continue →' : '✨ Generate Brief'}
        </button>
      </div>
    </div>
  );

  const BriefView = () => (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setView('dashboard')} className="text-slate-400 hover:text-slate-700 text-sm transition-colors">← Dashboard</button>
          <h1 className="text-xl font-bold text-slate-900">{activeBrief.title || 'Hiring Brief'}</h1>
        </div>
        {!generating && activeBrief.brief && (
          <button onClick={copyBrief} className="flex items-center gap-2 border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm hover:bg-slate-50 transition-colors">
            {copied ? <><Check size={14} className="text-green-500" /> Copied!</> : <><Copy size={14} /> Copy</>}
          </button>
        )}
      </div>
      <div className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm min-h-64">
        {generating
          ? <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 size={32} className="animate-spin text-amber-500" />
              <p className="text-slate-400 text-sm">Generating your hiring brief…</p>
            </div>
          : <div>{renderMarkdown(activeBrief.brief)}</div>
        }
      </div>
    </div>
  );

  const Templates = () => (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-1">Templates</h1>
      <p className="text-slate-400 text-sm mb-8">Quick start templates to speed up your intake.</p>
      <div className="grid grid-cols-3 gap-5">
        {Object.keys(TMPL).map(t => (
          <div key={t} className="bg-white rounded-xl p-6 border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mb-4">
              <FileText size={20} className="text-amber-500" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">{t}</h3>
            <p className="text-slate-400 text-sm mb-5">{TMPL[t].department}</p>
            <button onClick={() => startIntake(t)} className="w-full bg-slate-800 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
              Use Template
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const BriefsList = () => {
    const completed = intakes.filter(i => i.status === 'completed' && i.brief);
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Hiring Briefs</h1>
        <p className="text-slate-400 text-sm mb-8">All AI-generated briefs from completed intakes.</p>
        {completed.length === 0
          ? <p className="text-slate-400 text-sm">No briefs yet. Complete an intake to generate your first one.</p>
          : <div className="space-y-3">
              {completed.map(intake => (
                <div key={intake.id} onClick={() => { setActiveBrief({ title: intake.title, brief: intake.brief }); setView('brief'); }}
                  className="bg-white rounded-xl p-4 flex items-center justify-between border border-slate-100 hover:shadow-sm transition-shadow cursor-pointer">
                  <div>
                    <p className="font-semibold text-slate-800">{intake.title}</p>
                    <p className="text-slate-400 text-sm">{intake.dept} · {intake.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-green-100 text-green-700">completed</span>
                    <ChevronRight size={16} className="text-slate-300" />
                  </div>
                </div>
              ))}
            </div>
        }
      </div>
    );
  };

  const UpgradePage = () => {
    const FREE = ['Up to 10 intakes / month', '3 quick-start templates', 'AI-generated hiring briefs', 'Copy & share briefs'];
    const PRO  = ['Unlimited intakes', 'Custom templates', 'Advanced brief customisation', 'PDF export', 'Priority support', 'Team collaboration', 'White-label output', 'Dedicated onboarding'];
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Choose your plan</h1>
          <p className="text-slate-500">Scale your recruitment workflow with the right tools</p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {/* Free */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col">
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                  <Zap size={16} className="text-slate-500" />
                </div>
                <span className="font-semibold text-slate-700">Free</span>
              </div>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-4xl font-bold text-slate-900">€0</span>
                <span className="text-slate-400 text-sm mb-1.5">/ month</span>
              </div>
              <p className="text-slate-400 text-sm">Everything you need to get started</p>
            </div>
            <ul className="space-y-3 flex-1 mb-6">
              {FREE.map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Check size={15} className="text-green-500 flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <div className="w-full bg-slate-100 text-slate-500 py-2.5 rounded-lg text-sm font-semibold text-center cursor-default">
              Current plan
            </div>
          </div>

          {/* Pro */}
          <div className="bg-slate-900 rounded-2xl p-7 flex flex-col relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                  <Star size={16} className="text-white" />
                </div>
                <span className="font-semibold text-white">Pro</span>
              </div>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-4xl font-bold text-white">Custom</span>
              </div>
              <p className="text-slate-400 text-sm">Tailored to your team's needs</p>
            </div>
            <ul className="space-y-3 flex-1 mb-6">
              {PRO.map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <Check size={15} className="text-amber-400 flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <a href="mailto:goncalo@hiire.pt"
              className="w-full bg-amber-500 hover:bg-amber-400 text-white py-3 rounded-lg text-sm font-semibold text-center flex items-center justify-center gap-2 transition-colors">
              <Mail size={15} /> Contact Gonçalo
            </a>
            <p className="text-center text-slate-500 text-xs mt-3">goncalo@hiire.pt</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <main style={{ marginLeft: ml }} className="flex-1 overflow-y-auto transition-all duration-200">
        {view === 'dashboard'  && <Dashboard />}
        {view === 'intake'     && <IntakeForm />}
        {view === 'brief'      && <BriefView />}
        {view === 'templates'  && <Templates />}
        {view === 'briefs'     && <BriefsList />}
        {view === 'upgrade'    && <UpgradePage />}
      </main>
    </div>
  );
}
