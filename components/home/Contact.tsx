import Link from "next/link";
import { Fragment } from "react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import { nav, site } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";
import { StartProject } from "./StartProject";
import s from "./Contact.module.css";

/** Only the links that are filled in lib/site.ts are listed. */
const allWays: { icon: IconName; label: string; text: string; href: string }[] = [
  { icon: "whatsapp", label: "WhatsApp", text: site.phone, href: site.whatsapp },
  { icon: "linkedin", label: "LinkedIn", text: site.name, href: site.linkedin },
  { icon: "github", label: "GitHub", text: site.github.replace(/^https?:\/\/github\.com\//, ""), href: site.github },
  { icon: "telegram", label: "Telegram", text: site.telegram.replace(/^https?:\/\/t\.me\//, "@"), href: site.telegram },
  { icon: "instagram", label: "Instagram", text: site.instagram.replace(/^https?:\/\/instagram\.com\//, "@"), href: site.instagram },
];

const ways = allWays.filter((w) => w.href);

export function Contact() {
  return (
    <div data-tone="night" className={s.contact}>
      <section id="contact" className={`wrap ${s.inner}`} aria-labelledby="contact-title">
        <h2 id="contact-title">Start a project</h2>
        <div className={s.columns}>
          <StartProject />
          <div className={s.direct}>
            <p>{site.contact}</p>
            {site.email && (
              <>
                <a className={s.mail} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <CopyEmail email={site.email} />
              </>
            )}
            {ways.length > 0 && (
              <ul className={s.ways}>
                {ways.map((w) => (
                  <li key={w.label}>
                    <a href={w.href}>
                      <Icon name={w.icon} className={s.icon} />
                      <span>{w.label}</span>
                      <span className="quiet">{w.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
      <footer className={s.foot}>
        <div className={`wrap ${s.end}`}>
          <p className="quiet">
            {site.fullName}, {site.city}
          </p>
          <nav aria-label="Footer">
            {nav.map((n) => (
              <Link key={n.id} href={`/#${n.id}`}>
                {n.label}
              </Link>
            ))}
            {site.cv && (
              <a href={site.cv} download>
                Download CV
              </a>
            )}
          </nav>
        </div>
        {/* The ground rises into these letters (components/land.ts). Without WebGL they are plain text. */}
        <p className={s.word} data-ground-word aria-hidden="true">
          {site.name.split(" ").map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span data-line>{word}</span>
            </Fragment>
          ))}
        </p>
      </footer>
    </div>
  );
}
