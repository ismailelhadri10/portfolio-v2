import { useState, useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  1. YOUR CONTENT — edit only this part                              */
/* ------------------------------------------------------------------ */
const DATA = {
  name: "Ismail El Hadri",
  title: "Software Engineer | M1 DevOps & Cloud Computing | Java · Spring Boot · React",
  location: "Tétouan, Morocco",
  about:
    "Computer Science graduate and Master's student in DevOps and Cloud Computing, with a strong interest in Full-Stack Development. I build web applications with Java, Spring Boot, React and MySQL. I'm familiar with REST API development, authentication and authorization, database management and modern frontend development, and I'm motivated to contribute to real-world software projects while continuing to grow my technical and problem-solving skills.",
  projects: [
    {
      name: "CLUBIFY – University Clubs Management Platform",
      note: "Final Year Project (PFE)",
      stack: "Java, Spring Boot, React, MySQL, Spring Security, JWT, Hibernate",
      points: [
        "Web platform where students discover university clubs and request membership.",
        "RESTful APIs built with Spring Boot.",
        "Authentication and role-based authorization with Spring Security and JWT (roles: USER, RESPONSABLE, ADMIN).",
        "Features for club management, membership requests, events, posts, comments and reactions.",
        "Relational data managed with MySQL, JPA and Hibernate.",
        "Frontend built with React and Vite.",
      ],
    },
    {
      name: "HAKWARA – Item Exchange Platform",
      note: "Personal / collaborative project – in development",
      stack: "Java, Spring Boot, React, MySQL, OAuth2, Git",
      points: [
        "Platform that lets users exchange items without buying or selling.",
        "Backend architecture designed with Spring Boot.",
        "Authentication and authorization with OAuth2 / OpenID Connect.",
        "REST controllers, services, repositories and entities.",
        "Frontend built with React and Vite.",
      ],
    },
  ],
  education: [
    { school: "Université Abdelmalek Essaâdi", degree: "Master's – DevOps and Cloud Computing (M1)", years: "2026 – Present" },
    { school: "Faculty of Sciences, Tétouan – Université Abdelmalek Essaâdi", degree: "Bachelor's – Computer Science (Licence Informatique)", years: "2023 – 2026" },
    { school: "Baccalaureate", degree: "Mathematical Sciences", years: "2022" },
  ],
  skills: [
    ["Backend", "Java, Spring Boot, Spring MVC, Spring Security, Spring Data JPA, JDBC"],
    ["Frontend", "React.js, JavaScript, HTML5, CSS3, Tailwind CSS"],
    ["Databases", "MySQL, MongoDB"],
    ["ORM", "Hibernate, JPA"],
    ["Security", "JWT, OAuth2, OpenID Connect"],
    ["APIs", "REST APIs, Postman"],
    ["DevOps & tools", "Docker, Git, GitHub, GitHub Actions, CI/CD, Maven, Vite"],
    ["Languages", "Java, Python, C"],
  ],
  experience: [
    {
      role: "Office Member – INFOM4TH Club",
      place: "Faculty of Sciences, Tétouan",
      points: [
        "Helped organize Competitive Programming workshops and competitions.",
        "Helped coordinate technical events and student activities.",
        "Prepared communication materials and event announcements.",
        "Worked with club members to promote programming and problem-solving.",
      ],
    },
    {
      role: "Vice President – Chess Club",
      place: "Faculty of Sciences, Tétouan",
      points: [
        "Took part in club management and organizational activities.",
        "Helped organize chess tournaments and events.",
        "Coordinated activities and collaborated with club members.",
      ],
    },
  ],
  languages: [
    ["Arabic", "Native"],
    ["French", "Intermediate"],
    ["English", "Intermediate"],
  ],
  contact: {
    email: "ismailelhadri10@gmail.com", // TODO
    phone: "+212 714 064 270", // TODO
    github: "https://github.com/ismailelhadri10",
    linkedin: "https://www.linkedin.com/in/ismail-el-hadri-21a80b291/", // TODO
  },
};

const FOLDERS = [
  { id: "about", label: "About me", icon: "👤" },
  { id: "projects", label: "Projects", icon: "📁" },
  { id: "education", label: "Education", icon: "🎓" },
  { id: "skills", label: "Skills", icon: "🛠️" },
  { id: "experience", label: "Experience", icon: "🏆" },
  { id: "languages", label: "Languages", icon: "🌍" },
  { id: "contact", label: "Contact", icon: "✉️" },
];

/* The same content is used in the plain page AND inside the windows */
function Content({ id }) {
  if (id === "about")
    return (
      <>
        <p>{DATA.about}</p>
        <p>📍 {DATA.location}</p>
      </>
    );
  if (id === "projects")
    return (
      <>
        {DATA.projects.map((p) => (
          <div key={p.name}>
            <h4>{p.name}</h4>
            <p>
              <em>{p.note}</em>
              <br />
              <strong>Technologies:</strong> {p.stack}
            </p>
            <ul>
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </>
    );
  if (id === "education")
    return (
      <ul>
        {DATA.education.map((e) => (
          <li key={e.degree}>
            <strong>{e.degree}</strong>
            <br />
            {e.school} | {e.years}
          </li>
        ))}
      </ul>
    );
  if (id === "skills")
    return (
      <ul>
        {DATA.skills.map(([k, v]) => (
          <li key={k}>
            <strong>{k}:</strong> {v}
          </li>
        ))}
      </ul>
    );
  if (id === "experience")
    return (
      <>
        {DATA.experience.map((x) => (
          <div key={x.role}>
            <h4>{x.role}</h4>
            <p>
              <em>{x.place}</em>
            </p>
            <ul>
              {x.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </>
    );
  if (id === "languages")
    return (
      <ul>
        {DATA.languages.map(([k, v]) => (
          <li key={k}>
            <strong>{k}:</strong> {v}
          </li>
        ))}
      </ul>
    );
  return (
    <ul>
      <li>Email: {DATA.contact.email}</li>
      <li>Phone: {DATA.contact.phone}</li>
      <li>
        GitHub: <a href={DATA.contact.github}>{DATA.contact.github}</a>
      </li>
      <li>
        LinkedIn: <a href={DATA.contact.linkedin}>{DATA.contact.linkedin}</a>
      </li>
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/*  2. PHASE 1 — the “broken” page: pure HTML, zero CSS                */
/* ------------------------------------------------------------------ */
function PlainPage() {
  return (
    <div>
      <h1>{DATA.name}</h1>
      <h3>{DATA.title}</h3>
      <hr />
      {FOLDERS.map((f) => (
        <div key={f.id}>
          <h2>{f.label}</h2>
          <Content id={f.id} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3. PHASE 2 — Windows 7 update dialog (always self-styled)          */
/* ------------------------------------------------------------------ */
const dialogCss = `
.w7-overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.25);z-index:9999;font-family:"Segoe UI",Tahoma,sans-serif;font-size:12px;color:#000}
.w7-dialog{width:min(440px,92vw);background:rgba(185,209,234,.92);border:1px solid #2b4d78;border-radius:8px;padding:6px;box-shadow:0 0 0 1px rgba(255,255,255,.6) inset,0 12px 40px rgba(0,0,0,.55)}
.w7-title{display:flex;justify-content:space-between;align-items:center;padding:2px 4px 6px;color:#000;text-shadow:0 0 8px #fff,0 0 8px #fff}
.w7-x{background:linear-gradient(#e8a398,#c4442f);color:#fff;border:1px solid #6d2418;border-radius:0 0 4px 4px;width:42px;height:20px;cursor:pointer;font-weight:bold}
.w7-body{background:#fff;border:1px solid #6b7f99;padding:18px 18px 14px}
.w7-body h4{margin:0 0 10px;font-size:15px;font-weight:400;color:#003399}
.w7-row{display:flex;gap:14px;align-items:flex-start}
.w7-shield{font-size:40px;line-height:1}
.w7-foot{background:#f0f0f0;border:1px solid #6b7f99;border-top:0;padding:10px;display:flex;justify-content:flex-end;gap:8px}
.w7-btn{min-width:84px;padding:4px 12px;font:inherit;border:1px solid #707070;border-radius:3px;background:linear-gradient(#f2f2f2 45%,#dcdcdc 50%,#cfcfcf);cursor:pointer}
.w7-btn:hover{border-color:#3c7fb1;background:linear-gradient(#eaf6fd 45%,#bee6fd 50%,#a7d9f5)}
.w7-btn.primary{border-color:#3c7fb1}
.w7-bar{height:16px;border:1px solid #8e8f8f;background:#e6e6e6;border-radius:2px;overflow:hidden;margin:12px 0 6px}
.w7-bar i{display:block;height:100%;background:linear-gradient(#b4f0b4,#2fc02f 50%,#1fa01f);transition:width .2s}
`;

function UpdateDialog({ stage, progress, onInstall, onLater }) {
  return (
    <div className="w7-overlay">
      <div className="w7-dialog" role="dialog" aria-label="Windows Update">
        <div className="w7-title">
          <span>Windows Update</span>
          {stage === "ask" && (
            <button className="w7-x" onClick={onLater} aria-label="Close">✕</button>
          )}
        </div>
        <div className="w7-body">
          {stage === "ask" ? (
            <>
              <h4>Important updates are available</h4>
              <div className="w7-row">
                <div className="w7-shield">🛡️</div>
                <p style={{ margin: 0 }}>
                  This page is missing its <b>Visual Style Update (KB2026-CSS)</b>. Install it now to make
                  this portfolio look the way it should.
                </p>
              </div>
            </>
          ) : (
            <>
              <h4>Installing update 1 of 1…</h4>
              <div className="w7-row">
                <div className="w7-shield">⚙️</div>
                <p style={{ margin: 0 }}>Please keep this window open. Do not turn off your computer.</p>
              </div>
              <div className="w7-bar"><i style={{ width: progress + "%" }} /></div>
              <span>{Math.floor(progress)}% complete</span>
            </>
          )}
        </div>
        {stage === "ask" && (
          <div className="w7-foot">
            <button className="w7-btn primary" onClick={onInstall} autoFocus>Install now</button>
            <button className="w7-btn" onClick={onLater}>Remind me later</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4. PHASE 3 — the Windows 7 desktop (CSS only exists from here on)  */
/* ------------------------------------------------------------------ */
const desktopCss = `
html,body{margin:0;overflow:hidden}
.desk{position:fixed;inset:0;font-family:"Segoe UI",Tahoma,sans-serif;font-size:13px;color:#fff;
  background:radial-gradient(ellipse at 70% 20%,#7fd0ff 0,transparent 45%),radial-gradient(ellipse at 20% 90%,#0b3a7a 0,transparent 60%),linear-gradient(135deg,#1c6fc2,#0a2a5e);
  animation:boot .9s ease-out}
@keyframes boot{from{opacity:0;filter:brightness(3)}to{opacity:1;filter:none}}
.icons{position:absolute;top:10px;left:10px;display:flex;flex-direction:column;flex-wrap:wrap;height:calc(100% - 60px);gap:6px;align-content:flex-start}
.icon{width:84px;padding:6px 2px;text-align:center;border:1px solid transparent;border-radius:3px;cursor:default;background:none;color:#fff;font:inherit;text-shadow:0 1px 3px #000}
.icon:hover,.icon:focus-visible{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.4);outline:none}
.icon .g{font-size:38px;line-height:1.2;display:block}
.win{position:absolute;width:min(560px,92vw);background:rgba(120,170,225,.72);backdrop-filter:blur(8px);border:1px solid #1b3a63;border-radius:8px;padding:0 6px 6px;box-shadow:0 0 0 1px rgba(255,255,255,.5) inset,0 10px 30px rgba(0,0,0,.5);color:#000}
.win.min{display:none}
.wtitle{display:flex;align-items:center;gap:6px;height:30px;cursor:move;user-select:none;touch-action:none;text-shadow:0 0 8px #fff,0 0 8px #fff}
.wtitle b{flex:1;font-weight:400}
.wb{width:28px;height:18px;border:1px solid #3a4a63;border-radius:0 0 3px 3px;background:linear-gradient(#e3edf9,#a7bfdc);cursor:pointer;line-height:1;padding:0}
.wb.x{width:42px;background:linear-gradient(#e8a398,#c4442f);color:#fff;border-color:#6d2418;font-weight:bold}
.wb:hover{filter:brightness(1.15)}
.wbody{background:#fff;border:1px solid #6b7f99;padding:6px 16px 14px;max-height:55vh;overflow:auto;line-height:1.5}
.wbody ul{padding-left:18px}.wbody a{color:#0066cc}
.task{position:absolute;left:0;right:0;bottom:0;height:44px;display:flex;align-items:center;gap:6px;padding:0 6px;
  background:linear-gradient(rgba(180,215,250,.55),rgba(40,80,140,.75) 50%,rgba(20,50,100,.85));backdrop-filter:blur(10px);border-top:1px solid rgba(255,255,255,.5)}
.orb{width:38px;height:38px;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:radial-gradient(circle at 35% 30%,#bff3ff,#2a9be8 45%,#0b4fa8);cursor:pointer;font-size:18px;color:#fff;box-shadow:0 0 8px #4cf}
.tbtn{height:34px;min-width:120px;max-width:160px;padding:0 10px;border:1px solid rgba(255,255,255,.45);border-radius:4px;background:rgba(255,255,255,.2);color:#fff;font:inherit;cursor:pointer;text-align:left;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.tbtn.on{background:rgba(255,255,255,.4);box-shadow:inset 0 0 8px rgba(255,255,255,.6)}
.clock{margin-left:auto;padding:0 10px;text-align:center;font-size:12px;line-height:1.2}
.start{position:absolute;left:6px;bottom:50px;width:220px;background:rgba(40,80,140,.88);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.5);border-radius:8px;padding:8px}
.start button{display:block;width:100%;text-align:left;padding:7px 10px;border:0;border-radius:3px;background:none;color:#fff;font:inherit;cursor:pointer}
.start button:hover{background:rgba(255,255,255,.25)}
`;

function Desktop() {
  const [wins, setWins] = useState({}); // id -> {x,y,z,min}
  const [top, setTop] = useState(1);
  const [menu, setMenu] = useState(false);
  const [now, setNow] = useState(new Date());
  const drag = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);

  const focus = (id) => {
    setTop((z) => z + 1);
    setWins((w) => ({ ...w, [id]: { ...w[id], z: top + 1, min: false } }));
  };
  const open = (id) => {
    setMenu(false);
    setTop((z) => z + 1);
    setWins((w) =>
      w[id]
        ? { ...w, [id]: { ...w[id], z: top + 1, min: false } }
        : { ...w, [id]: { x: 130 + Object.keys(w).length * 28, y: 40 + Object.keys(w).length * 28, z: top + 1, min: false } }
    );
  };
  const close = (id) => setWins((w) => { const n = { ...w }; delete n[id]; return n; });
  const minimize = (id) => setWins((w) => ({ ...w, [id]: { ...w[id], min: true } }));

  const down = (e, id) => {
    focus(id);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id, dx: e.clientX - wins[id].x, dy: e.clientY - wins[id].y };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    setWins((w) => ({ ...w, [d.id]: { ...w[d.id], x: e.clientX - d.dx, y: Math.max(0, e.clientY - d.dy) } }));
  };

  const label = (id) => FOLDERS.find((f) => f.id === id);

  return (
    <div className="desk" onPointerMove={move} onPointerUp={() => (drag.current = null)} onClick={() => setMenu(false)}>
      <div className="icons">
        {FOLDERS.map((f) => (
          <button key={f.id} className="icon" onDoubleClick={() => open(f.id)} onKeyDown={(e) => e.key === "Enter" && open(f.id)}>
            <span className="g">{f.icon}</span>
            {f.label}
          </button>
        ))}
      </div>

      {Object.entries(wins).map(([id, w]) => (
        <div key={id} className={"win" + (w.min ? " min" : "")} style={{ left: w.x, top: w.y, zIndex: w.z }} onPointerDown={() => focus(id)}>
          <div className="wtitle" onPointerDown={(e) => down(e, id)}>
            <span>{label(id).icon}</span>
            <b>{label(id).label}</b>
            <button className="wb" onPointerDown={(e) => e.stopPropagation()} onClick={() => minimize(id)} aria-label="Minimize">–</button>
            <button className="wb x" onPointerDown={(e) => e.stopPropagation()} onClick={() => close(id)} aria-label="Close">✕</button>
          </div>
          <div className="wbody">
            <h2 style={{ marginTop: 6 }}>{id === "about" ? DATA.name : label(id).label}</h2>
            {id === "about" && <h4 style={{ marginTop: -8 }}>{DATA.title}</h4>}
            <Content id={id} />
          </div>
        </div>
      ))}

      {menu && (
        <div className="start" onClick={(e) => e.stopPropagation()}>
          {FOLDERS.map((f) => (
            <button key={f.id} onClick={() => open(f.id)}>{f.icon}&nbsp; {f.label}</button>
          ))}
        </div>
      )}

      <div className="task" onClick={(e) => e.stopPropagation()}>
        <button className="orb" onClick={() => setMenu((m) => !m)} aria-label="Start">⊞</button>
        {Object.entries(wins).map(([id, w]) => (
          <button
            key={id}
            className={"tbtn" + (!w.min && w.z === top ? " on" : "")}
            onClick={() => (w.min || w.z !== top ? focus(id) : minimize(id))}
          >
            {label(id).icon} {label(id).label}
          </button>
        ))}
        <div className="clock">
          {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          <br />
          {now.toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  5. APP — controls the three phases                                 */
/* ------------------------------------------------------------------ */
export default function App() {
  // plain -> ask -> install -> desktop
  const [phase, setPhase] = useState("plain");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase !== "plain") return;
    const t = setTimeout(() => setPhase("ask"), 3000);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "install") return;
    const t = setInterval(() => {
      setProgress((p) => {
        const n = p + 2 + Math.random() * 6;
        if (n >= 100) {
          clearInterval(t);
          setTimeout(() => setPhase("desktop"), 500);
          return 100;
        }
        return n;
      });
    }, 180);
    return () => clearInterval(t);
  }, [phase]);

  // "Remind me later" -> the update comes back, like the real thing
  const later = () => {
    setPhase("plain");
  };

  return (
    <>
      <style>{dialogCss}</style>
      {/* The desktop CSS is ONLY injected after the update is installed */}
      {phase === "desktop" ? (
        <>
          <style>{desktopCss}</style>
          <Desktop />
        </>
      ) : (
        <>
          <PlainPage />
          {(phase === "ask" || phase === "install") && (
            <UpdateDialog stage={phase} progress={progress} onInstall={() => setPhase("install")} onLater={later} />
          )}
        </>
      )}
    </>
  );
}
