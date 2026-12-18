import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Code2, Command, Github,
  Globe2, Layers3, Linkedin, Menu, MousePointer2, MoveUpRight,
  Sparkles, X, Zap
} from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'Senn Live',
    type: 'WEB PLATFORM',
    description: 'A modular digital experience built around live content and a focused interface.',
    tags: ['React', 'Realtime UI', 'Frontend'],
    tone: 'violet',
    mark: 'SL',
    link: '#contact'
  },
  {
    number: '02',
    title: 'Senn Clouds',
    type: 'CLOUD EXPERIENCE',
    description: 'A personal cloud concept for organizing, viewing, and managing digital files.',
    tags: ['Supabase', 'Storage', 'UI Design'],
    tone: 'cyan',
    mark: 'SC',
    link: '#contact'
  },
  {
    number: '03',
    title: 'Attendance System',
    type: 'PRODUCT CONCEPT',
    description: 'An attendance and monitoring platform concept designed for a school environment.',
    tags: ['Dashboard', 'Workflow', 'JavaScript'],
    tone: 'blue',
    mark: 'AS',
    link: '#contact'
  }
];

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Responsive UI', 'Figma', 'Supabase'];

function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('');
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const tick = () => setTime(new Intl.DateTimeFormat('en', {
      hour: '2-digit', minute: '2-digit', hour12: false
    }).format(new Date()));
    tick();
    const id = window.setInterval(tick, 30000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject || menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeProject, menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ['About', '#about'],
    ['Projects', '#projects'],
    ['Stack', '#stack'],
    ['Contact', '#contact']
  ];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="noise" />
      <header className={`topbar ${scrolled ? 'topbar-scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Senn home">
          <span className="brand-mark">S.</span>
          <span>SENN<span className="brand-dot">/</span>DEV</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <div className="topbar-right">
          <span className="availability"><i /> AVAILABLE FOR IDEAS</span>
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={14} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-menu-head">
              <span className="brand"><span className="brand-mark">S.</span> SENN/DEV</span>
              <button className="icon-button" onClick={closeMenu} aria-label="Close menu"><X /></button>
            </div>
            <div className="mobile-menu-links">
              {nav.map(([label, href], i) => (
                <motion.a key={label} href={href} onClick={closeMenu}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}>{label}<ArrowUpRight /></motion.a>
              ))}
            </div>
            <p className="mobile-menu-foot">DESIGNED TO ADAPT · BUILT TO EXPLORE</p>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-gridline" />
          <div className="hero-copy">
            <Reveal>
              <div className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT DEVELOPER <span className="eyebrow-year">2026</span></div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1>Building digital<br /><span className="gradient-text">things that</span><br /><span className="outline-text">feel alive.</span></h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="hero-description">I'm Senn, an aspiring developer exploring the space between thoughtful design and interactive technology.</p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={16} /></a>
                <a className="text-link" href="#about">A little about me <ArrowDownRight size={16} /></a>
              </div>
            </Reveal>
          </div>

          <Reveal className="hero-visual" delay={0.24}>
            <div className="visual-orbit orbit-a" />
            <div className="visual-orbit orbit-b" />
            <div className="visual-cross cross-a">+</div>
            <div className="visual-cross cross-b">+</div>
            <div className="visual-core">
              <div className="core-ring" />
              <div className="core-inner">
                <span className="core-symbol">S<span>.</span></span>
                <span className="core-caption">DIGITAL<br />CRAFT</span>
              </div>
              <div className="core-spark"><Sparkles size={17} /></div>
            </div>
            <div className="floating-chip chip-code"><Code2 size={14} /> CREATIVE CODE</div>
            <div className="floating-chip chip-motion"><Zap size={14} /> MOTION FIRST</div>
            <div className="visual-index">FIG. 001 <span>—</span> THE STARTING POINT</div>
          </Reveal>

          <div className="hero-bottom">
            <span><MousePointer2 size={14} /> SCROLL TO EXPLORE</span>
            <span className="hero-location">INDONESIA <i /> {time || '—:—'} LOCAL TIME</span>
          </div>
        </section>

        <section className="intro-strip">
          <div className="strip-track" aria-label="Design and development">
            {['DESIGN MINDS', 'FRONTEND CRAFT', 'CURIOUS BY DEFAULT', 'DETAIL MATTERS', 'DESIGN MINDS', 'FRONTEND CRAFT'].map((t, i) =>
              <span key={`${t}-${i}`}>{t}<b>✳</b></span>)}
          </div>
        </section>

        <section className="about section-wrap section-space" id="about">
          <Reveal><div className="section-kicker">01 / THE PERSON</div></Reveal>
          <div className="about-layout">
            <Reveal className="about-heading">
              <h2>Curiosity is<br />my <span className="gradient-text">starting point.</span></h2>
            </Reveal>
            <Reveal className="about-content" delay={0.12}>
              <p className="large-copy">I enjoy figuring out how digital experiences work, then finding ways to make them feel clearer, smoother, and more human.</p>
              <p className="muted-copy">I'm currently learning and building across frontend development, interface design, and the foundations of software engineering. This portfolio is a living snapshot of that journey.</p>
              <a href="#stack" className="underlined-link">What I'm working with <ArrowDownRight size={15} /></a>
            </Reveal>
          </div>
          <div className="stats-row">
            <div><strong>01</strong><span>STAY CURIOUS</span></div>
            <div><strong>∞</strong><span>ROOM TO LEARN</span></div>
            <div><strong>V3</strong><span>ALWAYS ITERATING</span></div>
          </div>
        </section>

        <section className="projects section-wrap section-space" id="projects">
          <div className="section-head">
            <Reveal><div className="section-kicker">02 / SELECTED WORK</div><h2>Ideas into<br /><span className="gradient-text">interfaces.</span></h2></Reveal>
            <Reveal delay={0.12}><p className="section-side-note">A selection of experiments, concepts, and things in progress. More chapters are being written.</p></Reveal>
          </div>
          <div className="project-list">
            {projects.map((project, i) => (
              <Reveal key={project.number} delay={i * 0.08}>
                <button className={`project-card ${project.tone}`} onClick={() => setActiveProject(project)}>
                  <span className="project-number">{project.number}</span>
                  <span className="project-art"><span className="project-art-grid" /><span className="project-monogram">{project.mark}</span><span className="art-orbit" /></span>
                  <span className="project-info">
                    <span className="project-type">{project.type}</span>
                    <span className="project-title">{project.title}</span>
                    <span className="project-desc">{project.description}</span>
                    <span className="tag-row">{project.tags.map(tag => <i key={tag}>{tag}</i>)}</span>
                  </span>
                  <span className="project-arrow"><ArrowUpRight /></span>
                </button>
              </Reveal>
            ))}
          </div>
          <p className="project-footnote"><span /> PROJECTS SHOWN ARE EDITABLE STARTER CONTENT. REPLACE WITH VERIFIED WORK.</p>
        </section>

        <section className="stack section-wrap section-space" id="stack">
          <Reveal><div className="section-kicker">03 / THE TOOLKIT</div></Reveal>
          <div className="stack-layout">
            <Reveal><h2>Tools are<br />just the <span className="gradient-text">beginning.</span></h2></Reveal>
            <Reveal className="stack-content" delay={0.12}>
              <p className="muted-copy">A growing toolkit for turning ideas into useful digital experiences.</p>
              <div className="skill-cloud">{skills.map((skill, i) => <motion.span key={skill} whileHover={reduce ? {} : { y: -5, scale: 1.04 }} transition={{ type: 'spring', stiffness: 300 }}>{skill}<small>{String(i + 1).padStart(2, '0')}</small></motion.span>)}</div>
            </Reveal>
          </div>
          <div className="stack-bottom"><Layers3 size={16} /><span>LEARNING IN PUBLIC</span><span className="stack-line" /><span>BUILD · TEST · REFINE</span></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-glow" />
          <Reveal><div className="section-kicker">04 / NEXT CHAPTER</div></Reveal>
          <Reveal delay={0.1}>
            <h2>Have an idea?<br /><span className="gradient-text">Let's make it real.</span></h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p>I'm interested in learning, collaborating, and building meaningful things with good people.</p>
            <a className="button button-primary contact-button" href="mailto:hello@senn.dev">Start a conversation <ArrowUpRight size={17} /></a>
          </Reveal>
          <div className="contact-bottom">
            <span>OPEN TO LEARNING & COLLABORATION</span>
            <span className="social-links">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="#home" aria-label="Back to top"><MoveUpRight /></a>
            </span>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">S.</span><span>SENN<span className="brand-dot">/</span>DEV</span></a>
        <span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span>
        <span>© 2026 SENN</span>
      </footer>

      <AnimatePresence>
        {activeProject && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}>
            <motion.div className={`project-modal ${activeProject.tone}`} initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }} onClick={e => e.stopPropagation()}>
              <button className="icon-button modal-close" onClick={() => setActiveProject(null)} aria-label="Close project"><X /></button>
              <span className="project-type">{activeProject.number} / {activeProject.type}</span>
              <div className="modal-mark">{activeProject.mark}</div>
              <h3>{activeProject.title}</h3>
              <p>{activeProject.description}</p>
              <div className="tag-row">{activeProject.tags.map(tag => <i key={tag}>{tag}</i>)}</div>
              <a className="button button-primary" href={activeProject.link} onClick={() => setActiveProject(null)}>Discuss this project <ArrowUpRight size={16} /></a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
