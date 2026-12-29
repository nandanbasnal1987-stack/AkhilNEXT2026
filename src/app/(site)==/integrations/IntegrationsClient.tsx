"use client";

import Hero from "@/app/(site)==/integrations/Hero";
import HubDiagram from "@/app/(site)==/integrations/HubDiagram";
import Marquee from "@/app/(site)==/integrations/Marquee";



export default function IntegrationsClient() {
  return (
    // Changed <main> to <div> to prevent nested <main> tags
    <div className="integrations-main">
      <Hero />
      <HubDiagram />
      <Marquee />
    </div>
  );
}