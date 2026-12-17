import { useEffect, useState } from "react";
import { Film } from "./Film";
import { Mark } from "./icons";
import { SocialIcons } from "./components/ui/SocialIcons";
import { useInView } from "./hooks";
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

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--scroll-progress",
        `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`
      );
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0.05, 0.2, 0.45] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("locked", open);
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("locked");
      window.removeEventListener("keydown", onKey);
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
              aria-current={active === item.id ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className={`nav-toggle${open ? " is-open" : ""}`}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <div className="menu">
          {nav.map((item) => (
            <a key={item.id} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <Film
          src="/media/fashion.mp4"
          label="Nishaanth walking in a red blazer"
          className="hero-bg-video"
        />
      </div>
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow reveal d1">Curiosity turns ideas into possibilities.</p>
          <h1 className="reveal d2">
            <span>Not Just Building.</span>
            <span>Creating Possibilities.</span>
          </h1>
          <p className="lede reveal d3">
            Exploring technology, developing solutions and bringing digital ideas to life.
          </p>
          <div className="actions reveal d4">
            <a className="btn btn-primary" href="#work">
              Discover My Work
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
          <a className="scroll-ind" href="#profile">
            <span className="scroll-line" aria-hidden="true" />
            <span>Scroll</span>
          </a>
        </div>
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
          <h2 id="profile-title">More than lines of code.</h2>
          <div className="prose">
            {profile.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <figure className="workspace rise delay">
          <Film
            src="/media/workspace.mp4"
            label="A dark developer workspace with Nishaanth at the computer"
          />
          <figcaption>The workspace</figcaption>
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
          <h2 className="rise">My digital toolkit.</h2>
          <p className="lede rise delay">
            A growing collection of technologies I use to experiment, develop and create.
          </p>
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
      <div className="env-media">
        <Film
          src="/media/screen.mp4"
          label="Dual-screen development setup in a dark room with blue light"
        />
      </div>
      <div className="env-shade" />
      <div className="wrap env-copy">
        <div className="glass rise">
          <p className="kicker">03 — Behind the screen</p>
          <h2 id="screen-title">The space where things take shape.</h2>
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
  const [ref, shown] = useInView(0.16);

  return (
    <section className={`section${shown ? " is-in" : ""}`} id="work" ref={ref}>
      <div className="section-intro">
        <p className="kicker">04 — Selected experiments</p>
        <div className="section-intro-grid">
          <h2 className="rise">Built, tested, experienced.</h2>
          <p className="lede rise delay">
            A collection of applications and experiments that reflect my interests in technology
            and development.
          </p>
        </div>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <article className="project rise" key={project.name}>
            <div className="project-copy">
              <p className="kicker">
                {project.index} — {project.category}
              </p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.url && (
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Live Site <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <div className="project-visual" aria-hidden="true">
              <span>{project.index}</span>
              <strong>{project.name}</strong>
            </div>
          </article>
        ))}
      </div>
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
          <h2>A path made of experiments.</h2>
          <p className="lede">
            I'm Nishaanth, a 2nd-year B.E. CSE student at KPR Institute of Engineering and
            Technology in Coimbatore — building applications, exploring AI, and learning through
            internships, hackathons, and real-world projects.
          </p>
        </div>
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
          <h2>Let's connect.</h2>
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
          {status && <p className="form-status">{status}</p>}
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
        <p>Developer &amp; Technology Enthusiast</p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <Nav />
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
