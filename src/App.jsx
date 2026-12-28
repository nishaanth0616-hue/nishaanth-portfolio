import { useEffect, useRef, useState } from "react";
import { Film } from "./Film";
import { ProjectCard, ProjectDetails } from "./components/Projects";
import { Mark } from "./icons";
import { SocialIcons } from "./components/ui/SocialIcons";
import {
  useActiveSection,
  useInView,
  useInteractivePointer,
  useScrollAnimations,
} from "./hooks";
import {
  categories,
  contact,
  journey,
  nav,
  profile,
  projects,
  statements,
} from "./content";

const signals = ["Python", "SQL", "Web", "AI"];

const sectionIds = ["home", "profile", "expertise", "screen", "work", "journey", "contact"];

function AnimatedHeading({ children, ...props }) {
  return (
    <h2 className="section-heading" {...props}>
      <span className="sr">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((word, index) => (
          <span key={`${word}-${index}`}>
            {index > 0 && " "}
            <span className="heading-word">
              <span style={{ "--word-index": index }}>{word}</span>
            </span>
          </span>
        ))}
      </span>
    </h2>
  );
}

function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const navActive = active === "screen" ? "expertise" : active;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("locked", open);
    if (!open) return;
    const background = [...document.querySelectorAll("main, footer")];
    background.forEach((node) => { node.inert = true; });
    menuRef.current?.querySelector("a")?.focus({ preventScroll: true });
    const desktop = window.matchMedia("(min-width: 981px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
      }
      if (event.key !== "Tab") return;
      const last = menuRef.current?.querySelector("a:last-child");
      if (event.shiftKey && document.activeElement === toggleRef.current) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.classList.remove("locked");
      background.forEach((node) => { node.inert = false; });
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled || open ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <a className="skip" href="#profile">
        Skip to content
      </a>
      <div className="wrap nav-bar">
        <a className="logo" href="#home" onClick={close}>
          NISHAANTH
        </a>
        <nav className="nav-links" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={navActive === item.id ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          ref={toggleRef}
          className={`nav-toggle${open ? " is-open" : ""}`}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <nav className="menu" id="mobile-menu" aria-label="Mobile" ref={menuRef}>
          {nav.map((item) => (
            <a key={item.id} href={item.href} onClick={close}
              aria-current={navActive === item.id ? "page" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <Film
          src={`${import.meta.env.BASE_URL}media/fashion.mp4`}
          label="Nishaanth walking in a red blazer"
          className="hero-bg-video"
        />
      </div>
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow reveal d1">
  Web Developer & Full Stack Developer in Coimbatore
</p>
<h1 className="reveal d2">
  <span>Not Just Building.</span>
  <span>Creating Possibilities.</span>
</h1>
<p className="lede reveal d3">
  I'm Nishaanth Gokulakrishnan (Nishaanth G), a Web Developer and Full Stack Developer
  based in Coimbatore, Tamil Nadu, India. I build modern
  websites, scalable web applications and innovative digital solutions.
</p>
          <div className="actions reveal d4">
            <a className="btn btn-primary" href="#work">
              Discover My Work <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-ghost" href="#contact">
              Let's Connect
            </a>
          </div>
          <ul className="signals reveal d5">
            {signals.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="hero-caption" aria-hidden="true">
        <span>Developer &amp; technology enthusiast</span>
        <span>Based in Coimbatore, India</span>
      </div>
    </section>
  );
}

function Profile() {
  const [ref, shown] = useInView();

  return (
    <section className={`section${shown ? " is-in" : ""}`} id="profile" ref={ref} aria-labelledby="profile-title">
      <div className="profile-grid">
        <div className="rise">
          <p className="kicker">01 — The Person</p>
          <AnimatedHeading id="profile-title">About Nishaanth Gokulakrishnan.</AnimatedHeading>
          <div className="prose">
            {profile.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <figure className="workspace rise delay">
          <Film
            src={`${import.meta.env.BASE_URL}media/workspace.mp4`}
            label="A dark developer workspace with Nishaanth at the computer"
          />
          <figcaption><span className="status-dot" /> The workspace <span className="frame-label">01 / IN FOCUS</span></figcaption>
        </figure>
      </div>
        <div className="statements">
        {statements.map((item) => (
          <article className="rise" key={item.index}>
            <p className="kicker">{item.index}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Expertise() {
  const [ref, shown] = useInView(0.05);

  return (
    <section className={`section${shown ? " is-in" : ""}`} id="expertise" ref={ref}>
      <div className="section-intro">
        <p className="kicker">02 — What I work with</p>
        <div className="section-intro-grid">
          <AnimatedHeading>My digital toolkit.</AnimatedHeading>
          <p className="lede rise delay">
            A growing collection of technologies I use to experiment, develop and create.
          </p>
        </div>
        <div className="toolkit-progress" aria-hidden="true">
          <span />
        </div>
      </div>
      <div className="toolkit">
        {categories.map((category) => (
          <div className="toolkit-row rise" key={category.name}>
            <h3>{category.name}</h3>
            <div className="tech-grid">
              {category.items.map((item) => (
                <article className="tech" key={item.id}>
                  <Mark id={item.id} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Environment() {
  const [ref, shown] = useInView(0.2);

  return (
    <section
      className={`environment${shown ? " is-in" : ""}`}
      id="screen"
      ref={ref}
      aria-labelledby="screen-title"
    >
      <div className="screen-aperture" aria-hidden="true">
        <div className="env-media">
          <Film
            src={`${import.meta.env.BASE_URL}media/screen.mp4`}
            label="Dual-screen development setup in a dark room with blue light"
          />
        </div>
        <div className="env-shade" />
      </div>
      <div className="wrap env-copy">
        <div className="glass rise">
          <p className="kicker">03 — Behind the screen</p>
          <AnimatedHeading id="screen-title">The space where things take shape.</AnimatedHeading>
          <p>
            An idea, a screen, a few lines of code and countless possibilities. This is where
            experimentation turns into something real.
          </p>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const [selected, setSelected] = useState(null);
  const [ref, shown] = useInView(0.16);

  return (
    <section className={`section${shown ? " is-in" : ""}`} id="work" ref={ref}>
      <div className="section-intro">
        <p className="kicker">04 — Selected experiments</p>
        <div className="section-intro-grid">
          <AnimatedHeading>Built, tested, experienced.</AnimatedHeading>
          <p className="lede rise delay">
            Explore my web development projects, full stack applications and technology
            experiments.
          </p>
        </div>
        <div className="work-index">
          <span>{String(projects.length).padStart(2, "0")} projects / Ideas in action</span>
          <nav aria-label="Selected projects">
            {projects.map((project) => (
              <a key={project.index} href={`#project-${project.index}`} aria-label={`View ${project.name}`}>
                {project.index}<span aria-hidden="true"> ↘</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.index} project={project} onOpen={() => setSelected(project)} />
        ))}
      </div>
      {selected && <ProjectDetails project={selected} projects={projects} onSelect={setSelected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function Journey() {
  const [ref, shown] = useInView();

  return (
    <section className={`section${shown ? " is-in" : ""}`} id="journey" ref={ref}>
      <div className="journey-grid">
        <div className="rise">
          <p className="kicker">05 — Journey</p>
          <AnimatedHeading>A path made of experiments.</AnimatedHeading>
          <p className="lede">
            I'm Nishaanth G, a 2nd-year B.E. CSE student at KPR Institute of Engineering and
            Technology in Coimbatore — pursuing web and full stack development, exploring AI, and learning through
            internships, hackathons, and real-world projects.
          </p>
        </div>
        <div className="chapters-wrap">
          <span className="timeline-track" aria-hidden="true">
            <span className="timeline-fill" />
          </span>
          <ol className="chapters">
            {journey.map((chapter) => (
              <li className="rise" key={chapter.index}>
                <span>{chapter.index}</span>
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, shown] = useInView();
  const [status, setStatus] = useState("");

  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (contact.email) {
      const subject = encodeURIComponent(`Note from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus("Your mail app should open with this note.");
      return;
    }

    setStatus("This page doesn't have an inbox connected yet, so the note was not sent.");
  }

  const links = [
    contact.email ? { href: `mailto:${contact.email}`, label: contact.email } : null,
    contact.phone ? { href: `tel:${contact.phone}`, label: contact.phone } : null,
  ].filter(Boolean);

  return (
    <section className={`section contact${shown ? " is-in" : ""}`} id="contact" ref={ref}>
      <div className="contact-grid">
        <div className="rise">
          <p className="kicker">06 — Contact</p>
          <AnimatedHeading>Let's connect.</AnimatedHeading>
          <p className="lede">Curiosity drives me. Code brings it to life.</p>
          <p className="quiet">
            Have an idea, a question, or something you want to build? Send a note.
          </p>
          {links.length > 0 && (
            <ul className="contact-links">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          )}
          <div className="contact-socials">
            <SocialIcons />
          </div>
        </div>
        <form className="note rise delay" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required maxLength="80" />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength="120" />
          </label>
          <label>
            Message
            <textarea name="message" required rows="5" maxLength="2000" />
          </label>
          <button className="btn btn-primary" type="submit">
            Send a note
          </button>
          {status && <p className="form-status" role="status">{status}</p>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <a className="logo" href="#home">
          NISHAANTH
        </a>
        <p>Nishaanth Gokulakrishnan | Web &amp; Full Stack Developer</p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}

export default function App() {
  const active = useActiveSection(sectionIds);
  useScrollAnimations();
  useInteractivePointer();

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <Nav active={active} />
      <main>
        <Hero />
        <div className="wrap">
          <Profile />
          <Expertise />
        </div>
        <Environment />
        <div className="wrap">
          <Work />
          <Journey />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
