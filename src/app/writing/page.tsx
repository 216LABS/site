import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookingLink } from "@/components/BookingLink";
import { publishedWriting } from "@/content/posts";
import { site } from "@/content/site";
import { socialMeta } from "@/lib/meta";

const description =
  "Notes from 216LABS on AI workflow automation for small businesses, and on building AI that doesn't make things up.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/writing" },
  ...socialMeta({ title: "Writing | 216LABS", description, url: `${site.url}/writing` }),
};

export default function WritingIndex() {
  const posts = publishedWriting();
  return (
    <>
      <Header />
      <main id="main">
        <div className="page-head">
          <div className="shell">
            <p className="mono muted">Writing</p>
            <h1 className="display">Field notes.</h1>
            <p style={{ fontSize: "1.2rem", maxWidth: "56ch", margin: "16px 0 0" }}>
              Notes on putting AI into a real workflow, and on building systems that don&apos;t make things up.
            </p>
          </div>
        </div>
        <div className="shell" style={{ paddingBlock: "clamp(32px,6vw,72px)" }}>
          {posts.length ? (
            <ul className="post-list">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/writing/${p.slug}`}>
                    <span className="mono muted">
                      <time dateTime={p.date}>{p.date}</time>
                    </span>
                    <h2 className="display">{p.title}</h2>
                    <p style={{ margin: 0, maxWidth: "62ch" }}>{p.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">
              <p className="mono muted">Nothing published yet</p>
              <p style={{ fontSize: "1.15rem" }}>
                The first posts are in progress: how AI assistants decide which businesses to recommend, and how to check
                whether AI crawlers can read your site at all.
              </p>
              <p>Want to know where your business stands right now?</p>
              <div>
                <BookingLink service="visibility" placement="writing-empty">
                  Ask about AI search visibility
                </BookingLink>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
