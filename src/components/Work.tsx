import Image from "next/image";
import { displayUrl, work } from "@/content/work";

// Screenshots live in public/work/<id>.webp, 1440x960.
export default function Work() {
  return (
    <section id="work" className="work" aria-label="Products">
      <div className="shell">
        {work.map((p, i) => (
          <article key={p.id} className="work-row">
            <a href={p.url} className="work-link">
              <div className="work-text">
                <h2 className="display work-name">{p.name}</h2>
                <p className="work-line">{p.line}</p>
                <p className="muted work-for">For {p.forWho}</p>
                {p.stage && <p className="work-stage">{p.stage}</p>}
                <p className="work-url">
                  {displayUrl(p.url)}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </p>
              </div>
              <Image
                className="work-shot"
                src={`/work/${p.id}.webp`}
                alt=""
                width={1440}
                height={960}
                sizes="(min-width: 860px) 50vw, 100vw"
                preload={i === 0}
              />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
