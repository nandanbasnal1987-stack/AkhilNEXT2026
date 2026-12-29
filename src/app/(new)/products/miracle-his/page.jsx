import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import "./page.css";
import Skip from "@/components/new-site/miracle-his/Skip";
import Nt from "@/components/new-site/miracle-his/Nt";
import Svg from "@/components/new-site/miracle-his/Svg";
import Hdr from "@/components/new-site/miracle-his/Hdr";
import Hero from "@/components/new-site/miracle-his/Hero";
import MhCertL from "@/components/new-site/miracle-his/MhCertL";
import Modules from "@/components/new-site/miracle-his/Modules";
import Scale from "@/components/new-site/miracle-his/Scale";
import Unified from "@/components/new-site/miracle-his/Unified";
import Dash from "@/components/new-site/miracle-his/Dash";
import Trust from "@/components/new-site/miracle-his/Trust";
import Compare from "@/components/new-site/miracle-his/Compare";
import Faq from "@/components/new-site/miracle-his/Faq";
import Demo from "@/components/new-site/miracle-his/Demo";
import AskDock from "@/components/new-site/miracle-his/AskDock";
import AskPanel from "@/components/new-site/miracle-his/AskPanel";
import Ft2 from "@/components/new-site/miracle-his/Ft2";
import Totop from "@/components/new-site/miracle-his/Totop";

export const metadata = pageMetadata({
  path: "/products/miracle-his",
  title: "Miracle HIS | Hospital information system for growing hospitals | Akhil Systems",
  description: "Miracle HIS runs OPD, IPD, pharmacy, diagnostics, billing, HR and finance on one platform for corporate hospitals and hospital groups, with live dashboards, ABDM sync and ISO-certified security.",
});

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
      <Skip />
      <Nt />
      <Svg />
      <Hdr />
      <main id="main">
        <Hero />
        <MhCertL />
        <Modules />
        <Scale />
        <Unified />
        <Dash />
        <Trust />
        <Compare />
        <Faq />
        <Demo />
      </main>
      <AskDock />
      <AskPanel />
      <Ft2 />
      <Totop />
      <Script src="/js/miracle-his.js" strategy="afterInteractive" />
    </>
  );
}
