import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { postPath, publishedResearch } from "@/content/posts";
import { site } from "@/content/site";
import { socialMeta } from "@/lib/meta";

const description =
  "Deep technical work and experiments from 216LABS that aren't products yet.";

export const metadata: Metadata = {
  title: "Research",
  description,
  alternates: { canonical: "/research" },
  ...socialMeta({ title: "Research | 216LABS", description, url: `${site.url}/research` }),
};

export default function ResearchIndex() {
  const posts = publishedResearch();
  return (
    <>
      <Header />
      <main id="main">
        <div className="page-head">
          <div className="shell">
            <p className="mono muted">Research</p>
            <h1 className="display">Research.</h1>
            <p style={{ fontSize: "1.2rem", maxWidth: "56ch", margin: "16px 0 0" }}>
              Deep technical work and experiments from 216LABS that aren&apos;t products yet.
            </p>
          </div>
        </div>
        <div className="shell" style={{ paddingBlock: "clamp(32px,6vw,72px)" }}>
          {posts.length ? (
            <ul className="post-list">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={postPath(p)}>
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
              <p style={{ fontSize: "1.15rem" }}>The first research pieces are in progress.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
