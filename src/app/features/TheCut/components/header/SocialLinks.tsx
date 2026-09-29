import { SOCIAL_LINKS } from "@/components/landing/views";
import s from "./Header.module.css";

const GLYPHS: Record<string, string> = {
  linkedin:
    "M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.83-1.73-2.83-1.73 0-2 1.35-2 2.74V21h-4z",
  x: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78zm-1.08 16.16h1.7L7.4 4.75H5.58z",
};

export function SocialLinks() {
  return (
    <span className={s.socials}>
      {SOCIAL_LINKS.map((l) => (
        <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" aria-label={`${l.label} (opens in a new tab)`} title={l.label}>
          {GLYPHS[l.id] ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={GLYPHS[l.id]} />
            </svg>
          ) : (
            l.label
          )}
        </a>
      ))}
    </span>
  );
}
