"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import type { TeamMember } from "@/data/team";

type Props = {
  items: TeamMember[];
  className?: string;
};

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 5.79 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21h-4V9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13Zm2.2.5L12 11.2 19.8 6H4.2ZM20 7.4l-7.4 4.9a1 1 0 0 1-1.2 0L4 7.4V18.5c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V7.4Z" />
    </svg>
  );
}

type SocialEntry = { label: string; href?: string; icon: ReactNode };

function socialEntries(member: TeamMember): SocialEntry[] {
  return [
    { label: "GitHub", href: member.links?.github, icon: <GitHubIcon /> },
    { label: "LinkedIn", href: member.links?.linkedin, icon: <LinkedInIcon /> },
    {
      label: "Email",
      href: member.links?.email ? `mailto:${member.links.email}` : undefined,
      icon: <MailIcon />,
    },
  ];
}

const CARD_CSS = `
.team-profile__grid {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 80%;
  gap: 0.875rem;
  overflow-x: auto;
  padding: 0.25rem 0.5rem 1.25rem;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 0.5rem;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.team-profile__grid::-webkit-scrollbar {
  display: none;
}

.team-profile__slot {
  position: relative;
  min-width: 0;
}

.team-profile__standing {
  display: none;
}

.team-profile .card {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  aspect-ratio: 210 / 320;
  scroll-snap-align: center;
  overflow: hidden;
  border-radius: 8px;
  background: #f5f5f5;
  color: #252525;
  line-height: 150%;
  box-shadow: 0 10px 20px rgba(80, 80, 80, 0.2);
  isolation: isolate;
  transition: box-shadow 0.3s ease-in-out;
}

.team-profile .card:hover,
.team-profile .card:focus-within {
  box-shadow: 0 16px 30px rgba(80, 80, 80, 0.28);
}

.team-profile .card-img {
  position: relative;
  flex: 0 0 auto;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: linear-gradient(to bottom, #64f3ff, #6bf08c);
}

.team-profile .card-photo {
  object-fit: cover;
  object-position: center;
  transition: transform 0.4s ease-in-out;
}

.team-profile .card:hover .card-photo,
.team-profile .card:focus-within .card-photo {
  transform: scale(1.05);
}

.team-profile .card-tint {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(245, 245, 245, 0) 82%,
    rgba(245, 245, 245, 0.9) 100%
  );
  pointer-events: none;
}

.team-profile .card-info {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 12px 12px;
  text-align: center;
}

.team-profile .card-text {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}

.team-profile .card-name {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 2.4em;
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: #252525;
}

.team-profile .card-role {
  margin: 0;
  font-size: 11px;
  font-weight: 500;
  color: #4a4a4a;
}

.team-profile .social-media {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  opacity: 0;
  transform: translateY(10px);
  transition: transform 0.35s ease-in-out, opacity 0.35s ease-in-out;
}

.team-profile .card:hover .social-media,
.team-profile .card:focus-within .social-media {
  opacity: 1;
  transform: translateY(0);
}

.team-profile .social-media li {
  display: flex;
}

.team-profile .social-media a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: #252525;
  background: rgba(37, 37, 37, 0.06);
  border-radius: 50%;
  text-decoration: none;
  opacity: 0.8;
  transition: transform 0.2s ease-in-out, opacity 0.2s ease-in-out, background-color 0.2s ease-in-out;
}

.team-profile .social-media a:hover {
  opacity: 1;
  transform: scale(1.12);
  background: rgba(37, 37, 37, 0.12);
}

.team-profile .social-media a:focus-visible {
  opacity: 1;
  outline: 2px solid #252525;
  outline-offset: 2px;
}

.team-profile .social-media__muted {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: #252525;
  background: rgba(37, 37, 37, 0.04);
  border-radius: 50%;
  opacity: 0.28;
}

@media (hover: none) {
  .team-profile .social-media {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 639px) {
  .team-profile .card-name {
    font-size: 16px;
  }
  .team-profile .card-role {
    font-size: 12px;
  }
}

@media (min-width: 640px) {
  .team-profile__grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1.25rem;
    overflow: visible;
    padding: 0;
    scroll-snap-type: none;
  }

  .team-profile .card {
    width: 210px;
    scroll-snap-align: none;
  }
}

@media (min-width: 1024px) {
  .team-profile__grid {
    flex-wrap: nowrap;
    justify-content: center;
    gap: 1rem;
  }

  .team-profile__slot {
    flex: 0 1 210px;
    min-width: 0;
  }

  .team-profile .card {
    width: 100%;
    max-width: 210px;
  }

  .team-profile__standing {
    display: block;
    position: absolute;
    left: -8.75rem;
    top: 50%;
    transform: translateY(-50%);
    width: 7.5rem;
    pointer-events: none;
    user-select: none;
    z-index: 2;
  }

  .team-profile__standing-image {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
    filter: drop-shadow(0 14px 26px rgba(0, 0, 0, 0.42));
  }
}

@media (min-width: 1280px) {
  .team-profile__grid {
    gap: 1.25rem;
  }

  .team-profile__slot {
    flex-basis: 220px;
  }

  .team-profile .card {
    max-width: 220px;
  }

  .team-profile__standing {
    left: -9.5rem;
    width: 8.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .team-profile .card,
  .team-profile .card-photo,
  .team-profile .social-media,
  .team-profile .social-media a {
    transition: none;
  }
}
`;

export default function TeamProfileCards({ items, className = "" }: Props) {
  return (
    <div className={`team-profile ${className}`.trim()}>
      <style>{CARD_CSS}</style>
      <div className="team-profile__grid">
        {items.map((member, index) => {
          const entries = socialEntries(member);
          return (
            <div className="team-profile__slot" key={member.name}>
              {index === 0 && (
                <div className="team-profile__standing" aria-hidden="true">
                  <Image
                    src="/images/team/img/camaleon_parado.png"
                    alt=""
                    width={120}
                    height={180}
                    className="team-profile__standing-image"
                  />
                </div>
              )}
              <article className="card">
              <div className="card-img">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(min-width: 640px) 210px, 80vw"
                  className="card-photo"
                  draggable={false}
                />
                <span className="card-tint" aria-hidden="true" />
              </div>
              <div className="card-info">
                <div className="card-text">
                  <h3 className="card-name">{member.name}</h3>
                  <p className="card-role">{member.role}</p>
                </div>
                <ul className="social-media">
                  {entries.map((entry) => (
                    <li key={entry.label}>
                      {entry.href ? (
                        <a
                          href={entry.href}
                          target={entry.label === "Email" ? undefined : "_blank"}
                          rel={entry.label === "Email" ? undefined : "noreferrer"}
                          aria-label={`${entry.label} de ${member.name}`}
                        >
                          {entry.icon}
                        </a>
                      ) : (
                        <span className="social-media__muted" aria-hidden="true">
                          {entry.icon}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
