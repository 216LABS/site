import type { Faq } from "@/content/site";

// Answer-first: each question is an H2 and the direct answer comes first.
// Mirrors the FAQPage JSON-LD.

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <div key={f.id} id={`faq-${f.id}`} className="faq-item">
          <h2 className="faq-q">{f.q}</h2>
          <div className="faq-a">
            <p className="answer">{f.a}</p>
            {f.detail && (
              <ul>
                {f.detail.map((d) => {
                  const [lead, ...rest] = d.split(". ");
                  return (
                    <li key={d}>
                      <strong>{lead}.</strong> {rest.join(". ")}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
