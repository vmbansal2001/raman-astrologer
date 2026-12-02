import type { ReactNode } from "react";
import { socialLinks } from "@/lib/site";

const marks: Record<string, ReactNode> = {
  YouTube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" />
    </>
  ),
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  LinkedIn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7.5 10v7M11.5 17v-7m0 3a3 3 0 0 1 6 0v4" />
      <circle cx="7.5" cy="7" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  Facebook: <path d="M14 21v-9h3l.5-4H14V6c0-1 .5-1.5 1.5-1.5H18V1.2h-3C11.5 1.2 10 3.5 10 6v2H7v4h3v9" />,
};

export function HeroSocials() {
  return (
    <nav className="hero-socials" aria-label="Follow Acharya Raman">
      <span className="hero-socials-label">Follow the practice</span>
      <div className="hero-social-links">
        {Object.keys(marks).map((title) => {
          const link = socialLinks.find((item) => item.title === title);
          if (!link) return null;
          return (
            <a
              key={title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {marks[title]}
              </svg>
              {title}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
