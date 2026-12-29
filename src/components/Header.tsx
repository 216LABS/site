import Link from "next/link";
import Logo from "./Logo";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#consulting", label: "Consulting" },
  { href: "/research", label: "Research" },
  { href: "/#book", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="shell">
        <Link href="/" className="logo-link" aria-label="216LABS home">
          <Logo />
        </Link>
        <nav className="nav" aria-label="Primary">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
