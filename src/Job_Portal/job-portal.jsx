import { useState } from "react";

// ─── Initial Data ────────────────────────────────────────────────────────────
const initialCompanies = [
  { id: 1, name: "TechNova Inc.", industry: "Software", logo: "🚀", location: "San Francisco, CA", desc: "Building next-gen cloud solutions." },
  { id: 2, name: "GreenLeaf Corp.", industry: "CleanTech", logo: "🌿", location: "Austin, TX", desc: "Sustainable energy for the future." },
  { id: 3, name: "Pinnacle Finance", industry: "FinTech", logo: "💼", location: "New York, NY", desc: "Redefining modern banking." },
  { id: 4, name: "MediCare AI", industry: "HealthTech", logo: "🏥", location: "Boston, MA", desc: "AI-powered healthcare solutions." },
  { id: 5, name: "DesignHub", industry: "Creative", logo: "🎨", location: "Los Angeles, CA", desc: "Where creativity meets technology." },
  { id: 6, name: "DataBridge", industry: "Analytics", logo: "📊", location: "Seattle, WA", desc: "Turning data into decisions." },
  { id: 7, name: "CloudSpark", industry: "Infrastructure", logo: "⚡", location: "Denver, CO", desc: "Cloud infrastructure redefined." },
  { id: 8, name: "EduWave", industry: "EdTech", logo: "📚", location: "Chicago, IL", desc: "Transforming education globally." },
  { id: 9, name: "RoboWorks", industry: "Robotics", logo: "🤖", location: "Detroit, MI", desc: "Autonomous systems for industry." },
  { id: 10, name: "CyberShield", industry: "Cybersecurity", logo: "🛡️", location: "Washington, DC", desc: "Protecting the digital world." },
];

const initialJobs = [
  { id: 1, companyId: 1, title: "Frontend Engineer", type: "Full-time", salary: "$120k–$150k", skills: ["React", "TypeScript", "CSS"] },
  { id: 2, companyId: 1, title: "Backend Engineer", type: "Full-time", salary: "$130k–$160k", skills: ["Node.js", "PostgreSQL", "AWS"] },
  { id: 3, companyId: 2, title: "Energy Analyst", type: "Full-time", salary: "$90k–$110k", skills: ["Python", "Data Analysis", "Excel"] },
  { id: 4, companyId: 2, title: "Sustainability Manager", type: "Contract", salary: "$80k–$100k", skills: ["Project Management", "ESG"] },
  { id: 5, companyId: 3, title: "Financial Engineer", type: "Full-time", salary: "$140k–$180k", skills: ["Quantitative Finance", "Python", "ML"] },
  { id: 6, companyId: 4, title: "ML Engineer", type: "Full-time", salary: "$150k–$190k", skills: ["PyTorch", "TensorFlow", "Python"] },
  { id: 7, companyId: 4, title: "Healthcare Data Scientist", type: "Full-time", salary: "$130k–$165k", skills: ["R", "Statistics", "SQL"] },
  { id: 8, companyId: 5, title: "UI/UX Designer", type: "Full-time", salary: "$95k–$120k", skills: ["Figma", "Adobe XD", "Prototyping"] },
  { id: 9, companyId: 6, title: "Data Engineer", type: "Full-time", salary: "$125k–$155k", skills: ["Spark", "Kafka", "Python"] },
  { id: 10, companyId: 7, title: "DevOps Engineer", type: "Full-time", salary: "$130k–$160k", skills: ["Kubernetes", "Docker", "Terraform"] },
  { id: 11, companyId: 8, title: "Instructional Designer", type: "Part-time", salary: "$60k–$80k", skills: ["E-learning", "Articulate", "LMS"] },
  { id: 12, companyId: 9, title: "Robotics Engineer", type: "Full-time", salary: "$140k–$175k", skills: ["ROS", "C++", "Computer Vision"] },
  { id: 13, companyId: 10, title: "Security Analyst", type: "Full-time", salary: "$110k–$140k", skills: ["Penetration Testing", "SIEM", "Networking"] },
  { id: 14, companyId: 3, title: "Product Manager", type: "Full-time", salary: "$120k–$150k", skills: ["Agile", "Roadmapping", "Stakeholder Mgmt"] },
  { id: 15, companyId: 5, title: "Brand Strategist", type: "Contract", salary: "$85k–$105k", skills: ["Brand Identity", "Marketing", "Research"] },
];

const employeeProfile = {
  name: "Alex Johnson",
  title: "Full-Stack Developer",
  email: "alex.johnson@email.com",
  phone: "+1 (555) 234-5678",
  location: "San Francisco, CA",
  experience: "5 years",
  skills: ["React", "Node.js", "Python", "TypeScript", "PostgreSQL", "AWS"],
  education: "B.S. Computer Science, Stanford University",
  about: "Passionate full-stack developer with 5 years of experience building scalable web applications. Love working on challenging problems and collaborating with cross-functional teams.",
  avatar: "AJ",
};

// ─── Color tokens ────────────────────────────────────────────────────────────
const colors = {
  bg: "#0F1117",
  surface: "#1A1D27",
  card: "#21253A",
  border: "#2E3250",
  accent: "#6C63FF",
  accentLight: "#8B83FF",
  accentGlow: "rgba(108,99,255,0.15)",
  success: "#22C55E",
  successGlow: "rgba(34,197,94,0.15)",
  warning: "#F59E0B",
  text: "#E8E9F3",
  textMuted: "#8B8FA8",
  textDim: "#5A5F78",
  danger: "#EF4444",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${colors.bg}; color: ${colors.text}; font-family: 'Inter', sans-serif; }
  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* NAV */
  .nav { background: ${colors.surface}; border-bottom: 1px solid ${colors.border}; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; height: 60px; position: sticky; top: 0; z-index: 100; }
  .nav-brand { font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; color: ${colors.accentLight}; letter-spacing: -0.5px; }
  .nav-tabs { display: flex; gap: 4px; }
  .nav-tab { padding: 6px 16px; border-radius: 8px; border: none; cursor: pointer; font-size: 13px; font-weight: 500; transition: all 0.2s; background: transparent; color: ${colors.textMuted}; }
  .nav-tab:hover { color: ${colors.text}; background: ${colors.card}; }
  .nav-tab.active { background: ${colors.accentGlow}; color: ${colors.accentLight}; }
  .nav-mode { display: flex; align-items: center; gap: 8px; }
  .mode-pill { display: flex; background: ${colors.card}; border-radius: 10px; border: 1px solid ${colors.border}; overflow: hidden; }
  .mode-btn { padding: 6px 14px; border: none; cursor: pointer; font-size: 12px; font-weight: 600; transition: all 0.2s; background: transparent; color: ${colors.textMuted}; }
  .mode-btn.active { background: ${colors.accent}; color: #fff; }

  /* MAIN */
  .main { flex: 1; padding: 24px; max-width: 1200px; margin: 0 auto; width: 100%; }
  .page-header { margin-bottom: 24px; }
  .page-title { font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; color: ${colors.text}; }
  .page-sub { color: ${colors.textMuted}; font-size: 14px; margin-top: 4px; }

  /* GRID */
  .grid-3 { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
  .grid-2 { display: grid; grid-template-columns: repeat(auto-fill, minmax(440px, 1fr)); gap: 16px; }

  /* CARDS */
  .card { background: ${colors.card}; border: 1px solid ${colors.border}; border-radius: 14px; padding: 20px; transition: all 0.2s; }
  .card:hover { border-color: ${colors.accent}40; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(0,0,0,0.3); }
  .card-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 12px; }
  .logo { width: 48px; height: 48px; border-radius: 12px; background: ${colors.accentGlow}; border: 1px solid ${colors.border}; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
  .company-name { font-weight: 600; font-size: 16px; color: ${colors.text}; }
  .company-meta { font-size: 12px; color: ${colors.textMuted}; margin-top: 2px; }
  .company-desc { font-size: 13px; color: ${colors.textMuted}; line-height: 1.5; margin-bottom: 14px; }

  /* BADGES */
  .badge { display: inline-flex; align-items: center; padding: 3px 9px; border-radius: 6px; font-size: 11px; font-weight: 600; }
  .badge-industry { background: ${colors.accentGlow}; color: ${colors.accentLight}; }
  .badge-type { background: rgba(245,158,11,0.15); color: ${colors.warning}; }
  .badge-applied { background: ${colors.successGlow}; color: ${colors.success}; }
  .badge-count { background: ${colors.accentGlow}; color: ${colors.accentLight}; font-size: 11px; padding: 2px 8px; border-radius: 20px; }

  /* SKILLS */
  .skills { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
  .skill-tag { background: ${colors.surface}; border: 1px solid ${colors.border}; color: ${colors.textMuted}; padding: 3px 9px; border-radius: 6px; font-size: 11px; font-weight: 500; }

  /* BUTTONS */
  .btn { padding: 8px 18px; border-radius: 9px; border: none; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px; }
  .btn-primary { background: ${colors.accent}; color: #fff; }
  .btn-primary:hover { background: ${colors.accentLight}; transform: translateY(-1px); }
  .btn-outline { background: transparent; border: 1px solid ${colors.border}; color: ${colors.textMuted}; }
  .btn-outline:hover { border-color: ${colors.accent}; color: ${colors.accentLight}; }
  .btn-success { background: ${colors.success}; color: #fff; cursor: default; }
  .btn-danger { background: rgba(239,68,68,0.15); color: ${colors.danger}; border: 1px solid rgba(239,68,68,0.3); }
  .btn-danger:hover { background: rgba(239,68,68,0.25); }
  .btn-sm { padding: 5px 12px; font-size: 12px; }
  .btn-full { width: 100%; justify-content: center; }

  /* JOB CARD */
  .job-card { background: ${colors.card}; border: 1px solid ${colors.border}; border-radius: 12px; padding: 16px; }
  .job-title { font-weight: 600; font-size: 14px; color: ${colors.text}; }
  .job-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
  .job-salary { font-size: 12px; color: ${colors.success}; font-weight: 600; }
  .job-actions { display: flex; gap: 8px; margin-top: 12px; align-items: center; }

  /* STAT CARDS */
  .stat-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
  .stat-card { background: ${colors.card}; border: 1px solid ${colors.border}; border-radius: 12px; padding: 16px; text-align: center; }
  .stat-value { font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; color: ${colors.accentLight}; }
  .stat-label { font-size: 12px; color: ${colors.textMuted}; margin-top: 2px; }

  /* MODAL */
  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); }
  .modal { background: ${colors.surface}; border: 1px solid ${colors.border}; border-radius: 18px; padding: 28px; width: 100%; max-width: 560px; max-height: 80vh; overflow-y: auto; }
  .modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .modal-title { font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; }
  .close-btn { background: ${colors.card}; border: 1px solid ${colors.border}; color: ${colors.textMuted}; width: 32px; height: 32px; border-radius: 8px; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; }
  .close-btn:hover { color: ${colors.text}; }

  /* PROFILE */
  .profile-avatar { width: 72px; height: 72px; border-radius: 18px; background: linear-gradient(135deg, ${colors.accent}, ${colors.accentLight}); display: flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700; color: #fff; flex-shrink: 0; }
  .profile-info { display: grid; gap: 10px; }
  .info-row { display: flex; gap: 8px; align-items: flex-start; }
  .info-label { font-size: 12px; color: ${colors.textMuted}; width: 100px; flex-shrink: 0; font-weight: 500; }
  .info-value { font-size: 13px; color: ${colors.text}; }
  .divider { border: none; border-top: 1px solid ${colors.border}; margin: 16px 0; }
  .section-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: ${colors.textDim}; margin-bottom: 10px; }

  /* APPLICANT LIST */
  .applicant-row { display: flex; align-items: center; justify-content: space-between; padding: 12px; background: ${colors.surface}; border: 1px solid ${colors.border}; border-radius: 10px; margin-bottom: 8px; cursor: pointer; transition: all 0.2s; }
  .applicant-row:hover { border-color: ${colors.accent}40; }
  .applicant-avatar { width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, ${colors.accent}, #a78bfa); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #fff; flex-shrink: 0; }

  /* EMPTY STATE */
  .empty { text-align: center; padding: 60px 20px; color: ${colors.textMuted}; }
  .empty-icon { font-size: 40px; margin-bottom: 12px; }
  .empty-text { font-size: 14px; }

  /* SEARCH */
  .search-bar { display: flex; gap: 10px; margin-bottom: 20px; }
  .search-input { flex: 1; background: ${colors.card}; border: 1px solid ${colors.border}; border-radius: 10px; padding: 10px 14px; color: ${colors.text}; font-size: 13px; outline: none; }
  .search-input:focus { border-color: ${colors.accent}; }
  .search-input::placeholder { color: ${colors.textDim}; }
  select.search-input { cursor: pointer; }

  /* NOTIFICATION */
  .toast { position: fixed; bottom: 24px; right: 24px; background: ${colors.success}; color: #fff; padding: 12px 20px; border-radius: 10px; font-size: 13px; font-weight: 600; z-index: 300; animation: slideIn 0.3s ease; box-shadow: 0 8px 24px rgba(34,197,94,0.3); }
  @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  /* TABS */
  .inner-tabs { display: flex; gap: 6px; margin-bottom: 20px; border-bottom: 1px solid ${colors.border}; padding-bottom: 12px; }
  .inner-tab { padding: 6px 14px; border-radius: 8px; border: none; cursor: pointer; font-size: 13px; font-weight: 500; background: transparent; color: ${colors.textMuted}; transition: all 0.2s; }
  .inner-tab.active { background: ${colors.accentGlow}; color: ${colors.accentLight}; }
  .inner-tab:hover:not(.active) { color: ${colors.text}; }
`;

// ─── Components ──────────────────────────────────────────────────────────────

function Toast({ msg }) {
  return <div className="toast">✓ {msg}</div>;
}

function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmployeeProfileCard({ profile }) {
  return (
    <>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 20 }}>
        <div className="profile-avatar">{profile.avatar}</div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: colors.text }}>{profile.name}</div>
          <div style={{ fontSize: 13, color: colors.accentLight, marginTop: 2 }}>{profile.title}</div>
          <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 4 }}>📍 {profile.location} · {profile.experience} exp</div>
        </div>
      </div>
      <hr className="divider" />
      <div className="section-label">About</div>
      <p style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.6, marginBottom: 16 }}>{profile.about}</p>
      <div className="section-label">Contact</div>
      <div className="profile-info" style={{ marginBottom: 16 }}>
        <div className="info-row"><span className="info-label">Email</span><span className="info-value">{profile.email}</span></div>
        <div className="info-row"><span className="info-label">Phone</span><span className="info-value">{profile.phone}</span></div>
        <div className="info-row"><span className="info-label">Education</span><span className="info-value">{profile.education}</span></div>
      </div>
      <div className="section-label">Skills</div>
      <div className="skills">
        {profile.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
      </div>
    </>
  );
}

// ─── EMPLOYEE VIEWS ──────────────────────────────────────────────────────────

function CompaniesView({ companies, jobs, applications, onApply, onWithdraw }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const industries = ["All", ...new Set(companies.map(c => c.industry))];
  const filtered = companies.filter(c =>
    (filter === "All" || c.industry === filter) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const companyJobs = selected ? jobs.filter(j => j.companyId === selected.id) : [];

  return (
    <>
      <div className="page-header">
        <div className="page-title">Explore Companies</div>
        <div className="page-sub">{companies.length} companies actively hiring</div>
      </div>
      <div className="search-bar">
        <input className="search-input" placeholder="Search companies..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="search-input" style={{ maxWidth: 160 }} value={filter} onChange={e => setFilter(e.target.value)}>
          {industries.map(i => <option key={i}>{i}</option>)}
        </select>
      </div>
      <div className="grid-3">
        {filtered.map(c => {
          const cJobs = jobs.filter(j => j.companyId === c.id);
          const applied = applications.some(a => a.companyId === c.id);
          return (
            <div key={c.id} className="card">
              <div className="card-header">
                <div className="logo">{c.logo}</div>
                <div style={{ flex: 1 }}>
                  <div className="company-name">{c.name}</div>
                  <div className="company-meta">📍 {c.location}</div>
                </div>
                {applied && <span className="badge badge-applied">✓ Applied</span>}
              </div>
              <p className="company-desc">{c.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="badge badge-industry">{c.industry}</span>
                <span style={{ fontSize: 12, color: colors.textMuted }}>{cJobs.length} opening{cJobs.length !== 1 ? "s" : ""}</span>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button className="btn btn-outline btn-sm" onClick={() => setSelected(c)}>View Jobs</button>
                {applied
                  ? <button className="btn btn-danger btn-sm" onClick={() => onWithdraw(c.id)}>Withdraw</button>
                  : <button className="btn btn-primary btn-sm" onClick={() => onApply(c.id)}>Apply</button>
                }
              </div>
            </div>
          );
        })}
      </div>

      {selected && (
        <Modal title={`${selected.logo} ${selected.name}`} onClose={() => setSelected(null)}>
          <div style={{ fontSize: 13, color: colors.textMuted, marginBottom: 4 }}>📍 {selected.location} · {selected.industry}</div>
          <p style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.6, marginBottom: 20 }}>{selected.desc}</p>
          <div className="section-label">Open Positions ({companyJobs.length})</div>
          {companyJobs.length === 0
            ? <div className="empty"><div className="empty-text">No openings right now.</div></div>
            : companyJobs.map(j => {
              const applied = applications.some(a => a.jobId === j.id);
              return (
                <div key={j.id} className="job-card" style={{ marginBottom: 10 }}>
                  <div className="job-title">{j.title}</div>
                  <div className="job-meta">
                    <span className="badge badge-type">{j.type}</span>
                    <span className="job-salary">{j.salary}</span>
                  </div>
                  <div className="skills">{j.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}</div>
                  <div className="job-actions">
                    {applied
                      ? <span className="badge badge-applied">✓ Applied</span>
                      : <button className="btn btn-primary btn-sm" onClick={() => onApply(selected.id, j.id)}>Apply Now</button>
                    }
                  </div>
                </div>
              );
            })
          }
        </Modal>
      )}
    </>
  );
}

function MyApplicationsView({ applications, companies, jobs, onWithdraw }) {
  if (applications.length === 0) {
    return (
      <div className="empty">
        <div className="empty-icon">📭</div>
        <div className="empty-text">You haven't applied to any companies yet.<br />Browse companies to get started!</div>
      </div>
    );
  }
  return (
    <>
      <div className="page-header">
        <div className="page-title">My Applications</div>
        <div className="page-sub">Tracking {applications.length} application{applications.length !== 1 ? "s" : ""}</div>
      </div>
      <div className="stat-row">
        <div className="stat-card"><div className="stat-value">{applications.length}</div><div className="stat-label">Applied</div></div>
        <div className="stat-card"><div className="stat-value">{new Set(applications.map(a => a.companyId)).size}</div><div className="stat-label">Companies</div></div>
        <div className="stat-card"><div className="stat-value">{applications.length}</div><div className="stat-label">Active</div></div>
      </div>
      <div className="grid-2">
        {applications.map(app => {
          const company = companies.find(c => c.id === app.companyId);
          const job = jobs.find(j => j.id === app.jobId);
          if (!company) return null;
          return (
            <div key={app.id} className="card">
              <div className="card-header">
                <div className="logo">{company.logo}</div>
                <div style={{ flex: 1 }}>
                  <div className="company-name">{company.name}</div>
                  <div className="company-meta">{job ? job.title : "General Application"} · {company.location}</div>
                </div>
                <span className="badge badge-applied">Active</span>
              </div>
              {job && (
                <div className="skills">{job.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}</div>
              )}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12 }}>
                <span style={{ fontSize: 12, color: colors.textDim }}>Applied {app.date}</span>
                <button className="btn btn-danger btn-sm" onClick={() => onWithdraw(app.id)}>Withdraw</button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function MyProfileView({ profile, applications, companies }) {
  return (
    <>
      <div className="page-header">
        <div className="page-title">My Profile</div>
        <div className="page-sub">This is what employers see when you apply</div>
      </div>
      <div className="card" style={{ maxWidth: 600 }}>
        <EmployeeProfileCard profile={profile} />
        <hr className="divider" />
        <div className="section-label">Applied Companies</div>
        {applications.length === 0
          ? <p style={{ fontSize: 13, color: colors.textDim }}>No applications yet.</p>
          : applications.map(app => {
            const c = companies.find(x => x.id === app.companyId);
            return c ? (
              <div
  key={app.id}
  style={{
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: 8,
    padding: "4px 10px",
    margin: "0 6px 6px 0"
  }}
>
                <span>{c.logo}</span><span style={{ fontSize: 12, color: colors.textMuted }}>{c.name}</span>
              </div>
            ) : null;
          })
        }
      </div>
    </>
  );
}

// ─── EMPLOYER VIEWS ───────────────────────────────────────────────────────────

function ManageJobsView({ company, jobs, applications, onAddJob, onRemoveJob }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", type: "Full-time", salary: "", skills: "" });

  const myJobs = jobs.filter(j => j.companyId === company.id);

  const handleAdd = () => {
    if (!form.title.trim()) return;
    onAddJob({
      companyId: company.id,
      title: form.title,
      type: form.type,
      salary: form.salary || "Competitive",
      skills: form.skills.split(",").map(s => s.trim()).filter(Boolean),
    });
    setForm({ title: "", type: "Full-time", salary: "", skills: "" });
    setShowAdd(false);
  };

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div className="page-title">Manage Job Openings</div>
          <div className="page-sub">{myJobs.length} active posting{myJobs.length !== 1 ? "s" : ""}</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Post Job</button>
      </div>

      {myJobs.length === 0
        ? <div className="empty"><div className="empty-icon">📋</div><div className="empty-text">No job postings yet. Post your first opening!</div></div>
        : <div className="grid-2">
          {myJobs.map(j => {
            const appCount = applications.filter(a => a.jobId === j.id).length;
            return (
              <div key={j.id} className="card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div className="job-title">{j.title}</div>
                    <div className="job-meta" style={{ marginTop: 6 }}>
                      <span className="badge badge-type">{j.type}</span>
                      <span className="job-salary">{j.salary}</span>
                    </div>
                  </div>
                  <span className="badge-count">{appCount} applicant{appCount !== 1 ? "s" : ""}</span>
                </div>
                <div className="skills">{j.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}</div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
                  <button className="btn btn-danger btn-sm" onClick={() => onRemoveJob(j.id)}>Remove</button>
                </div>
              </div>
            );
          })}
        </div>
      }

      {showAdd && (
        <Modal title="Post a Job Opening" onClose={() => setShowAdd(false)}>
          {[
            { label: "Job Title *", key: "title", placeholder: "e.g. Senior Engineer" },
            { label: "Salary Range", key: "salary", placeholder: "e.g. $100k–$130k" },
            { label: "Skills (comma-separated)", key: "skills", placeholder: "e.g. React, Node.js, AWS" },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 6 }}>{f.label}</div>
              <input className="search-input" style={{ width: "100%" }} placeholder={f.placeholder} value={form[f.key]}
                onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
            </div>
          ))}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 6 }}>Employment Type</div>
            <select className="search-input" style={{ width: "100%" }} value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
              {["Full-time", "Part-time", "Contract", "Internship"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <button className="btn btn-primary btn-full" onClick={handleAdd}>Post Job</button>
        </Modal>
      )}
    </>
  );
}

function ApplicantsView({ company, applications, jobs, profile }) {
  const [viewProfile, setViewProfile] = useState(false);
  const [filterJob, setFilterJob] = useState("All");

  const myJobs = jobs.filter(j => j.companyId === company.id);
  const myApps = applications.filter(a => a.companyId === company.id);
  const filtered = filterJob === "All" ? myApps : myApps.filter(a => {
    const j = jobs.find(x => x.id === a.jobId);
    return j && j.title === filterJob;
  });

  return (
    <>
      <div className="page-header">
        <div className="page-title">Applicants</div>
        <div className="page-sub">{myApps.length} total applicant{myApps.length !== 1 ? "s" : ""} across all roles</div>
      </div>

      {myApps.length === 0
        ? <div className="empty"><div className="empty-icon">👥</div><div className="empty-text">No applicants yet. Post job openings to attract candidates.</div></div>
        : <>
          <div className="search-bar">
            <select className="search-input" style={{ maxWidth: 220 }} value={filterJob} onChange={e => setFilterJob(e.target.value)}>
              <option value="All">All Positions</option>
              {myJobs.map(j => <option key={j.id}>{j.title}</option>)}
            </select>
          </div>
          <div style={{ fontSize: 12, color: colors.textDim, marginBottom: 12 }}>Showing {filtered.length} applicant{filtered.length !== 1 ? "s" : ""}</div>
          {filtered.map((app, i) => {
            const job = jobs.find(j => j.id === app.jobId);
            return (
              <div key={app.id} className="applicant-row" onClick={() => setViewProfile(true)}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div className="applicant-avatar">{profile.avatar}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: colors.text }}>{profile.name}</div>
                    <div style={{ fontSize: 12, color: colors.textMuted }}>{profile.title} · Applied {app.date}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {job && <span className="badge badge-industry" style={{ fontSize: 11 }}>{job.title}</span>}
                  <span style={{ fontSize: 12, color: colors.accentLight }}>View Profile →</span>
                </div>
              </div>
            );
          })}
        </>
      }

      {viewProfile && (
        <Modal title="Applicant Profile" onClose={() => setViewProfile(false)}>
          <EmployeeProfileCard profile={profile} />
        </Modal>
      )}
    </>
  );
}

function CompanyInfoView({ company, jobs }) {
  const myJobs = jobs.filter(j => j.companyId === company.id);
  return (
    <div className="card" style={{ maxWidth: 560 }}>
      <div className="card-header">
        <div className="logo" style={{ width: 64, height: 64, fontSize: 28 }}>{company.logo}</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: colors.text }}>{company.name}</div>
          <div style={{ fontSize: 13, color: colors.textMuted, marginTop: 4 }}>{company.industry} · {company.location}</div>
        </div>
      </div>
      <p style={{ fontSize: 14, color: colors.textMuted, lineHeight: 1.6, marginBottom: 20 }}>{company.desc}</p>
      <div className="section-label">Active Openings ({myJobs.length})</div>
      {myJobs.length === 0
        ? <p style={{ fontSize: 13, color: colors.textDim }}>No openings posted.</p>
        : myJobs.map(j => (
          <div
  key={j.id}
  style={{
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "8px 0",
    borderBottom: `1px solid ${colors.border}`
  }}
>
            <span style={{ fontSize: 13, color: colors.text, flex: 1 }}>{j.title}</span>
            <span className="badge badge-type">{j.type}</span>
            <span className="job-salary">{j.salary}</span>
          </div>
        ))
      }
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [mode, setMode] = useState("employee"); // "employee" | "employer"
  const [empTab, setEmpTab] = useState("companies");
  const [erTab, setErTab] = useState("jobs");
  const [selectedCompanyId, setSelectedCompanyId] = useState(1);
  const [companies, setCompanies] = useState(initialCompanies);
  const [jobs, setJobs] = useState(initialJobs);
  const [applications, setApplications] = useState([]);
  const [toast, setToast] = useState(null);
  const [nextJobId, setNextJobId] = useState(100);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleApply = (companyId, jobId = null) => {
    const alreadyApplied = jobId
      ? applications.some(a => a.jobId === jobId)
      : applications.some(a => a.companyId === companyId && !a.jobId);
    if (alreadyApplied) return;
    const newApp = {
      id: Date.now(),
      companyId,
      jobId,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };
    setApplications(prev => [...prev, newApp]);
    const c = companies.find(x => x.id === companyId);
    showToast(`Applied to ${c?.name}!`);
  };

  const handleWithdraw = (idOrCompanyId) => {
    setApplications(prev => prev.filter(a => a.id !== idOrCompanyId && a.companyId !== idOrCompanyId));
    showToast("Application withdrawn");
  };

  const handleAddJob = (job) => {
    setJobs(prev => [...prev, { ...job, id: nextJobId }]);
    setNextJobId(p => p + 1);
    showToast("Job posting added!");
  };

  const handleRemoveJob = (jobId) => {
    setJobs(prev => prev.filter(j => j.id !== jobId));
    setApplications(prev => prev.filter(a => a.jobId !== jobId));
    showToast("Job posting removed");
  };

  const selectedCompany = companies.find(c => c.id === selectedCompanyId);

  return (
    <>
      <style>{css}</style>
  
      <div className="app">
        <nav className="nav">
          <span className="nav-brand">⚡ JobPortal</span>
  
          {/* MODE SWITCH */}
          <div className="nav-mode">
            <div className="mode-pill">
              <button
                className={`mode-btn ${mode === "employee" ? "active" : ""}`}
                onClick={() => setMode("employee")}
              >
                👤 Employee
              </button>
  
              <button
                className={`mode-btn ${mode === "employer" ? "active" : ""}`}
                onClick={() => setMode("employer")}
              >
                🏢 Employer
              </button>
            </div>
          </div>
  
          {/* EMPLOYEE NAV */}
          {mode === "employee" && (
            <div className="nav-tabs">
              {[
                ["companies", "🏢 Companies"],
                ["applications", "📄 My Applications"],
                ["profile", "👤 My Profile"],
              ].map(([k, l]) => (
                <button
                  key={k}
                  className={`nav-tab ${empTab === k ? "active" : ""}`}
                  onClick={() => setEmpTab(k)}
                >
                  {l}
                </button>
              ))}
            </div>
          )}
  
          {/* EMPLOYER NAV */}
          {mode === "employer" && (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <select
                style={{
                  background: colors.card,
                  border: `1px solid ${colors.border}`,
                  color: colors.text,
                  padding: "6px 10px",
                  borderRadius: 8,
                  fontSize: 13,
                  cursor: "pointer",
                }}
                value={selectedCompanyId}
                onChange={(e) => setSelectedCompanyId(Number(e.target.value))}
              >
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.logo} {c.name}
                  </option>
                ))}
              </select>
  
              <div className="nav-tabs">
                {[
                  ["jobs", "Job Openings"],
                  ["applicants", "Applicants"],
                  ["info", "Company Info"],
                ].map(([k, l]) => (
                  <button
                    key={k}
                    className={`nav-tab ${erTab === k ? "active" : ""}`}
                    onClick={() => setErTab(k)}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>
  
        {/* MAIN CONTENT */}
        <main className="main">
          {mode === "employee" && (
            <>
              {empTab === "companies" && (
                <CompaniesView
                  companies={companies}
                  jobs={jobs}
                  applications={applications}
                  onApply={handleApply}
                  onWithdraw={(companyId) =>
                    setApplications((prev) =>
                      prev.filter((a) => a.companyId !== companyId)
                    )
                  }
                />
              )}
  
              {empTab === "applications" && (
                <MyApplicationsView
                  applications={applications}
                  companies={companies}
                  jobs={jobs}
                  onWithdraw={handleWithdraw}
                />
              )}
  
              {empTab === "profile" && (
                <MyProfileView
                  profile={employeeProfile}
                  applications={applications}
                  companies={companies}
                />
              )}
            </>
          )}
  
          {mode === "employer" && selectedCompany && (
            <>
              {erTab === "jobs" && (
                <ManageJobsView
                  company={selectedCompany}
                  jobs={jobs}
                  applications={applications}
                  onAddJob={handleAddJob}
                  onRemoveJob={handleRemoveJob}
                />
              )}
  
              {erTab === "applicants" && (
                <ApplicantsView
                  company={selectedCompany}
                  applications={applications}
                  jobs={jobs}
                  profile={employeeProfile}
                />
              )}
  
              {erTab === "info" && (
                <CompanyInfoView company={selectedCompany} jobs={jobs} />
              )}
            </>
          )}
        </main>
  
        {toast && <Toast msg={toast} />}
      </div>
    </>
  );
}