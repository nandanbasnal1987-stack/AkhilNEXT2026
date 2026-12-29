import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import "./page.css";
import Skip from "@/components/new-site/home/Skip";
import Nt from "@/components/new-site/home/Nt";
import Svg from "@/components/new-site/home/Svg";
import Hdr from "@/components/new-site/home/Hdr";
import Hero from "@/components/new-site/home/Hero";
import Screens from "@/components/new-site/home/Screens";
import AugastamAi from "@/components/new-site/home/AugastamAi";
import Highlight from "@/components/new-site/home/Highlight";
import Compliance from "@/components/new-site/home/Compliance";
import Products from "@/components/new-site/home/Products";
import Workflow from "@/components/new-site/home/Workflow";
import Words from "@/components/new-site/home/Words";
import Launches from "@/components/new-site/home/Launches";
import Ai from "@/components/new-site/home/Ai";
import Values from "@/components/new-site/home/Values";
import Ppl from "@/components/new-site/home/Ppl";
import Stories from "@/components/new-site/home/Stories";
import Section from "@/components/new-site/home/Section";
import Close2 from "@/components/new-site/home/Close2";
import AskDock from "@/components/new-site/home/AskDock";
import AskPanel from "@/components/new-site/home/AskPanel";
import Ft2 from "@/components/new-site/home/Ft2";
import Totop from "@/components/new-site/home/Totop";

export const metadata = pageMetadata({
  path: "/",
  title: "Akhil Systems | Hospital, clinic and diagnostics software",
  description: "Miracle HIS, Miracle on Cloud, Augastam EMR, Miracle LIS and Miracle RIS: hospital, clinic and diagnostics software on one patient record, used by more than 600 healthcare providers.",
});

export default function Page() {
  return (
    <>
      <Skip />
      <Nt />
      <Svg />
      <Hdr />

      <main id="main">
        <Hero />
        <Screens />
        <AugastamAi />
        <Highlight />
        <Compliance />
        <Products />
        <Workflow />
        <Words />
        <Launches />
        <Ai />
        <Values />
        <Ppl />
        <Stories />
        <Section />
        <Close2 />
      </main>

      <AskDock />
      <AskPanel />
      <Ft2 />
      <Totop />

      <Script
        id="init-header-offset"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: "(function(){var r=document.documentElement;if(!r.classList.contains('intro'))return;var h=document.getElementById('hdr'),n=document.querySelector('.notice');r.style.setProperty('--toph',((h?h.offsetHeight:0)+(n?n.offsetHeight:0))+'px');})();"
        }}
      />
      <Script src="/js/home.js" strategy="afterInteractive" />
    </>
  );
}