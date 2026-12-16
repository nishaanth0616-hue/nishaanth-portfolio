import { useState } from "react";
import { contact } from "../../content";

const socials = [
  contact.linkedin
    ? {
        name: "LinkedIn",
        href: contact.linkedin,
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        ),
      }
    : null,
  contact.instagram
    ? {
        name: "Instagram",
        href: contact.instagram,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        ),
      }
    : null,
].filter(Boolean);

export function SocialIcons() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (socials.length === 0) return null;

  return (
    <div className="social-dock">
      <div className="social-dock-gloss" aria-hidden="true" />
      {socials.map((social, index) => {
        const hovered = hoveredIndex === index;
        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`social-item${hovered ? " is-hovered" : ""}`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onFocus={() => setHoveredIndex(index)}
            onBlur={() => setHoveredIndex(null)}
            aria-label={social.name}
          >
            <span className="social-pill" aria-hidden="true" />
            <span className="social-icon">{social.icon}</span>
            <span className="social-bar" aria-hidden="true" />
            <span className="social-tooltip" role="tooltip">
              {social.name}
              <span className="social-tooltip-arrow" aria-hidden="true" />
            </span>
          </a>
        );
      })}
    </div>
  );
}
