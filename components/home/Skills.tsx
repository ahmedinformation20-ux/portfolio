import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { icons } from "@/lib/icons";
import { projectBySlug, projects, type Project } from "@/lib/projects";
import { sheets, site, skills } from "@/lib/site";
import { Layers } from "./Layers";
import s from "./Skills.module.css";

/** The picture on the page sheet: the first screenshot there is, from any project. */
const shot = projects.flatMap((p) => p.shots)[0];

/** The list scrolls on the left; on the right one web app comes apart into the layers the list talks about. */
export function Skills() {
  return (
    <section id="skills" className={`wrap ${s.skills}`} aria-labelledby="skills-title">
      <h2 id="skills-title">What I work with</h2>
      <Layers
        className={s.split}
        stage={
          <div className={s.scene}>
            <div className={`${s.sheet} ${s.data}`} data-sheet="data">
              <p className={s.tab}>Database</p>
              <ul>
                {sheets.data.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className={`${s.sheet} ${s.api}`} data-sheet="api">
              <p className={s.tab}>API</p>
              <ul>
                {sheets.api.slice(0, 6).map((e) => {
                  const [method, ...path] = e.split(" ");
                  return (
                    <li key={e}>
                      <b>{method}</b> {path.join(" ")}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className={`${s.sheet} ${s.page}`} data-sheet="page">
              {shot ? (
                <Image src={shot.src} width={shot.width} height={shot.height} alt="" sizes="(max-width: 900px) 70vw, 560px" />
              ) : (
                <div className={s.mock}>
                  <p className={s.mockBar}>
                    <span>{site.name}</span>
                    <span>Menu</span>
                  </p>
                  <p className={s.mockTitle}>{site.role}</p>
                  <span className={s.mockLine} />
                  <span className={s.mockLine} />
                  <span className={s.mockLine} />
                </div>
              )}
            </div>
          </div>
        }
      >
        {skills.map((g) => {
          const seen = g.seen.map(projectBySlug).filter((p): p is Project => p !== undefined);
          return (
            <div key={g.title} className={s.group} data-layer={g.sheet}>
              <h3>{g.title}</h3>
              <p className={s.line}>{g.line}</p>
              <ul className={s.tools}>
                {g.tools.map((t) => (
                  <li key={t}>
                    <Icon name={t} className={s.icon} />
                    {icons[t].label}
                  </li>
                ))}
              </ul>
              <p className={`quiet ${s.also}`}>{g.also}</p>
              {seen.length > 0 && (
                <p className={s.seen}>
                  <span className="quiet">See it in </span>
                  {seen.map((p, i) => (
                    <span key={p.slug}>
                      {i > 0 && ", "}
                      <Link href={`/work/${p.slug}`}>{p.title}</Link>
                    </span>
                  ))}
                </p>
              )}
            </div>
          );
        })}
      </Layers>
    </section>
  );
}
