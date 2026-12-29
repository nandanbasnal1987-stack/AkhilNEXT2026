import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import "./page.css";
import Skip from "@/components/new-site/miracle-ris/Skip";
import Notice from "@/components/new-site/miracle-ris/Notice";
import Svg from "@/components/new-site/miracle-ris/Svg";
import Hdr from "@/components/new-site/miracle-ris/Hdr";
import Hero from "@/components/new-site/miracle-ris/Hero";
import Section from "@/components/new-site/miracle-ris/Section";
import Words from "@/components/new-site/miracle-ris/Words";
import Features from "@/components/new-site/miracle-ris/Features";
import Dx from "@/components/new-site/miracle-ris/Dx";
import Intg from "@/components/new-site/miracle-ris/Intg";
import Faqsec from "@/components/new-site/miracle-ris/Faqsec";
import Close2 from "@/components/new-site/miracle-ris/Close2";
import Foot from "@/components/new-site/miracle-ris/Foot";
import Totop from "@/components/new-site/miracle-ris/Totop";

export const metadata = pageMetadata({
  path: "/products/miracle-ris",
  title: "Miracle RIS | Radiology Information System | Akhil Systems",
  description: "Miracle RIS takes every scan from order to signed report on one screen: scheduling, DICOM worklists, PACS and reporting, connected to Miracle HMIS.",
});

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
      <Skip />
      <Notice />
      <Svg />
      <Hdr />
      <main id="main">
        <Hero />
        <Section />
        <Words />
        <Features />
        <Dx />
        <Intg />
        <Faqsec />
        <Close2 />
      </main>
      <Foot />
      <Totop />
      <Script src="/js/miracle-ris.js" strategy="afterInteractive" />
    </>
  );
}
