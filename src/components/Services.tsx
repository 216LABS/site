import Link from "next/link";
import { paths, services, type ServiceId } from "@/content/site";
import { BookingLink } from "./BookingLink";
import AskConsole from "./AskConsole";
import DemoDrawer from "./DemoDrawer";
import SectionHead from "./SectionHead";
import VoiceDemo from "./VoiceDemo";

// Live demos rendered inside their service. `ids` are the hashes that open them.
const demos: Partial<Record<ServiceId, { ids: string[]; label: string; body: React.ReactNode }>> = {
  voice: { ids: ["voice"], label: "Talk to the demo", body: <VoiceDemo /> },
  chatbot: { ids: ["chatbot", "ask"], label: "Ask the demo", body: <AskConsole /> },
};

export default function Services() {
  return (
    <section id="consulting" className="section" aria-labelledby="consulting-title">
      {/* Older links pointed at these sections of the homepage. */}
      <span id="services" aria-hidden="true" />
      <span id="next" aria-hidden="true" />
      <span id="faq" aria-hidden="true" />
      <div className="shell section-grid">
        <SectionHead id="consulting-title" title="AI work for your business.">
          <p>If AI is the right fix, I build it and keep it running. If it isn&apos;t, I&apos;ll say so.</p>
          <ul className="head-links">
            <li>
              <Link href={paths.automation}>AI workflow automation</Link>
            </li>
            <li>
              <Link href={paths.voice}>After-hours phone agents</Link>
            </li>
            <li>
              <Link href={paths.consulting}>Consulting in Cleveland, and common questions</Link>
            </li>
          </ul>
        </SectionHead>

        <div className="svc-list">
          {services.map((s) => {
            const demo = demos[s.id];
            return (
              <article key={s.id} id={s.id} className="svc" aria-labelledby={`${s.id}-name`}>
                {/* Keeps old /#ask links landing on the chatbot. */}
                {s.id === "chatbot" && <span id="ask" aria-hidden="true" />}
                <h3 id={`${s.id}-name`} className="display svc-name">
                  {s.name}
                </h3>
                <p className="svc-outcome">{s.outcome}</p>
                <p className="svc-detail">{s.detail}</p>
                {demo && (
                  <DemoDrawer ids={demo.ids} label={demo.label}>
                    {demo.body}
                  </DemoDrawer>
                )}
                <p className="svc-more">
                  <BookingLink service={s.id} placement={`service-${s.id}`} className="link">
                    Talk about this
                  </BookingLink>
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
