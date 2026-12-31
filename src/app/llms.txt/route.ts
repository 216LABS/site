import { stageLine, work } from "@/content/work";
import { consultingSummary, faqs, founders, outOfScope, process, services, site } from "@/content/site";
import { sitePages } from "@/content/pages";
import { postPath, publishedResearch, publishedWriting } from "@/content/posts";

export const dynamic = "force-static";

// /llms.txt: a plain-text map of the site for language models, generated from
// the same content the page renders. Format follows llmstxt.org.
export function GET() {
  const posts = publishedWriting();
  const research = publishedResearch();
  const body = `# ${site.name}

> ${site.description}

Founded by Sam Filipiak, a software engineer. 216LABS designs, builds and ships software with AI-assisted engineering: Sam directs the architecture and product, and AI agents do much of the implementation. ${consultingSummary} The consulting side is taking on its first client projects. There are no past client results to cite. ${outOfScope} No street address is published.

- Location: ${site.city}, ${site.region}, ${site.country}. In the Cleveland area. Meets Cleveland-area clients in person and works remotely with businesses across the US.
- Phone: ${site.phone}
- Email: ${site.email}
${site.bookingUrl ? `- Book a call: ${site.bookingUrl}\n` : ""}- Consulting pricing: not published; depends on the project.

## Products

${work.map((p) => `- [${p.name}](${p.url}): ${p.line} For ${p.forWho}.${stageLine(p)}`).join("\n")}

## Consulting pages

${sitePages.map((p) => `- [${p.h1}](${site.url}${p.path}): ${p.summary}`).join("\n")}

## Consulting services

${services
  .map(
    (s) =>
      `- [${s.name}](${site.url}${s.href ?? `/#${s.id}`}): ${s.outcome} ${s.subtitle ? `${s.subtitle} ` : ""}${s.detail}${s.forWho ? ` For: ${s.forWho}` : ""}`,
  )
  .join("\n")}

## How a project runs

${process.map((p) => `- ${p.when}: ${p.title}. ${p.body}`).join("\n")}

## FAQ

${faqs.map((f) => `- [${f.q}](${site.url}/ai-consulting-cleveland#faq-${f.id}): ${f.a}`).join("\n")}

## People

${founders.map((f) => `- ${f.name}, ${f.role} (${f.email}): ${f.bio.join(" ")}`).join("\n")}

## Writing

${posts.length ? posts.map((p) => `- [${p.title}](${site.url}${postPath(p)}): ${p.summary}`).join("\n") : `- [Writing index](${site.url}/writing): technical notes on AI search visibility. No posts published yet.`}

## Research

${research.length ? research.map((p) => `- [${p.title}](${site.url}${postPath(p)}): ${p.summary}`).join("\n") : `- [Research index](${site.url}/research): deep technical work and experiments from 216LABS.`}

## Optional

- [LinkedIn: Sam Filipiak](${site.linkedin})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
