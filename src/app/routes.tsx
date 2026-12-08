import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleUserRound,
  Clock3,
  Download,
  FileBarChart,
  Filter,
  GraduationCap,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Play,
  Plus,
  ScanFace,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import {
  FormEvent,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  createBrowserRouter,
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router";
import { StoreProvider, Student, useStore } from "./store";

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label="VeriFace home">
      <svg className="brand-mark" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="11" fill="#2563EB" />
        <path
          d="M11 14v-1.5a2.5 2.5 0 0 1 2.5-2.5H15M21 10h1.5a2.5 2.5 0 0 1 2.5 2.5V14M25 22v1.5a2.5 2.5 0 0 1-2.5 2.5H21M15 26h-1.5a2.5 2.5 0 0 1-2.5-2.5V22"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14.5 19.5c1.7 2.1 5.3 2.1 7 0M15 16.5h.01M21 16.5h.01"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className={light ? "text-white" : ""}>VeriFace</span>
    </Link>
  );
}

function Landing() {
  const navigate = useNavigate();
  return (
    <div className="landing">
      <header className="landing-nav">
        <Brand />
        <div className="landing-links">
          <a href="#platform">Platform</a>
          <a href="#security">Security</a>
          <a href="#workflow">How it works</a>
        </div>
        <button className="button button-dark" onClick={() => navigate("/app")}>
          Sign in <ArrowRight size={16} />
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Attendance, verified in real time
            </div>
            <h1>More time teaching.<br />Less time taking attendance.</h1>
            <p>
              A secure face-recognition attendance platform designed for modern
              institutions. Accurate records, clear insights, and effortless workflows.
            </p>
            <div className="hero-actions">
              <button className="button button-primary button-lg" onClick={() => navigate("/app")}>
                Get started <ArrowRight size={18} />
              </button>
              <a className="text-link" href="#platform">Explore the platform</a>
            </div>
            <div className="trust-row">
              <span><CheckCircle2 size={16} /> Privacy-first</span>
              <span><CheckCircle2 size={16} /> Role-based access</span>
              <span><CheckCircle2 size={16} /> Live verification</span>
            </div>
          </div>
          <div className="hero-product" aria-label="Product interface preview">
            <div className="preview-top">
              <Brand />
              <div className="preview-user" />
            </div>
            <div className="preview-body">
              <div className="preview-side">
                {[52, 38, 44, 34, 42].map((width, index) => (
                  <div className={index === 0 ? "preview-nav active" : "preview-nav"} key={index}>
                    <i /> <span style={{ width }} />
                  </div>
                ))}
              </div>
              <div className="preview-main">
                <div className="preview-heading">
                  <div><span /><small /></div>
                  <button />
                </div>
                <div className="preview-stats">
                  {[0, 1, 2].map((item) => <div key={item}><i /><span /><small /></div>)}
                </div>
                <div className="preview-chart">
                  <div className="chart-title"><span /><small /></div>
                  <svg viewBox="0 0 440 160" preserveAspectRatio="none">
                    <path d="M0 130 C55 120,70 82,120 96 S190 126,225 75 S290 28,330 58 S398 44,440 18" fill="none" stroke="#2563eb" strokeWidth="3" />
                    <path d="M0 130 C55 120,70 82,120 96 S190 126,225 75 S290 28,330 58 S398 44,440 18 L440 160 L0 160Z" fill="url(#fade)" />
                    <defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2563eb" stopOpacity=".16"/><stop offset="1" stopColor="#2563eb" stopOpacity="0"/></linearGradient></defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="proof-strip">
          <div><strong>One source of truth</strong><span>Live, reliable attendance records</span></div>
          <div><strong>Built for education</strong><span>Purposeful workflows for every role</span></div>
          <div><strong>Secure by design</strong><span>Permissions at every level</span></div>
        </section>

        <section className="feature-section" id="platform">
          <div className="section-heading">
            <span className="kicker">A better operating system</span>
            <h2>Everything attendance should be.</h2>
            <p>One calm, connected workspace for teachers, students, and administrators.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card feature-large">
              <div className="feature-icon"><ScanFace size={22} /></div>
              <h3>Fast, confident recognition</h3>
              <p>Verify attendance in seconds with a clear, guided live camera experience.</p>
              <div className="scan-visual">
                <div className="scan-face"><CircleUserRound size={70} strokeWidth={1.1} /></div>
                <span className="corner tl" /><span className="corner tr" />
                <span className="corner bl" /><span className="corner br" />
                <div className="scan-success"><Check size={14} /> Identity verified</div>
              </div>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><BarChart3 size={22} /></div>
              <h3>Insights without the noise</h3>
              <p>Understand trends and identify exceptions with focused reporting.</p>
              <div className="bars">
                {[48, 70, 56, 84, 76, 92, 80].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
              </div>
            </article>
            <article className="feature-card" id="security">
              <div className="feature-icon"><ShieldCheck size={22} /></div>
              <h3>Clear roles. Safer data.</h3>
              <p>Purpose-built teacher and student access keeps controls in the right hands.</p>
              <div className="role-list">
                <div><span className="mini-avatar">T</span><p><strong>Teacher</strong><small>Manage & report</small></p><Check size={16}/></div>
                <div><span className="mini-avatar blue">S</span><p><strong>Student</strong><small>View & attend</small></p><Check size={16}/></div>
              </div>
            </article>
          </div>
        </section>
      </main>
      <footer className="landing-footer">
        <Brand light />
        <p>Face attendance, thoughtfully modernized.</p>
        <span>© 2026 VeriFace</span>
      </footer>
    </div>
  );
}

const teacherNav = [
  { to: "/app", label: "Overview", icon: LayoutDashboard },
  { to: "/app/live", label: "Live attendance", icon: ScanFace },
  { to: "/app/students", label: "Students", icon: Users },
  { to: "/app/approvals", label: "Approvals", icon: UserCheck, badge: true },
  { to: "/app/history", label: "Attendance", icon: CalendarDays },
  { to: "/app/reports", label: "Reports", icon: FileBarChart },
];

function AppRoot() {
  return (
    <StoreProvider>
      <ProductShell />
    </StoreProvider>
  );
}

function ProductShell() {
  const { role, setRole, students } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const location = useLocation();
  const pending = students.filter((student) => student.status === "pending").length;

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const studentNav = [
    { to: "/app", label: "My attendance", icon: LayoutDashboard },
    { to: "/app/live", label: "Take attendance", icon: ScanFace },
    { to: "/app/history", label: "History", icon: CalendarDays },
  ];
  const navItems = role === "teacher" ? teacherNav : studentNav;

  return (
    <div className="app-shell">
      <aside className={mobileOpen ? "sidebar open" : "sidebar"}>
        <div className="sidebar-head">
          <Brand light />
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)}><X size={19}/></button>
        </div>
        <nav className="sidebar-nav">
          <span className="nav-label">Workspace</span>
          {navItems.map(({ to, label, icon: Icon, badge }) => (
            <NavLink end={to === "/app"} to={to} key={to}>
              <Icon size={18} />
              <span>{label}</span>
              {badge && pending > 0 && <b>{pending}</b>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <NavLink to="/app/settings"><Settings size={18}/><span>Settings</span></NavLink>
          <div className="session-chip"><span className="status-dot"/><div><strong>System ready</strong><small>Camera services online</small></div></div>
        </div>
      </aside>
      {mobileOpen && <button className="sidebar-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />}

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button menu-button" onClick={() => setMobileOpen(true)}><Menu size={20}/></button>
            <div>
              <span className="mobile-brand">VeriFace</span>
              <span className="breadcrumb">Institution workspace</span>
            </div>
          </div>
          <div className="topbar-actions">
            <div className="role-switcher">
              <button onClick={() => setRole("teacher")} className={role === "teacher" ? "active" : ""}>Teacher</button>
              <button onClick={() => setRole("student")} className={role === "student" ? "active" : ""}>Student</button>
            </div>
            <div className="popover-wrap">
              <button className="icon-button notification-button" onClick={() => setNotificationsOpen(!notificationsOpen)}>
                <Bell size={19}/>{pending > 0 && <i />}
              </button>
              {notificationsOpen && (
                <div className="popover notification-popover">
                  <div className="popover-title"><strong>Notifications</strong><span>{pending} new</span></div>
                  {pending ? <p><UserPlus size={18}/><span><strong>Registration requests</strong><small>{pending} student{pending > 1 ? "s are" : " is"} waiting for approval.</small></span></p> : <EmptyMini text="You're all caught up" />}
                </div>
              )}
            </div>
            <div className="popover-wrap">
              <button className="profile-button" onClick={() => setProfileOpen(!profileOpen)}>
                <span className="avatar">{role === "teacher" ? "TC" : "ST"}</span>
                <span className="profile-name"><strong>{role === "teacher" ? "Teacher account" : "Student account"}</strong><small>{role === "teacher" ? "Faculty" : "Student"}</small></span>
                <ChevronDown size={15}/>
              </button>
              {profileOpen && (
                <div className="popover profile-popover">
                  <Link to="/app/settings" onClick={() => setProfileOpen(false)}><CircleUserRound size={17}/> Profile & settings</Link>
                  <button onClick={() => setRole(role === "teacher" ? "student" : "teacher")}><GraduationCap size={17}/> Preview {role === "teacher" ? "student" : "teacher"} view</button>
                  <Link to="/"><ArrowRight size={17}/> Return to website</Link>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="page"><Outlet /></main>
      </div>
    </div>
  );
}

function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description: string; actions?: ReactNode }) {
  return (
    <div className="page-header">
      <div>{eyebrow && <span className="page-eyebrow">{eyebrow}</span>}<h1>{title}</h1><p>{description}</p></div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}

function MetricCard({ icon, label, value, detail, tone = "" }: { icon: ReactNode; label: string; value: string | number; detail: string; tone?: string }) {
  return (
    <article className="metric-card">
      <div className={`metric-icon ${tone}`}>{icon}</div>
      <div className="metric-label">{label}</div>
      <strong className="metric-value">{value}</strong>
      <span className="metric-detail">{detail}</span>
    </article>
  );
}

function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div><h3>{title}</h3><p>{text}</p>{action}
    </div>
  );
}

function EmptyMini({ text }: { text: string }) {
  return <div className="empty-mini"><CheckCircle2 size={19}/><span>{text}</span></div>;
}

function Dashboard() {
  const { role, students, attendance, sessionActive, setSessionActive } = useStore();
  const approved = students.filter((student) => student.status === "approved");
  const pending = students.filter((student) => student.status === "pending");
  const today = new Date().toISOString().slice(0, 10);
  const todayRecords = attendance.filter((record) => record.date === today);
  const percentage = approved.length ? Math.round((todayRecords.length / approved.length) * 100) : 0;

  if (role === "student") return <StudentDashboard />;

  return (
    <>
      <PageHeader
        eyebrow="Teacher workspace"
        title="Good morning"
        description="Here’s the latest from your attendance workspace."
        actions={
          <>
            <Link className="button button-secondary" to="/app/reports"><Download size={17}/> Export report</Link>
            <button className={`button ${sessionActive ? "button-danger-soft" : "button-primary"}`} onClick={() => setSessionActive(!sessionActive)}>
              {sessionActive ? <Square size={15}/> : <Play size={16}/>}
              {sessionActive ? "End live session" : "Start attendance"}
            </button>
          </>
        }
      />
      {sessionActive && <div className="live-banner"><span className="live-pulse"/><div><strong>Attendance session is live</strong><p>Approved students can now verify their attendance.</p></div><Link to="/app/live">Open live view <ArrowRight size={15}/></Link></div>}
      <div className="metrics-grid">
        <MetricCard icon={<Users size={20}/>} label="Approved students" value={approved.length} detail="Registered in the system" />
        <MetricCard icon={<UserCheck size={20}/>} label="Present today" value={todayRecords.length} detail={`${percentage}% attendance rate`} tone="green" />
        <MetricCard icon={<Clock3 size={20}/>} label="Pending approvals" value={pending.length} detail="Requires your review" tone="amber" />
        <MetricCard icon={<Activity size={20}/>} label="Live session" value={sessionActive ? "Active" : "Inactive"} detail={sessionActive ? "Accepting check-ins" : "No active session"} tone="violet" />
      </div>
      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-head"><div><h2>Attendance overview</h2><p>Recorded attendance for the current period</p></div><select aria-label="Chart period"><option>Last 7 days</option><option>Last 30 days</option></select></div>
          {attendance.length ? <AttendanceChart records={attendance} /> : <EmptyState icon={<BarChart3 size={24}/>} title="No attendance data yet" text="Start a live session to begin building your attendance overview." action={<Link to="/app/live" className="button button-secondary button-sm">Open live attendance</Link>} />}
        </section>
        <section className="panel">
          <div className="panel-head"><div><h2>Pending approvals</h2><p>Latest registration requests</p></div>{pending.length > 0 && <Link to="/app/approvals">View all</Link>}</div>
          {pending.length ? <div className="compact-list">{pending.slice(0, 4).map((student) => <StudentListItem key={student.id} student={student}/>)}</div> : <EmptyState icon={<UserCheck size={24}/>} title="No pending requests" text="New student registrations will appear here." />}
        </section>
      </div>
      <section className="panel recent-panel">
        <div className="panel-head"><div><h2>Recent activity</h2><p>Latest verified attendance records</p></div><Link to="/app/history">View history <ArrowRight size={15}/></Link></div>
        {attendance.length ? <AttendanceTable records={attendance.slice(-5).reverse()} /> : <EmptyState icon={<CalendarDays size={24}/>} title="No recent activity" text="Verified check-ins will show here in real time." />}
      </section>
    </>
  );
}

function StudentDashboard() {
  const { students, attendance, sessionActive } = useStore();
  const student = students.find((item) => item.status === "approved");
  const records = student ? attendance.filter((record) => record.studentId === student.id) : [];
  return (
    <>
      <PageHeader eyebrow="Student portal" title="My attendance" description="A clear view of your attendance and session availability." actions={<Link to="/app/live" className={`button ${sessionActive ? "button-primary" : "button-disabled"}`} aria-disabled={!sessionActive}><ScanFace size={17}/> Take attendance</Link>} />
      {!student && <div className="notice"><Sparkles size={19}/><div><strong>No student profile connected</strong><p>Register a student profile, then approve it from the teacher view to preview personal records.</p></div><Link to="/app/register">Register profile</Link></div>}
      <div className="metrics-grid student-metrics">
        <MetricCard icon={<TrendingUp size={20}/>} label="Overall attendance" value={records.length ? "100%" : "—"} detail="Across recorded sessions" />
        <MetricCard icon={<CheckCircle2 size={20}/>} label="Classes attended" value={records.length} detail="Verified check-ins" tone="green" />
        <MetricCard icon={<CalendarDays size={20}/>} label="This month" value={records.length} detail="Sessions attended" tone="violet" />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head"><div><h2>Attendance trend</h2><p>Your recent verified check-ins</p></div></div>
          {records.length ? <AttendanceChart records={records}/> : <EmptyState icon={<BarChart3 size={24}/>} title="No attendance recorded" text="Your attendance trend will appear after your first verified session."/>}
        </section>
        <section className="panel session-card">
          <div className={sessionActive ? "session-orb active" : "session-orb"}><ScanFace size={28}/></div>
          <span className={sessionActive ? "pill pill-green" : "pill"}>{sessionActive ? "Session active" : "No active session"}</span>
          <h2>{sessionActive ? "You can check in now" : "Attendance is closed"}</h2>
          <p>{sessionActive ? "The teacher has opened attendance. Complete face verification to check in." : "Your teacher will enable attendance when the session begins."}</p>
          <Link to="/app/live" className={`button button-full ${sessionActive ? "button-primary" : "button-disabled"}`} aria-disabled={!sessionActive}>Take attendance <ArrowRight size={16}/></Link>
        </section>
      </div>
    </>
  );
}

function AttendanceChart({ records }: { records: { date: string }[] }) {
  const points = useMemo(() => {
    const counts = new Map<string, number>();
    records.forEach((record) => counts.set(record.date, (counts.get(record.date) || 0) + 1));
    return Array.from(counts.entries()).slice(-7);
  }, [records]);
  const max = Math.max(...points.map(([, count]) => count), 1);
  return (
    <div className="data-chart">
      <div className="chart-grid">{[0, 1, 2, 3].map((line) => <i key={line}/>)}</div>
      <div className="chart-bars">{points.map(([date, count]) => <div key={date}><span style={{ height: `${Math.max((count / max) * 100, 10)}%` }} title={`${count} records`}/><small>{new Date(`${date}T00:00`).toLocaleDateString([], { weekday: "short" })}</small></div>)}</div>
    </div>
  );
}

function StudentListItem({ student }: { student: Student }) {
  return <div className="student-list-item"><span className="avatar avatar-soft">{initials(student.name)}</span><div><strong>{student.name}</strong><small>{student.usn} · {student.department}</small></div><span className={`pill ${student.status === "approved" ? "pill-green" : "pill-amber"}`}>{student.status}</span></div>;
}

function initials(name: string) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function Approvals() {
  const { students, approveStudent, deleteStudent } = useStore();
  const pending = students.filter((student) => student.status === "pending");
  const [selected, setSelected] = useState<Student | null>(null);
  return (
    <>
      <PageHeader eyebrow="Student access" title="Registration approvals" description="Review face registrations before granting access to attendance." />
      <section className="panel">
        <div className="table-toolbar"><div><h2>Pending requests</h2><span>{pending.length} awaiting review</span></div></div>
        {pending.length ? (
          <div className="approval-grid">{pending.map((student) => (
            <article className="approval-card" key={student.id}>
              <div className="approval-face">{student.faceImage ? <img src={student.faceImage} alt="Registration capture"/> : <CircleUserRound size={54} strokeWidth={1}/>}<span><Camera size={13}/> Face submitted</span></div>
              <div className="approval-info"><div><span className="avatar avatar-soft">{initials(student.name)}</span><div><h3>{student.name}</h3><p>{student.email}</p></div></div><dl><dt>USN</dt><dd>{student.usn}</dd><dt>Department</dt><dd>{student.department}</dd><dt>Semester</dt><dd>{student.semester}</dd></dl></div>
              <div className="approval-actions"><button className="button button-secondary button-sm" onClick={() => setSelected(student)}>Review</button><button className="button button-primary button-sm" onClick={() => approveStudent(student.id)}><Check size={15}/> Approve</button></div>
            </article>
          ))}</div>
        ) : <EmptyState icon={<UserCheck size={25}/>} title="All requests reviewed" text="New registration requests will appear here for verification." action={<Link to="/app/register" className="button button-secondary button-sm">Open registration</Link>} />}
      </section>
      {selected && <Modal title="Review registration" onClose={() => setSelected(null)}><div className="review-modal"><div className="review-face">{selected.faceImage ? <img src={selected.faceImage} alt="Face capture"/> : <CircleUserRound size={72}/>}</div><h3>{selected.name}</h3><p>{selected.usn} · {selected.department}</p><div className="modal-actions"><button className="button button-danger-soft" onClick={() => { deleteStudent(selected.id); setSelected(null); }}><Trash2 size={16}/> Reject</button><button className="button button-primary" onClick={() => { approveStudent(selected.id); setSelected(null); }}><Check size={16}/> Approve student</button></div></div></Modal>}
    </>
  );
}

function Register() {
  const { registerStudent } = useStore();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [capture, setCapture] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => () => streamRef.current?.getTracks().forEach((track) => track.stop()), []);
  async function startCamera() {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch {
      setError("Camera access was unavailable. Check browser permissions and try again.");
    }
  }
  function captureFace() {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext("2d")?.drawImage(videoRef.current, 0, 0);
    setCapture(canvas.toDataURL("image/jpeg", 0.8));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmitting(true);
    registerStudent({
      name: String(data.get("name")),
      usn: String(data.get("usn")),
      email: String(data.get("email")),
      department: String(data.get("department")),
      semester: String(data.get("semester")),
      faceImage: capture || undefined,
    });
    window.setTimeout(() => navigate("/app/approvals"), 450);
  }
  return (
    <>
      <PageHeader eyebrow="New student" title="Student registration" description="Create a profile and capture a clear face reference for verification." />
      <form className="registration-layout" onSubmit={submit}>
        <section className="panel form-panel">
          <div className="panel-head"><div><span className="step-number">1</span><h2>Student information</h2><p>Enter official institution details.</p></div></div>
          <div className="form-grid">
            <label className="field field-wide"><span>Full name</span><input name="name" placeholder="Enter student's full name" required /></label>
            <label className="field"><span>USN / Student ID</span><input name="usn" placeholder="e.g. 1XX23CS001" required /></label>
            <label className="field"><span>Email address</span><input name="email" type="email" placeholder="student@institution.edu" required /></label>
            <label className="field"><span>Department</span><select name="department" required defaultValue=""><option value="" disabled>Select department</option><option>Computer Science</option><option>Information Science</option><option>Electronics</option><option>Mechanical Engineering</option><option>Civil Engineering</option></select></label>
            <label className="field"><span>Semester</span><select name="semester" required defaultValue=""><option value="" disabled>Select semester</option>{[1,2,3,4,5,6,7,8].map((n) => <option key={n}>Semester {n}</option>)}</select></label>
          </div>
        </section>
        <section className="panel capture-panel">
          <div className="panel-head"><div><span className="step-number">2</span><h2>Face capture</h2><p>Use even lighting and look directly at the camera.</p></div></div>
          <div className="camera-frame">
            {capture ? <img src={capture} alt="Captured face"/> : <video ref={videoRef} autoPlay playsInline muted />}
            {!cameraOn && !capture && <div className="camera-placeholder"><div><Camera size={30}/></div><strong>Camera is off</strong><p>Enable your camera to capture a face reference.</p></div>}
            {cameraOn && !capture && <><span className="face-guide"/><span className="scan-line"/></>}
          </div>
          <canvas ref={canvasRef} hidden />
          {error && <div className="field-error">{error}</div>}
          {!cameraOn && !capture && <button type="button" className="button button-secondary button-full" onClick={startCamera}><Camera size={17}/> Enable camera</button>}
          {cameraOn && !capture && <button type="button" className="button button-primary button-full" onClick={captureFace}><ScanFace size={17}/> Capture face</button>}
          {capture && <button type="button" className="button button-secondary button-full" onClick={() => setCapture("")}>Retake photo</button>}
          <div className="capture-tip"><ShieldCheck size={17}/><p><strong>Secure reference</strong><span>The capture is attached only to this registration request.</span></p></div>
        </section>
        <div className="form-footer"><Link to="/app/students" className="button button-secondary">Cancel</Link><button className="button button-primary" disabled={submitting}>{submitting ? "Submitting…" : "Submit for approval"} <ArrowRight size={16}/></button></div>
      </form>
    </>
  );
}

function LiveAttendance() {
  const { role, students, sessionActive, setSessionActive, markAttendance } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [status, setStatus] = useState<"idle" | "scanning" | "verified" | "error">("idle");
  const approved = students.filter((student) => student.status === "approved");
  const canAttend = sessionActive && approved.length > 0;

  useEffect(() => () => streamRef.current?.getTracks().forEach((track) => track.stop()), []);
  async function openCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
      setStatus("scanning");
    } catch { setStatus("error"); }
  }
  function verify() {
    if (!canAttend) return;
    markAttendance(approved[0].id);
    setStatus("verified");
  }
  return (
    <>
      <PageHeader eyebrow="Face recognition" title="Live attendance" description={role === "teacher" ? "Monitor the active session and verified check-ins in real time." : "Position your face in the frame to verify your attendance."} actions={role === "teacher" && <button className={`button ${sessionActive ? "button-danger-soft" : "button-primary"}`} onClick={() => setSessionActive(!sessionActive)}>{sessionActive ? <Square size={15}/> : <Play size={16}/>} {sessionActive ? "End session" : "Start session"}</button>} />
      <div className="live-layout">
        <section className="camera-stage">
          <video ref={videoRef} autoPlay playsInline muted />
          {!cameraOn && <div className="live-placeholder"><div className="camera-orb"><ScanFace size={38}/></div><h2>Ready for face verification</h2><p>{sessionActive ? "Enable your camera to begin secure recognition." : "A teacher must start the attendance session first."}</p><button className={`button ${sessionActive ? "button-primary" : "button-disabled"}`} disabled={!sessionActive} onClick={openCamera}><Camera size={17}/> Enable camera</button></div>}
          {cameraOn && <><div className={`detection-frame ${status}`}><span/><span/><span/><span/></div><div className="camera-status"><i className={status}/>{status === "verified" ? "Attendance verified" : status === "error" ? "Camera unavailable" : "Looking for a face…"}</div></>}
          <div className="camera-badge"><ShieldCheck size={14}/> Secure live camera</div>
        </section>
        <aside className="live-sidebar">
          <div className="session-status-card">
            <div className={sessionActive ? "session-orb active" : "session-orb"}>{sessionActive ? <Activity size={24}/> : <Clock3 size={24}/>}</div>
            <span className={sessionActive ? "pill pill-green" : "pill"}>{sessionActive ? "Session active" : "Session inactive"}</span>
            <h3>{sessionActive ? "Accepting attendance" : "Waiting for teacher"}</h3>
            <p>{sessionActive ? "The session is open for verified students." : "Attendance cannot be submitted until a teacher starts the session."}</p>
          </div>
          {cameraOn && status !== "verified" && <button className={`button button-full ${canAttend ? "button-primary" : "button-disabled"}`} onClick={verify} disabled={!canAttend}>Confirm recognition <ArrowRight size={16}/></button>}
          {status === "verified" && <div className="success-card"><CheckCircle2 size={28}/><div><strong>Attendance recorded</strong><p>Your check-in has been added successfully.</p></div></div>}
          {status === "error" && <div className="error-card"><X size={20}/><div><strong>Camera unavailable</strong><p>Check your browser permissions, then try again.</p></div></div>}
          <div className="steps-card"><h3>For the best result</h3><ol><li><span>1</span>Face the camera directly</li><li><span>2</span>Use a well-lit environment</li><li><span>3</span>Remove face coverings</li></ol></div>
        </aside>
      </div>
    </>
  );
}

function StudentsPage() {
  const { students, deleteStudent } = useStore();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("recent");
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);
  const filtered = useMemo(() => students.filter((student) => {
    const matches = `${student.name} ${student.usn} ${student.email}`.toLowerCase().includes(search.toLowerCase());
    return matches && (status === "all" || student.status === status);
  }).sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : b.id - a.id), [search, sort, status, students]);
  return (
    <>
      <PageHeader eyebrow="Directory" title="Student management" description="Search, review, and manage student access from one place." actions={<Link className="button button-primary" to="/app/register"><Plus size={17}/> Register student</Link>} />
      <section className="panel table-panel">
        <div className="table-toolbar">
          <div className="search-box"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, USN or email…"/></div>
          <div className="filters"><label><Filter size={16}/><select value={status} onChange={(e) => setStatus(e.target.value)}><option value="all">All statuses</option><option value="approved">Approved</option><option value="pending">Pending</option></select></label><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="recent">Newest first</option><option value="name">Name A–Z</option></select></div>
        </div>
        {filtered.length ? <div className="data-table-wrap"><table className="data-table"><thead><tr><th>Student</th><th>USN</th><th>Department</th><th>Status</th><th>Registered</th><th aria-label="Actions"/></tr></thead><tbody>{filtered.map((student) => <tr key={student.id}><td><div className="table-person"><span className="avatar avatar-soft">{initials(student.name)}</span><div><strong>{student.name}</strong><small>{student.email}</small></div></div></td><td><span className="mono">{student.usn}</span></td><td>{student.department}<small className="cell-sub">{student.semester}</small></td><td><span className={`pill ${student.status === "approved" ? "pill-green" : "pill-amber"}`}>{student.status}</span></td><td>{new Date(student.createdAt).toLocaleDateString()}</td><td><button className="icon-button table-action" onClick={() => setDeleteTarget(student)}><Trash2 size={17}/></button></td></tr>)}</tbody></table></div> : <EmptyState icon={<Users size={25}/>} title={students.length ? "No matching students" : "Your student directory is empty"} text={students.length ? "Try changing your search or filter." : "Register your first student to begin building the directory."} action={!students.length && <Link to="/app/register" className="button button-primary button-sm"><Plus size={15}/> Register student</Link>}/>}
        {filtered.length > 0 && <div className="table-footer"><span>Showing {filtered.length} of {students.length} students</span><div><button disabled>Previous</button><button className="active">1</button><button disabled>Next</button></div></div>}
      </section>
      {deleteTarget && <Modal title="Remove student?" onClose={() => setDeleteTarget(null)}><div className="confirm-modal"><div className="danger-icon"><Trash2 size={23}/></div><p>This will permanently remove <strong>{deleteTarget.name}</strong> and all associated attendance records.</p><div className="modal-actions"><button className="button button-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button><button className="button button-danger" onClick={() => { deleteStudent(deleteTarget.id); setDeleteTarget(null); }}>Remove student</button></div></div></Modal>}
    </>
  );
}

function History() {
  const { attendance, students } = useStore();
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const records = attendance.filter((record) => {
    const student = students.find((item) => item.id === record.studentId);
    return (!date || record.date === date) && (!query || `${student?.name} ${student?.usn}`.toLowerCase().includes(query.toLowerCase()));
  }).sort((a, b) => b.id - a.id);
  return (
    <>
      <PageHeader eyebrow="Records" title="Attendance history" description="Review every verified check-in across attendance sessions." actions={<button className="button button-secondary" onClick={() => exportCsv(records, students)} disabled={!records.length}><Download size={17}/> Export CSV</button>} />
      <div className="history-summary">
        <div className="date-card"><CalendarDays size={20}/><div><small>Today</small><strong>{new Date().toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" })}</strong></div></div>
        <div><small>Total records</small><strong>{attendance.length}</strong></div><div><small>Present</small><strong>{attendance.filter((item) => item.status === "Present").length}</strong></div><div><small>Late</small><strong>{attendance.filter((item) => item.status === "Late").length}</strong></div>
      </div>
      <section className="panel table-panel">
        <div className="table-toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search student or USN…"/></div><label className="date-filter"><CalendarDays size={16}/><input type="date" value={date} onChange={(e) => setDate(e.target.value)}/>{date && <button onClick={() => setDate("")} aria-label="Clear date"><X size={14}/></button>}</label></div>
        {records.length ? <AttendanceTable records={records}/> : <EmptyState icon={<CalendarDays size={25}/>} title={attendance.length ? "No records match these filters" : "No attendance history yet"} text={attendance.length ? "Clear or change your filters to see more records." : "Records are added automatically after successful face verification."}/>}
      </section>
    </>
  );
}

function AttendanceTable({ records }: { records: { id: number; studentId: number; date: string; time: string; status: string }[] }) {
  const { students } = useStore();
  return <div className="data-table-wrap"><table className="data-table"><thead><tr><th>Student</th><th>USN</th><th>Date</th><th>Check-in</th><th>Status</th></tr></thead><tbody>{records.map((record) => { const student = students.find((item) => item.id === record.studentId); return <tr key={record.id}><td><div className="table-person"><span className="avatar avatar-soft">{initials(student?.name || "?")}</span><strong>{student?.name || "Removed student"}</strong></div></td><td><span className="mono">{student?.usn || "—"}</span></td><td>{new Date(`${record.date}T00:00`).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" })}</td><td>{record.time}</td><td><span className="pill pill-green"><Check size={13}/>{record.status}</span></td></tr>})}</tbody></table></div>;
}

function Reports() {
  const { students, attendance } = useStore();
  const approved = students.filter((student) => student.status === "approved");
  const attendanceRate = approved.length ? Math.min(100, Math.round((attendance.length / approved.length) * 100)) : 0;
  return (
    <>
      <PageHeader eyebrow="Insights" title="Reports & analytics" description="Understand attendance performance from verified records." actions={<button className="button button-secondary" onClick={() => exportCsv(attendance, students)} disabled={!attendance.length}><Download size={17}/> Export report</button>} />
      <div className="report-highlight">
        <div><span className="page-eyebrow">Overall performance</span><h2>{attendance.length ? "Attendance is being recorded" : "Your reporting workspace is ready"}</h2><p>{attendance.length ? "Metrics below update as new face-verified records arrive." : "Start an attendance session to populate trend and performance reports."}</p></div>
        <div className="score-ring" style={{ "--score": `${attendanceRate * 3.6}deg` } as React.CSSProperties}><div><strong>{attendanceRate}%</strong><span>Attendance</span></div></div>
      </div>
      <div className="metrics-grid">
        <MetricCard icon={<Users size={20}/>} label="Students tracked" value={approved.length} detail="Approved profiles"/>
        <MetricCard icon={<CheckCircle2 size={20}/>} label="Verified records" value={attendance.length} detail="Across all sessions" tone="green"/>
        <MetricCard icon={<TrendingUp size={20}/>} label="Attendance rate" value={`${attendanceRate}%`} detail="Based on available records" tone="violet"/>
        <MetricCard icon={<CalendarDays size={20}/>} label="Active days" value={new Set(attendance.map((item) => item.date)).size} detail="Days with attendance" tone="amber"/>
      </div>
      <div className="reports-grid">
        <section className="panel"><div className="panel-head"><div><h2>Attendance trend</h2><p>Verified records by day</p></div></div>{attendance.length ? <AttendanceChart records={attendance}/> : <EmptyState icon={<BarChart3 size={24}/>} title="No trend data" text="Trend lines will populate from actual attendance records."/>}</section>
        <section className="panel"><div className="panel-head"><div><h2>Student performance</h2><p>Attendance by approved student</p></div></div>{approved.length ? <div className="performance-list">{approved.slice(0, 6).map((student) => { const count = attendance.filter((item) => item.studentId === student.id).length; return <div key={student.id}><span className="avatar avatar-soft">{initials(student.name)}</span><div><strong>{student.name}</strong><span><i style={{ width: count ? "100%" : "0%" }}/></span></div><b>{count}</b></div>})}</div> : <EmptyState icon={<Users size={24}/>} title="No student data" text="Approve student registrations to view individual performance."/ >}</section>
      </div>
    </>
  );
}

function SettingsPage() {
  const { role } = useStore();
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState("profile");
  function save(event: FormEvent) {
    event.preventDefault(); setSaved(true); window.setTimeout(() => setSaved(false), 2500);
  }
  return (
    <>
      <PageHeader eyebrow="Account" title="Profile & settings" description="Manage your personal details, notifications, and security preferences." />
      {saved && <div className="toast"><CheckCircle2 size={18}/> Changes saved successfully</div>}
      <div className="settings-layout">
        <nav className="settings-nav"><button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}><CircleUserRound size={17}/> Profile</button><button className={tab === "notifications" ? "active" : ""} onClick={() => setTab("notifications")}><Bell size={17}/> Notifications</button><button className={tab === "security" ? "active" : ""} onClick={() => setTab("security")}><ShieldCheck size={17}/> Security</button></nav>
        <form className="panel settings-panel" onSubmit={save}>
          {tab === "profile" && <><div className="settings-section-head"><h2>Profile information</h2><p>Update the details shown across your workspace.</p></div><div className="profile-photo-row"><span className="avatar avatar-large">{role === "teacher" ? "TC" : "ST"}</span><div><button type="button" className="button button-secondary button-sm">Change photo</button><p>JPG or PNG. Maximum 2 MB.</p></div></div><div className="form-grid"><label className="field"><span>First name</span><input defaultValue={role === "teacher" ? "Teacher" : "Student"}/></label><label className="field"><span>Last name</span><input defaultValue="Account"/></label><label className="field field-wide"><span>Email address</span><input type="email" defaultValue={role === "teacher" ? "teacher@institution.edu" : "student@institution.edu"}/></label><label className="field field-wide"><span>Role</span><input value={role === "teacher" ? "Faculty / Teacher" : "Student"} disabled/></label></div></>}
          {tab === "notifications" && <><div className="settings-section-head"><h2>Notification preferences</h2><p>Choose which workspace events should notify you.</p></div><div className="toggle-list"><Toggle title="Registration approvals" text="New student requests requiring review" defaultChecked/><Toggle title="Attendance sessions" text="Session starts, stops, and exceptions" defaultChecked/><Toggle title="Weekly reports" text="A concise attendance summary each week"/></div></>}
          {tab === "security" && <><div className="settings-section-head"><h2>Account security</h2><p>Keep your workspace account protected.</p></div><div className="security-row"><div className="security-icon"><ShieldCheck size={21}/></div><div><strong>Password</strong><p>Last changed date is not available.</p></div><button type="button" className="button button-secondary button-sm">Change password</button></div><div className="security-row"><div className="security-icon"><Activity size={21}/></div><div><strong>Active sessions</strong><p>Review where your account is currently signed in.</p></div><button type="button" className="button button-secondary button-sm">Review sessions</button></div></>}
          <div className="settings-footer"><button className="button button-primary">Save changes</button></div>
        </form>
      </div>
    </>
  );
}

function Toggle({ title, text, defaultChecked = false }: { title: string; text: string; defaultChecked?: boolean }) {
  return <label className="toggle-row"><div><strong>{title}</strong><p>{text}</p></div><input type="checkbox" defaultChecked={defaultChecked}/><span className="toggle"/></label>;
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(e) => e.stopPropagation()}><div className="modal-head"><h2>{title}</h2><button className="icon-button" onClick={onClose}><X size={19}/></button></div>{children}</div></div>;
}

function exportCsv(records: { studentId: number; date: string; time: string; status: string }[], students: Student[]) {
  if (!records.length) return;
  const rows = [["Student", "USN", "Date", "Time", "Status"], ...records.map((record) => {
    const student = students.find((item) => item.id === record.studentId);
    return [student?.name || "", student?.usn || "", record.date, record.time, record.status];
  })];
  const blob = new Blob([rows.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "attendance-report.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

function NotFound() {
  return <div className="not-found"><Brand/><strong>404</strong><h1>Page not found</h1><p>The page you’re looking for doesn’t exist.</p><Link className="button button-primary" to="/app">Return to dashboard</Link></div>;
}

export const router = createBrowserRouter([
  { path: "/", Component: Landing },
  {
    path: "/app",
    Component: AppRoot,
    children: [
      { index: true, Component: Dashboard },
      { path: "approvals", Component: Approvals },
      { path: "register", Component: Register },
      { path: "live", Component: LiveAttendance },
      { path: "students", Component: StudentsPage },
      { path: "history", Component: History },
      { path: "reports", Component: Reports },
      { path: "settings", Component: SettingsPage },
    ],
  },
  { path: "*", Component: NotFound },
]);
