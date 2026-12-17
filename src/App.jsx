import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Check, Code2,
  Github, Instagram, Linkedin, Mail, Menu, Monitor, Send, Terminal, X, Database,
  Layers3, Sparkles, ExternalLink, MapPin, GraduationCap, BriefcaseBusiness,
  ChevronRight, FileCode2, FileText
} from "lucide-react";

const navItems = [
  ["Home", "#home"], ["About", "#about"], ["Services", "#services"],
  ["Projects", "#projects"], ["Contact", "#contact"]
];

const skills = ["Core Java", "J2EE (ADVANCE JAVA)", "JavaScript", "React", "Spring Boot", "Oracle SQL", "MySQL", "REST APIs", "HTML & CSS", "Git & GitHub"];
const roles = ["Java Developer", "Frontend Developer", "Software Developer", "Web Developer"];

const projects = [
  {
    number: "01",
    name: "CleanStreet",
    type: "Full-stack web application",
    description: "A smart cleanliness tracker where users report street issues and volunteers help resolve them, with an admin workflow to coordinate tasks.",
    tags: ["MERN", "JWT", "ImageKit", "Geolocation"],
    icon: "street",
    tone: "blue",
    github: "https://github.com/",
    demo: "",
  },
  {
    number: "02",
    name: "VedicPaths",
    type: "Content & astrology platform",
    description: "A content platform for exploring wellness, philosophy, and astrology topics, with user accounts, admin tools, and interactive features.",
    tags: ["React", "Tailwind", "FastAPI", "PostgreSQL"],
    icon: "vedic",
    tone: "violet",
    github: "https://github.com/",
    demo: "",
  },
  {
    number: "03",
    name: "Hirrd / Job Portal",
    type: "Job search & application platform",
    description: "A job portal experience with job listings, recruiter workflows, saved jobs, applications, and secure role-based access.",
    tags: ["React", "FastAPI", "PostgreSQL", "WebSocket"],
    icon: "hirrd",
    tone: "green",
    github: "https://github.com/",
    demo: "",
  },
];

const services = [
  {
    icon: Monitor,
    title: "Frontend Development",
    description: "Responsive, accessible interfaces with thoughtful layouts, reusable components, and smooth interactions.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Structured APIs, authentication flows, database integration, and maintainable server-side logic.",
    tags: ["Java", "Spring Boot", "SQL"],
  },
  {
    icon: Layers3,
    title: "Full-stack Applications",
    description: "Connecting the user experience to reliable backend services to turn ideas into working web products.",
    tags: ["REST APIs", "JWT", "Git"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} className="section-heading">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </motion.div>
  );
}

function CodeWindow() {
  const lines = [
    <><span className="code-purple">const</span> developer = {"{"}</>,
    <>  name: <span className="code-green">"Arpita Sahoo"</span>,</>,
    <>  role: <span className="code-green">"Software Developer"</span>,</>,
    <>  education: <span className="code-green">"B.Tech CSE · 2026"</span>,</>,
    <>  focus: [<span className="code-green">"Java"</span>, <span className="code-green">"React"</span>],</>,
    <>  building: <span className="code-blue">"useful things"</span>,</>,
    <>{'}'};</>,
    <span className="code-muted">// turning ideas into working software</span>,
    <><span className="code-purple">function</span> <span className="code-blue">createSomething</span>() {"{"}</>,
    <>  <span className="code-purple">return</span> <span className="code-green">"Let's build it."</span>;</>,
    <>{'}'}</>,
  ];
  return (
    <motion.div className="code-window" initial={{ opacity: 0, scale: 0.97, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18 }}>
      <div className="window-top">
        <div className="window-dots"><i /><i /><i /></div>
        <div className="window-tab"><FileCode2 size={13} /> portfolio.js</div>
        <span className="window-lang">JS</span>
      </div>
      <div className="code-body">
        <div className="line-numbers">{lines.map((_, i) => <span key={i}>{String(i + 1).padStart(2, "0")}</span>)}</div>
        <pre className="code-lines">{lines.map((line, i) => <span className="code-line" key={i}>{line}</span>)}</pre>
      </div>
      <div className="window-bottom"><span><span className="status-pulse" /> All systems operational</span><span>UTF-8&nbsp; · &nbsp;JavaScript</span></div>
      <div className="float-chip chip-top"><Braces size={14} /> Clean code</div>
      <div className="float-chip chip-bottom"><Sparkles size={14} /> Always learning</div>
    </motion.div>
  );
}

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual visual-${project.tone}`}>
      <div className="visual-grid" />
      <div className="visual-topline"><span>PROJECT / {project.number}</span><span>0{Number(project.number) + 1}</span></div>
      {project.icon === "street" && (
        <div className="street-mock">
          <div className="mock-sidebar"><span className="mock-logo"><span /></span><i /><i /><i /><i /></div>
          <div className="mock-main">
            <div className="mock-head"><span /><b /><span /></div>
            <div className="mock-title" />
            <div className="mock-stats"><i /><i /><i /></div>
            <div className="mock-map"><span className="map-pin pin-a" /><span className="map-pin pin-b" /><span className="map-pin pin-c" /></div>
          </div>
        </div>
      )}
      {project.icon === "vedic" && (
        <div className="vedic-mock">
          <div className="vedic-sun"><div /></div>
          <span className="vedic-kicker">ANCIENT WISDOM · MODERN LIFE</span>
          <div className="vedic-title">Find your<br /><em>inner path.</em></div>
          <div className="vedic-rule" />
          <div className="vedic-pills"><span>Yoga</span><span>Wisdom</span><span>Astrology</span></div>
        </div>
      )}
      {project.icon === "hirrd" && (
        <div className="hirrd-mock">
          <div className="hirrd-head"><span className="hirrd-mark">h.</span><span /><span /><span /></div>
          <div className="hirrd-greeting">Find your next<br /><b>big opportunity.</b></div>
          <div className="hirrd-search"><span>⌕ &nbsp; Job title or keyword</span><b>Search</b></div>
          <div className="hirrd-job"><i>✳</i><span><b>Frontend Developer</b><small>Product team · Full-time</small></span><ArrowUpRight size={14} /></div>
          <div className="hirrd-job"><i>◈</i><span><b>Java Developer</b><small>Engineering · Hybrid</small></span><ArrowUpRight size={14} /></div>
        </div>
      )}
      <div className="visual-caption"><span>{project.name}</span><span>CASE STUDY <ArrowUpRight size={12} /></span></div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2400);
    return () => window.clearInterval(intervalId);
  }, []);

  const updateForm = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`Hi Arpita,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Arpita home"><span className="brand-mark">A<span>.</span></span><span>arpita<span className="brand-muted">.dev</span></span></a>
        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, href], index) => <a key={label} href={href} className={index === 0 ? "nav-active" : ""} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={14} /></a>
        </nav>
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
            <motion.div variants={fadeUp} className="availability"><span className="status-pulse" /> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</motion.div>
            <motion.p variants={fadeUp} className="hero-intro">Hi, I'm <span>Arpita Sahoo</span> 👋</motion.p>
            <motion.h1 variants={fadeUp}>I build things<br />for a
              <span className="role-line headline-accent" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    className="role-cycle"
                    key={roles[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    {roles[roleIndex]}.
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="hero-description">A 2026 Computer Science graduate passionate about building useful, user-friendly web applications — from clean interfaces to reliable backend systems.</motion.p>
            <motion.div variants={fadeUp} className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="https://drive.google.com/file/d/15e4s6kKkLy3sYjrLondXEsuFb1bW9Gd2/view?usp=drivesdk" target="_blank" rel="noreferrer"><FileText size={16} /> View resume</a>
            </motion.div>
            <motion.div variants={fadeUp} className="hero-socials">
              <span>FIND ME ON</span>
              <a href="https://github.com/arpitasah00" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
              <a href="https://www.linkedin.com/in/arpita-sahoo-41a16129a/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href="https://www.instagram.com/arpita.2k/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
              <span className="social-divider" />
              <span className="hero-location"><MapPin size={13} /> Bengaluru, India</span>
            </motion.div>
          </motion.div>
          <div className="hero-visual"><CodeWindow /></div>
          <a href="#about" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE <ArrowDownRight size={14} /></a>
          <div className="hero-index">PORTFOLIO / 2026</div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br /><span className="text-muted">Builder's mindset.</span></>} subtitle="I enjoy learning how things work, solving practical problems, and turning ideas into digital experiences people can use." />
          <div className="about-grid">
            <motion.div className="about-story surface-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
              <div className="card-label"><span>01 / THE STORY</span><Braces size={16} /></div>
              <h3>From learning code<br />to building solutions.</h3>
              <p>I'm a B.Tech Computer Science graduate (2026) from Gandhi Institute for Technological Advancement. My journey has involved building full-stack projects, exploring new tools, and learning through hands-on development.</p>
              <p>I like breaking complex problems into manageable steps and improving a product one thoughtful detail at a time. I'm now looking for an opportunity to contribute, learn from a team, and grow as a software developer.</p>
              <a href="#contact" className="text-link">Let's connect <ArrowRight size={15} /></a>
            </motion.div>
            <div className="about-side">
              <motion.div className="surface-card education-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="card-label"><span>02 / EDUCATION</span><GraduationCap size={17} /></div>
                <div className="education-row"><div className="education-icon"><GraduationCap size={20} /></div><div><h4>B.Tech — Computer Science</h4><p>Gandhi Institute for Technological Advancement</p><span>Graduated · 2026</span></div></div>
              </motion.div>
              <motion.div className="surface-card skills-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="card-label"><span>03 / TECH TOOLKIT</span><Code2 size={16} /></div>
                <div className="skill-cloud">{skills.map((skill) => <span key={skill} className="skill-pill">{skill}</span>)}</div>
                <p className="skill-note"><span className="status-pulse" /> Learning, building, improving.</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="services section-wrap section-block" id="services">
          <SectionHeading eyebrow="WHAT I CAN BUILD" title={<>Turning ideas into<br /><span className="text-muted">working products.</span></>} subtitle="The areas I enjoy working in — and continue to strengthen through hands-on projects." />
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return <motion.article className="service-card surface-card" key={service.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }}>
                <div className="service-top"><div className="service-icon"><Icon size={21} /></div><span>0{index + 1}</span></div>
                <h3>{service.title}</h3><p>{service.description}</p>
                <div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </motion.article>;
            })}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>A few things I've<br /><span className="text-muted">been building.</span></>} subtitle="A selection of projects that show how I approach real-world problems with code." />
          <div className="project-list">
            {projects.map((project) => <motion.article className={`project-card project-${project.tone}`} key={project.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
              <ProjectVisual project={project} />
              <div className="project-overlay">
                <span className="project-overlay-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a href={project.demo || project.github} target="_blank" rel="noreferrer">
                  View project <ExternalLink size={15} />
                </a>
              </div>
            </motion.article>)}
          </div>
          <div className="projects-note"><Sparkles size={16} /><span>More experiments, learnings, and builds are on the way.</span></div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <div className="contact-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> HAVE AN OPPORTUNITY?</span>
              <h2>Let's make<br /><span className="headline-accent">something useful.</span></h2>
              <p>Looking for a fresher developer who is curious, committed, and ready to learn? I'd love to hear about your team or opportunity.</p>
              <a className="contact-email" href="mailto:arpita.sahoo2k5@gmail.com"><Mail size={17} /> arpita.sahoo2k5@gmail.com <ArrowUpRight size={14} /></a>
              <div className="contact-socials"><a href="https://github.com/arpitasah00" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href="https://www.linkedin.com/in/arpita-sahoo-41a16129a/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>01</span><div><h3>Send a message</h3><p>I'll be happy to hear from you.</p></div></div>
              <label>Your name<input name="name" value={form.name} onChange={updateForm} placeholder="Jane Smith" required /></label>
              <label>Email address<input type="email" name="email" value={form.email} onChange={updateForm} placeholder="jane@company.com" required /></label>
              <label>Subject<input name="subject" value={form.subject} onChange={updateForm} placeholder="Let's work together" required /></label>
              <label>Message<textarea name="message" value={form.message} onChange={updateForm} placeholder="Tell me a little about the opportunity..." rows="4" required /></label>
              <button className="button button-primary send-button" type="submit">{sent ? <>Open your email app <Check size={16} /></> : <>Send message <Send size={15} /></>}</button>
              <p className="form-footnote">This form opens your email app. Replace the placeholder email before publishing.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">A<span>.</span></span><span>arpita<span className="brand-muted">.dev</span></span></a>
        <p>Designed with intention. Built with code.</p>
        <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13} /></a>
        <span className="footer-copy">© {new Date().getFullYear()} Arpita Sahoo</span>
      </footer>
    </div>
  );
}