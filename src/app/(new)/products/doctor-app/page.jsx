import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import "./page.css";
import Skip from "@/components/new-site/doctor-app/Skip";
import Nt from "@/components/new-site/doctor-app/Nt";
import Svg from "@/components/new-site/doctor-app/Svg";
import Hdr from "@/components/new-site/doctor-app/Hdr";
import Hero from "@/components/new-site/doctor-app/Hero";
import Dash from "@/components/new-site/doctor-app/Dash";
import Words from "@/components/new-site/doctor-app/Words";
import Records from "@/components/new-site/doctor-app/Records";
import Consult from "@/components/new-site/doctor-app/Consult";
import Reviews from "@/components/new-site/doctor-app/Reviews";
import Download from "@/components/new-site/doctor-app/Download";
import AskDock from "@/components/new-site/doctor-app/AskDock";
import AskPanel from "@/components/new-site/doctor-app/AskPanel";
import Ft2 from "@/components/new-site/doctor-app/Ft2";
import Totop from "@/components/new-site/doctor-app/Totop";

export const metadata = pageMetadata({
  path: "/products/doctor-app",
  title: "Doctor App | Your practice, one tap away | Akhil Systems",
  description: "The Akhil Doctor App puts your OPD dashboard, appointments, today's schedule, patient documents, discharge summaries and video or chat consults on your phone.",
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
        <Dash />
        <Words />
        <Records />
        <Consult />
        <Reviews />
        <Download />
      </main>
      <AskDock />
      <AskPanel />
      <Ft2 />
      <Totop />
      <Script src="/js/doctor-app.js" strategy="afterInteractive" />
    </>
  );
}
