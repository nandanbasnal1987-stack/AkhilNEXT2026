import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import "./page.css";
import Skip from "@/components/new-site/augastam-his/Skip";
import Nt from "@/components/new-site/augastam-his/Nt";
import Svg from "@/components/new-site/augastam-his/Svg";
import Hdr from "@/components/new-site/augastam-his/Hdr";
import Pbar from "@/components/new-site/augastam-his/Pbar";
import Hero from "@/components/new-site/augastam-his/Hero";
import AgCl from "@/components/new-site/augastam-his/AgCl";
import Impact from "@/components/new-site/augastam-his/Impact";
import How from "@/components/new-site/augastam-his/How";
import AugAi from "@/components/new-site/augastam-his/AugAi";
import Says from "@/components/new-site/augastam-his/Says";
import Features from "@/components/new-site/augastam-his/Features";
import Faq from "@/components/new-site/augastam-his/Faq";
import Demo from "@/components/new-site/augastam-his/Demo";
import AskDock from "@/components/new-site/augastam-his/AskDock";
import AskPanel from "@/components/new-site/augastam-his/AskPanel";
import Ft2 from "@/components/new-site/augastam-his/Ft2";
import Totop from "@/components/new-site/augastam-his/Totop";

export const metadata = pageMetadata({
  path: "/products/augastam-his",
  title: "Augastam HIS | One platform for every care setting | Akhil Systems",
  description: "Augastam HIS, formerly Augastam EMR, runs clinics, hospitals and hospital networks on one patient record, with AI notes, OT, nursing, emergency and revenue cycle built in.",
});

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
      <Skip />
      <Nt />
      <Svg />
      <Hdr />
      <Pbar />
      <main id="main">
        <Hero />
        <AgCl />
        <Impact />
        <How />
        <AugAi />
        <Says />
        <Features />
        <Faq />
        <Demo />
      </main>
      <AskDock />
      <AskPanel />
      <Ft2 />
      <Totop />
      <Script src="/js/augastam-his.js" strategy="afterInteractive" />
    </>
  );
}
