import type { Metadata, Viewport } from "next";
import "./apps/hub.css";

const title = "Apps from 216LABS";
const description =
  "Small fun apps from 216LABS. Cooked, Change Jar, Squarely and BillCheck, all coming soon.";
const url = "https://216labs.dev/apps";
const image = "https://216labs.dev/apps/assets/og.png";

// Own document shell. The hub is a static poster page and does not use the
// marketing site's header, dark theme, or share card.
export const metadata: Metadata = {
  metadataBase: new URL("https://216labs.dev"),
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    title,
    description,
    images: [{ url: image, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
  icons: {
    icon: [
      { url: "/apps/assets/mark.svg", type: "image/svg+xml" },
      { url: "/apps/assets/favicon-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apps/assets/apple-touch-icon.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#ECE5DB",
  width: "device-width",
  initialScale: 1,
};

export default function HubLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/apps/assets/barlow-800.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
