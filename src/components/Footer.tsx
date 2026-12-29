import Link from "next/link";
import { site } from "@/content/site";
import { PhoneLink } from "./BookingLink";
import ThemeToggle from "./ThemeToggle";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p className="muted">
          © {new Date().getFullYear()} 216LABS LLC, {site.city}, {site.regionName}
        </p>
        <nav className="footer-links" aria-label="Footer">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <PhoneLink />
          <a href={site.linkedin} target="_blank" rel="me noopener">
            LinkedIn
          </a>
          <Link href="/writing">Writing</Link>
          <Link href="/research">Research</Link>
          <ThemeToggle />
        </nav>
      </div>
    </footer>
  );
}
