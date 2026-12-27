import React, { useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin,
  Mail, Menu, Phone, MapPin, Code2, Database, BriefcaseBusiness, GraduationCap,
  ExternalLink, X, Sparkles
} from 'lucide-react';
import { profile, projects, skillGroups } from './data';

const navItems = ['About', 'Skills', 'Projects', 'Education', 'Contact'];

function SocialLink({ href, children, label }) {
  return <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <nav className="nav container">
        <a className="brand" href="#home" onClick={closeMenu}>jahnavi<span>.</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </div>
      </nav>
    </header>

    <main>
      <section className="hero container" id="home">
        <div className="hero-content">
          <div className="availability"><span className="status-dot"/> 2026 B.Tech Graduate <span className="availability-divider">/</span> Open to opportunities</div>
          <p className="hero-intro">Hello, I'm</p>
          <h1>Jahnavi<br/><span>Yandrapu.</span></h1>
          <h2 className="hero-role">Python Full Stack Developer <span className="role-line"/></h2>
          <p className="hero-copy">I build full-stack web applications with Python, Django, REST APIs, MySQL, JavaScript and React.js. I enjoy developing useful software through authentication, CRUD operations, relational database design and frontend-backend integration.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="/assets/Jahnavi_Yandrapu_Resume.pdf" target="_blank" rel="noreferrer">View resume <ArrowDownRight size={17}/></a>
          </div>
          <div className="hero-socials">
            <SocialLink href={profile.github} label="GitHub"><Github size={18}/> GitHub</SocialLink>
            <SocialLink href={profile.linkedin} label="LinkedIn"><Linkedin size={18}/> LinkedIn</SocialLink>
            <SocialLink href={`mailto:${profile.email}`} label="Email"><Mail size={18}/> Email</SocialLink>
          </div>
        </div>
        <div className="hero-visual">
          <div className="photo-orbit orbit-a"/><div className="photo-orbit orbit-b"/>
          <div className="photo-frame">
            <img src="/assets/profile.webp" alt="Portrait of Jahnavi Yandrapu"/>
            <div className="photo-label"><span>IT Graduate · 2026</span><span className="photo-label-dot"/></div>
          </div>
          <div className="floating-card cgpa-card"><span className="float-label">Graduation CGPA</span><strong>8.04<span>/10</span></strong></div>
          <div className="floating-card code-card"><Code2 size={17}/><span>Building & learning</span></div>
          <div className="visual-index">01 <span>—</span> 04</div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="section container" id="about">
        <SectionHeading eyebrow="01 / A little about me" title={<>Curious by nature.<br/><span>Practical by design.</span></>} text="A quick introduction to my background, interests and the way I approach software development."/>
        <div className="about-layout">
          <article className="about-copy panel">
            <span className="panel-index">01 — PROFILE</span>
            <h3>Turning concepts into working applications.</h3>
            <p>I’m a B.Tech Information Technology graduate from Malla Reddy Engineering College, Hyderabad. My academic and project experience has helped me build a foundation in Python, Django, REST APIs, React.js, relational databases and web development.</p>
            <p>I have worked on application features involving CRUD operations, authentication, database relationships, input validation and frontend-backend integration. I’m continuing to strengthen my skills in Django and full-stack development.</p>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect with me <ArrowUpRight size={16}/></a>
          </article>
          <div className="facts-grid">
            <div className="fact-card"><GraduationCap/><span>Qualification</span><strong>B.Tech · IT</strong></div>
            <div className="fact-card"><Sparkles/><span>Graduation</span><strong>2026</strong></div>
            <div className="fact-card"><Code2/><span>CGPA</span><strong>8.04 / 10</strong></div>
            <div className="fact-card"><MapPin/><span>Location</span><strong>Hyderabad, India</strong></div>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="skills">
        <div className="container">
          <SectionHeading eyebrow="02 / My toolkit" title={<>Technologies I <span>work with.</span></>} text="Tools, languages and concepts I have studied and used in my academic work and projects."/>
          <div className="skills-grid">
            {skillGroups.map((group, index) => <article className="skill-card" key={group.title}>
              <div className="skill-card-top"><span>0{index + 1}</span>{index === 3 ? <Database/> : index === 5 ? <BriefcaseBusiness/> : <Code2/>}</div>
              <h3>{group.title}</h3>
              <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section container" id="projects">
        <SectionHeading eyebrow="03 / Selected work" title={<>Projects with a <span>purpose.</span></>} text="A selection of projects that demonstrate my experience with application development, databases and academic research."/>
        <div className="projects-grid">
          {projects.map(project => <article className={`project-card ${project.featured ? 'featured' : ''}`} key={project.number}>
            <div className="project-card-head"><span className="project-number">{project.number} / PROJECT</span><span className="project-symbol">{project.icon}</span></div>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul>
            <div className="project-bottom">
              <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a className="project-github" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={17}/>{project.githubLabel}<ArrowUpRight size={15}/></a>
            </div>
          </article>)}
        </div>
        <p className="project-footnote">Project repository links open GitHub. Add the direct repository URL for each project in <code>src/data.js</code> before publishing.</p>
      </section>

      <section className="section section-alt" id="education">
        <div className="container">
          <SectionHeading eyebrow="04 / Academic background" title={<>The foundation <span>behind the work.</span></>}/>
          <div className="education-list">
            <article className="education-item"><div className="education-date">2022 — 2026</div><div><span className="education-type">BACHELOR'S DEGREE</span><h3>B.Tech in Information Technology</h3><p>Malla Reddy Engineering College, Hyderabad</p></div><strong className="education-score">8.04 <small>/ 10 CGPA</small></strong></article>
            <article className="education-item"><div className="education-date">INTERMEDIATE</div><div><span className="education-type">TELANGANA STATE BOARD</span><h3>Sri Chaitanya Junior College</h3><p>Intermediate · 925 / 1000</p></div><strong className="education-score">925 <small>/ 1000</small></strong></article>
            <article className="education-item"><div className="education-date">SECONDARY</div><div><span className="education-type">TELANGANA STATE BOARD</span><h3>CMR Model High School</h3><p>Secondary education</p></div><strong className="education-score">10 <small>/ 10 CGPA</small></strong></article>
          </div>
          <div className="events-row">
            <div><span className="education-type">LEARNING & PARTICIPATION</span><h3>Beyond the classroom.</h3></div>
            <div className="event-chip"><Sparkles/><span><strong>IDE Bootcamp</strong><small>Participant · Kerala · February 2025</small></span></div>
            <div className="event-chip"><Sparkles/><span><strong>VISHESH Project Expo</strong><small>Participant · October 2024</small></span></div>
          </div>
        </div>
      </section>

      <section className="section container contact-section" id="contact">
        <div className="contact-panel">
          <div className="contact-main">
            <span className="eyebrow">05 / Let's connect</span>
            <h2>Have an opportunity?<br/><span>Let's build something.</span></h2>
            <p>I’m looking forward to connecting with teams where I can contribute, learn and grow as a software developer.</p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17}/></a>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}><Mail/><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight/></a>
            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone/><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><span><small>LINKEDIN</small>Connect with me</span><ArrowUpRight/></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github/><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight/></a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-inner"><a className="brand" href="#home">jahnavi<span>.</span></a><p>Designed & built with care by Jahnavi Yandrapu.</p><div className="footer-socials"><SocialLink href={profile.github} label="GitHub"><Github/></SocialLink><SocialLink href={profile.linkedin} label="LinkedIn"><Linkedin/></SocialLink></div><span className="copyright">© {new Date().getFullYear()}</span></div>
    </footer>
  </div>;
}

export default App;