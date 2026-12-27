import type { Metadata } from "next";
import { breadcrumbNode, pageMetadata, webPageNode } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { W01Hero } from "@/components/sections/work/W01Hero";
import { W02FeaturedExperience } from "@/components/sections/work/W02FeaturedExperience";
import { W03ProjectExplorer } from "@/components/sections/work/W03ProjectExplorer";
import { W04DarkPhilosophy } from "@/components/sections/work/W04DarkPhilosophy";
import { W05ContactCTA } from "@/components/sections/work/W05ContactCTA";
import styles from "@/components/sections/work/Work.module.css";

const title = "Our Work | XR, Simulation & Interactive 3D Projects | AFAQO";
const description =
  "Explore selected immersive technology projects, including industrial visualization, VR environments and interactive simulations developed by the AFAQO team.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/work/",
});

export default function WorkPage() {
  return (
    <div className={styles.workPage}>
      {/* Unified Global Floating Glass Header */}
      <JsonLd
        graph={[
          webPageNode({ type: "CollectionPage", name: title, description, path: "/work/" }),
          breadcrumbNode([{ name: "Home", path: "/" }, { name: "Work", path: "/work/" }]),
        ]}
      />
      <Header />

      {/* Main Page Content */}
      <main id="main-content" tabIndex={-1}>
        {/* W01 — Editorial Hero */}
        <W01Hero />

        {/* W02 — Featured Experience */}
        <W02FeaturedExperience />

        {/* W03 — Project Explorer with Interactive Filters */}
        <W03ProjectExplorer />

        {/* W04 — Dark Philosophy Pause */}
        <W04DarkPhilosophy />

        {/* W05 — Get In Touch Contact Callout */}
        <W05ContactCTA />
      </main>

      {/* Shared Global Corporate Footer */}
      <Footer />
    </div>
  );
}
