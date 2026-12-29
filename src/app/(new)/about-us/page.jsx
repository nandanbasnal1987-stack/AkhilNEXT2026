import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import "./page.css";
import Skip from "@/components/new-site/about-us/Skip";
import Nt from "@/components/new-site/about-us/Nt";
import Svg from "@/components/new-site/about-us/Svg";
import Hdr from "@/components/new-site/about-us/Hdr";
import Hero from "@/components/new-site/about-us/Hero";
import Words from "@/components/new-site/about-us/Words";
import AbPath from "@/components/new-site/about-us/AbPath";
import AbStory from "@/components/new-site/about-us/AbStory";
import Values from "@/components/new-site/about-us/Values";
import Life from "@/components/new-site/about-us/Life";
import AbNm from "@/components/new-site/about-us/AbNm";
import Compliance from "@/components/new-site/about-us/Compliance";
import AbJoin from "@/components/new-site/about-us/AbJoin";
import AskDock from "@/components/new-site/about-us/AskDock";
import AskPanel from "@/components/new-site/about-us/AskPanel";
import Ft2 from "@/components/new-site/about-us/Ft2";
import Totop from "@/components/new-site/about-us/Totop";

export const metadata = pageMetadata({
  path: "/about-us",
  title: "About us | Akhil Systems",
  description: "Since 1994, Akhil Systems has built the hospital, clinic, lab and radiology software that more than 600 healthcare providers run on, from Gurgaon.",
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
        <Words />
        <AbPath />
        <AbStory />
        <Values />
        <Life />
        <AbNm />
        <Compliance />
        <AbJoin />
      </main>
      <AskDock />
      <AskPanel />
      <Ft2 />
      <Totop />
      <Script src="/js/about-us.js" strategy="afterInteractive" />
    </>
  );
}
