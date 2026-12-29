import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import "./page.css";
import Skip from "@/components/new-site/patient-app/Skip";
import Nt from "@/components/new-site/patient-app/Nt";
import Svg from "@/components/new-site/patient-app/Svg";
import Hdr from "@/components/new-site/patient-app/Hdr";
import Hero from "@/components/new-site/patient-app/Hero";
import Start from "@/components/new-site/patient-app/Start";
import Words from "@/components/new-site/patient-app/Words";
import Ai from "@/components/new-site/patient-app/Ai";
import Book from "@/components/new-site/patient-app/Book";
import Manage from "@/components/new-site/patient-app/Manage";
import Faq from "@/components/new-site/patient-app/Faq";
import Download from "@/components/new-site/patient-app/Download";
import AskDock from "@/components/new-site/patient-app/AskDock";
import AskPanel from "@/components/new-site/patient-app/AskPanel";
import Ft2 from "@/components/new-site/patient-app/Ft2";
import Totop from "@/components/new-site/patient-app/Totop";

export const metadata = pageMetadata({
  path: "/products/patient-app",
  title: "Patient App | Your hospital in your pocket | Akhil Systems",
  description: "The Akhil Patient App: sign in with your phone, book in-hospital or video visits, keep your reports, manage family profiles and ask Sarvagya AI about your care.",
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
        <Start />
        <Words />
        <Ai />
        <Book />
        <Manage />
        <Faq />
        <Download />
      </main>
      <AskDock />
      <AskPanel />
      <Ft2 />
      <Totop />
      <Script src="/js/patient-app.js" strategy="afterInteractive" />
    </>
  );
}
