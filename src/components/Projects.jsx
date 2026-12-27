import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./projects.css";

function ProjectArtwork({ project }) {
  return (
              <svg className="project-art" viewBox="0 0 240 180" fill="none" stroke="currentColor" strokeWidth="1.5">
                {project.index === "01" ? (
                  <g>
                    <ellipse cx="116" cy="146" rx="80" ry="13" className="art-muted" />
                    <path d="M66 65h100v46c0 24-22 38-50 38s-50-14-50-38V65Z" className="art-fill" />
                    <path d="M166 73h12c31 0 31 40 0 40h-13M82 79h68M98 48c-13-16 13-19 0-35M120 48c-13-16 13-19 0-35M142 48c-13-16 13-19 0-35" />
                  </g>
                ) : project.index === "02" ? (
                  <g>
                    <path d="M66 60h108l13 94H53l13-94Z" className="art-fill" />
                    <path d="M98 70V43a22 22 0 0 1 44 0v27M102 112l12 12 24-26" />
                    <path d="M42 37h22M53 26v22M182 96h22M193 85v22" className="art-muted" />
                    <circle cx="120" cy="112" r="27" className="art-muted" />
                  </g>
                ) : (
                  <g>
                    <path d="M120 58v36M120 94l-57 32M120 94l57 32" className="art-muted" />
                    <circle cx="120" cy="35" r="23" className="art-fill" />
                    <circle cx="53" cy="140" r="23" className="art-fill" />
                    <circle cx="187" cy="140" r="23" className="art-fill" />
                    <circle cx="120" cy="94" r="19" className="art-fill" />
                    <path d="M112 90h16M112 98h16M112 35l5 5 11-11M45 140l5 5 11-11M179 140l5 5 11-11" />
                  </g>
                )}
              </svg>
  );
}

export function ProjectPreview({ project, onOpen, expanded = false }) {
  const art = (
    <>
      <div className="preview-toolbar" aria-hidden="true">
        <span className="preview-dots"><i /><i /><i /></span>
        <span>{new URL(project.url).hostname}</span>
        <span>↗</span>
      </div>
      <div className="preview-stage">
        <div className="preview-orbit" aria-hidden="true" />
        <ProjectArtwork project={project} />
        <div className="preview-caption"><span className="kicker">{project.category}</span><strong>{project.name}</strong></div>
        {!expanded && <span className="preview-open">Explore project <span aria-hidden="true">↗</span></span>}
      </div>
    </>
  );
  return expanded ? <div className="project-preview is-expanded">{art}</div> : (
    <button className="project-preview" type="button" onClick={onOpen} aria-label={`Explore ${project.name}`} aria-haspopup="dialog">{art}</button>
  );
}

export function ProjectCard({ project, onOpen }) {
  return (
    <article className="project rise" id={`project-${project.index}`}>
      <div className="project-copy">
        <p className="kicker">{project.index} — {project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="project-tags" aria-label="Project features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <div className="project-actions">
          <button className="btn btn-ghost" type="button" onClick={onOpen} aria-haspopup="dialog" aria-label={`View ${project.name} details`}>View project <span aria-hidden="true">↗</span></button>
          <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Live site <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <ProjectPreview project={project} onOpen={onOpen} />
    </article>
  );
}

export function ProjectDetails({ project, projects, onSelect, onClose }) {
  const ref = useRef(null);
  const closeRef = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => { ref.current?.scrollTo({ top: 0, behavior: "instant" }); }, [project.index]);
  const position = projects.findIndex(item => item.index === project.index);
  return createPortal(
    <dialog ref={ref} className="project-dialog" aria-labelledby="detail-title" onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose(); } }}>
      <div className="detail-toolbar"><span>SELECTED WORK / {project.index}</span><button ref={closeRef} className="detail-close" type="button" aria-label="Close project details" onClick={onClose}>×</button></div>
      <div className="detail-body">
        <p className="kicker">{project.category}</p>
        <h2 id="detail-title">{project.name}</h2>
        <p className="detail-summary">{project.description}</p>
        <ProjectPreview project={project} expanded />
        <div className="detail-section"><p className="kicker">The experience</p><h3>From an idea to an application.</h3><p>{project.overview}</p></div>
        <div className="detail-features">{project.features.map((feature, index) => <div key={feature}><span>0{index + 1}</span><h4>{feature}</h4></div>)}</div>
        <a className="btn btn-primary detail-launch" href={project.url} target="_blank" rel="noreferrer">Explore the live site <span aria-hidden="true">↗</span></a>
        <div className="detail-pagination"><span>{position + 1} / {projects.length}</span><button type="button" onClick={() => onSelect(projects[(position + 1) % projects.length])}>Next: {projects[(position + 1) % projects.length].name} <span aria-hidden="true">→</span></button></div>
      </div>
    </dialog>, document.body
  );
}
