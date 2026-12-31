import { facts, site } from "@/lib/site";
import { LitText } from "./LitText";
import s from "./About.module.css";

export function About() {
  return (
    <section id="about" className={`wrap section ${s.about}`} aria-labelledby="about-title">
      <h2 id="about-title" className="sr">
        About
      </h2>
      <LitText className={s.statement} text={site.about} />
      <div className={s.lower}>
        <dl className={s.facts}>
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="quiet">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className={`row ${s.actions}`}>
          <a className="btn" href="#contact">
            Get in touch
          </a>
          {site.cv && (
            <a className="btn line" href={site.cv} download>
              Download CV
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
