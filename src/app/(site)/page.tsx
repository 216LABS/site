import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudy";
import Process from "@/components/Process";
import Founders from "@/components/Founders";
import Faq from "@/components/Faq";
import Book from "@/components/Book";
import Footer from "@/components/Footer";
import { homeDescription, site, socialTitle } from "@/content/site";
import { homeJsonLd, jsonLdString } from "@/lib/schema";
import { ogImage } from "@/lib/meta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: socialTitle,
    description: homeDescription,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: homeDescription,
    images: [ogImage],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(homeJsonLd()) }} />
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <CaseStudies />
        <Process />
        <Founders />
        <Faq />
        <Book />
      </main>
      <Footer />
    </>
  );
}
