import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  CodeXml,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Menu,
  Phone,
  Plus,
  X,
} from "lucide-react";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
} from "./data/portfolio.js";
import IntroSplash from "./components/IntroSplash.jsx";
import DimensionStage from "./components/DimensionStage.jsx";
import PortraitStudio from "./components/PortraitStudio.jsx";
import portraitCutout from "./assets/vansh-profile-cutout.webp";
import InteractiveShowcase from "./components/InteractiveShowcase.jsx";
import ProjectVisual from "./components/ProjectVisual.jsx";
import SkillsEvidence from "./components/SkillsEvidence.jsx";
import ProjectDialog from "./components/ProjectDialog.jsx";
import profilePhoto from "./assets/vansh-profile.jpg";

const featuredProjects = projects.filter((project) => project.featured);
const categories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];
const navItems = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    const handlePointer = (event) => {
      if (!navRef.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 761px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handlePointer);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handlePointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);
  return (
    <header className="site-header" ref={navRef}>
      <div className="container navigation">
        <a
          href="#top"
          className="wordmark"
          aria-label="Vansh Mirani, home"
          onClick={() => setOpen(false)}
        >
          v<span>m</span>
          <i>.</i>
        </a>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a
            className="nav-resume"
            href="/resume.pdf"
            download="Vansh_Mirani_Software_Developer_Resume.pdf"
          >
            Resume <Download size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="icon-button menu-toggle"
            ref={menuRef}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="mobile-nav container"
        hidden={!open}
      >
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </header>
  );
}

function Reveal({ children, className = "", ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add("reveal-pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.remove("reveal-pending");
          observer.disconnect();
        }
      },
      { threshold: 0.06 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} {...props}>
      {children}
    </div>
  );
}

function SectionHeading({ number, label, title, children }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number}</span>
          {label}
        </p>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <article
      className={`project-card${index === 2 ? " project-card-wide" : ""}`}
    >
      <button
        className="project-cover-button"
        type="button"
        aria-label={`Explore ${project.title}`}
        onClick={(event) => onOpen(project, event.currentTarget)}
      >
        <ProjectVisual project={project} />
        <span className="cover-corner" aria-hidden="true">
          <ArrowUpRight size={21} />
        </span>
      </button>
      <div className="project-card-body">
        <div className="project-meta">
          <span>{project.type}</span>
          <span>0{index + 1}</span>
        </div>
        <h3>
          <button
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget)}
          >
            {project.title}
            <ArrowUpRight size={23} aria-hidden="true" />
          </button>
        </h3>
        <p>{project.summary}</p>
        <div className="project-tags">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-card-actions">
          <button
            className="text-link"
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget)}
          >
            Explore project <ArrowRight size={15} aria-hidden="true" />
          </button>
          {project.live && (
            <a
              className="text-link"
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title} live demo`}
            >
              Live site <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects({ onOpen }) {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const filteredProjects = projects.filter(
    (project) => category === "All" || project.category === category,
  );
  return (
    <section id="projects" className="section work-section">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="01"
            label="Selected work"
            title={
              <>
                A few ideas.
                <br />
                <em>Made real.</em>
              </>
            }
          >
            <p className="section-note">
              Useful problems. Thoughtful interfaces.
              <br /> A little bit of me in every build.
            </p>
          </SectionHeading>
        </Reveal>
        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} index={index} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
        <div className="archive-heading">
          <div>
            <span className="small-label">THE REST OF THE COLLECTION</span>
            <p>
              Hackathon builds, side projects, and things I learned along the
              way.
            </p>
          </div>
          <button
            className="button button-outline archive-button"
            type="button"
            aria-expanded={archiveOpen}
            aria-controls="project-archive"
            onClick={() => setArchiveOpen(!archiveOpen)}
          >
            {archiveOpen ? "Close collection" : "All projects"}
            <span className="count-badge">{projects.length}</span>
            {archiveOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Plus size={16} aria-hidden="true" />
            )}
          </button>
        </div>
        <div
          id="project-archive"
          className="project-archive"
          hidden={!archiveOpen}
        >
          <div className="archive-toolbar">
            <div
              className="filter-list"
              role="group"
              aria-label="Filter projects"
            >
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <p role="status" className="results-count">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "project" : "projects"}
            </p>
          </div>
          <div className="archive-list">
            {filteredProjects.map((project) => (
              <button
                className="archive-row"
                key={project.id}
                type="button"
                onClick={(event) => onOpen(project, event.currentTarget)}
              >
                <span className="archive-icon">
                  <Code2 size={19} aria-hidden="true" />
                </span>
                <span className="archive-name">
                  {project.title}
                  <span>{project.summary}</span>
                </span>
                <span className="archive-category">{project.category}</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About({ onOpen }) {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-layout">
          <Reveal className="portrait-layout">
            <PortraitStudio src={portraitCutout} />
          </Reveal>
          <Reveal className="about-copy">
            <SectionHeading
              number="02"
              label="A little about me"
              title={
                <>
                  A curious mind.
                  <br />
                  <em>A builder at heart.</em>
                </>
              }
            />
            <p>
              I'm Vansh, a Computer Science student at Indus University. I enjoy
              taking an everyday problem and turning it into something people
              can actually use.
            </p>
            <p>
              My favourite part is connecting the pieces: a thoughtful
              interface, the logic behind it, and those small details that make
              an experience feel right.
            </p>
            <div className="about-facts">
              <div>
                <span>My focus</span>
                <strong>Full-stack web development</strong>
              </div>
              <div>
                <span>My next chapter</span>
                <strong>Learning with a great team</strong>
              </div>
            </div>
            <div className="about-links">
              <a
                className="text-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <CodeXml size={17} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <BriefcaseBusiness size={17} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal className="skills-evidence-wrap">
          <SkillsEvidence projects={projects} onOpen={onOpen} />
        </Reveal>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="section journey-section">
      <div className="container journey-layout">
        <Reveal>
          <SectionHeading
            number="03"
            label="The journey so far"
            title={
              <>
                Learning.
                <br /> Building.
                <br />
                <em>Repeat.</em>
              </>
            }
          />
          <p className="journey-note">
            The foundations, the practice, and the people I learn from.
          </p>
          <a
            id="resume"
            className="text-link resume-link"
            href="/resume.pdf"
            download="Vansh_Mirani_Software_Developer_Resume.pdf"
          >
            The full story, on paper
            <Download size={16} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="timeline">
          <div className="timeline-entry">
            <span className="timeline-dot">
              <GraduationCap size={19} aria-hidden="true" />
            </span>
            <p className="small-label">{education[0].period} / EDUCATION</p>
            <h3>{education[0].degree}</h3>
            <p className="timeline-place">{education[0].institution}</p>
            <p>{education[0].description}</p>
          </div>
          <div className="timeline-entry">
            <span className="timeline-dot">
              <Code2 size={19} aria-hidden="true" />
            </span>
            <p className="small-label">PRACTICAL EXPERIENCE</p>
            <h3>{experience[0].title}</h3>
            <p className="timeline-place">{experience[0].organization}</p>
            <p>{experience[0].description}</p>
          </div>
          <details className="certification-details" id="certifications">
            <summary>
              Courses & certifications
              <span className="count-badge">{certifications.length}</span>
              <ChevronDown size={17} aria-hidden="true" />
            </summary>
            <ul>
              {certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [copyState, setCopyState] = useState("idle");
  const timerRef = useRef(null);
  const contactOptions = [
    {
      label: "Email",
      description: "Write to me",
      href: `mailto:${profile.email}`,
      icon: Mail,
      ariaLabel: "Email Vansh Mirani",
    },
    {
      label: "WhatsApp",
      description: "Start a conversation",
      href: `https://wa.me/${profile.phone.replace(/\D/g, "")}`,
      icon: MessageCircle,
      ariaLabel: "Chat with Vansh Mirani on WhatsApp",
      external: true,
    },
    {
      label: "LinkedIn",
      description: "Let's connect",
      href: profile.linkedin,
      icon: BriefcaseBusiness,
      ariaLabel: "Connect with Vansh Mirani on LinkedIn",
      external: true,
    },
    {
      label: "GitHub",
      description: "Explore my code",
      href: profile.github,
      icon: CodeXml,
      ariaLabel: "Explore Vansh Mirani on GitHub",
      external: true,
    },
    {
      label: "Call",
      description: "Say hello directly",
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      icon: Phone,
      ariaLabel: "Call Vansh Mirani",
    },
  ];
  useEffect(() => () => window.clearTimeout(timerRef.current), []);
  const copyEmail = async () => {
    window.clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 4500);
  };
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Reveal>
          <div className="contact-top">
            <p className="eyebrow">
              <span>04</span>Have a good idea?
            </p>
            <span className="availability">
              <span />
              Open to opportunities
            </span>
          </div>
          <div className="contact-title-row">
            <h2>
              Let's make
              <br />
              <em>something click.</em>
            </h2>
            <a
              className="contact-orb"
              href={`mailto:${profile.email}`}
              aria-label="Start a conversation by email"
            >
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <nav className="contact-methods" aria-label="Contact options">
            {contactOptions.map(
              ({
                label,
                description,
                href,
                icon: Icon,
                ariaLabel,
                external,
              }) => (
                <a
                  key={label}
                  className={`contact-method contact-method-${label.toLowerCase()}`}
                  href={href}
                  aria-label={ariaLabel}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  <span className="contact-method-top">
                    <span className="contact-method-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="contact-method-arrow"
                      size={17}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="contact-method-copy">
                    <strong>{label}</strong>
                    <span>{description}</span>
                  </span>
                </a>
              ),
            )}
          </nav>
          <div className="contact-bottom">
            <div className="email-group">
              <a className="email-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button
                type="button"
                className="icon-button copy-button"
                aria-label={
                  copyState === "copied" ? "Email copied" : "Copy email address"
                }
                onClick={copyEmail}
              >
                {copyState === "copied" ? (
                  <Check size={18} />
                ) : (
                  <Copy size={18} />
                )}
              </button>
              <span className="copy-status" role="status">
                {copyState === "copied"
                  ? "Copied to clipboard"
                  : copyState === "error"
                    ? "Please select the email to copy it."
                    : ""}
              </span>
            </div>
            <a
              className="text-link phone-link"
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
            >
              {profile.phone}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const [introOpen, setIntroOpen] = useState(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return false;
    try {
      return sessionStorage.getItem("vansh-intro-seen-v1") !== "true";
    } catch {
      return true;
    }
  });
  const closeIntro = () => {
    setIntroOpen(false);
    try {
      sessionStorage.setItem("vansh-intro-seen-v1", "true");
    } catch {
      /* Storage can be unavailable in private sessions. */
    }
  };
  const [selectedProject, setSelectedProject] = useState(null);
  const projectTriggerRef = useRef(null);
  const openProject = (project, trigger) => {
    projectTriggerRef.current = trigger;
    setSelectedProject(project);
  };
  const closeProject = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => projectTriggerRef.current?.focus());
  };
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <section id="top" className="studio-hero">
          <div className="hero-grid-texture" aria-hidden="true" />
          <div className="container">
            <div className="studio-topline">
              <span className="availability">
                <span />
                Open to internships & opportunities
              </span>
            </div>
            <div className="studio-layout">
              <div className="studio-intro">
                <div className="hero-identity">
                  <img src={profilePhoto} width="44" height="44" alt="" />
                  <div>
                    <span>Vansh Mirani</span>
                    <p>Full-stack developer</p>
                  </div>
                  <span className="identity-wave" aria-hidden="true">
                    ✳
                  </span>
                </div>
                <h1>
                  I build things
                  <br />
                  that <em>just click.</em>
                </h1>
                <p className="studio-description">
                  From campus commutes to event check-ins, I turn everyday
                  problems into useful web experiences.
                </p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">
                    Explore my work
                    <ArrowDown size={17} aria-hidden="true" />
                  </a>
                  <a className="button button-outline" href="#contact">
                    Let's talk
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
                <div className="hero-personal-note">
                  <span className="handdrawn-arrow" aria-hidden="true">
                    ↳
                  </span>
                  <span>A little curiosity. A lot of building.</span>
                </div>
              </div>
              <div className="studio-playground">
                <DimensionStage>
                  <InteractiveShowcase
                    projects={featuredProjects}
                    onOpen={openProject}
                  />
                </DimensionStage>
              </div>
            </div>
            <div className="studio-footer">
              <span>
                <MapPin size={13} aria-hidden="true" />
                Ahmedabad, India
              </span>
              <a href="#projects">
                SCROLL TO EXPLORE
                <ArrowDown size={14} aria-hidden="true" />
              </a>
              <div>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
        <Projects onOpen={openProject} />
        <About onOpen={openProject} />
        <Journey />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container">
          <a className="wordmark" href="#top" aria-label="Back to top">
            v<span>m</span>
            <i>.</i>
          </a>
          <p>
            © {new Date().getFullYear()} Vansh Mirani
            <span>Made with intent. Always evolving.</span>
          </p>
          <a className="text-link" href="#top">
            Back to top
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </footer>
      <ProjectDialog project={selectedProject} onClose={closeProject} />
      {introOpen && <IntroSplash onComplete={closeIntro} />}
    </>
  );
}
