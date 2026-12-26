"use client";

import { useEffect, useState } from "react";
import { PROJECTS, SITE_SECTIONS, type ProjectItem } from "@/data/portfolio";
import { TopUtilityBar } from "@/components/shell/TopUtilityBar";
import { DraftingRuler } from "@/components/shell/DraftingRuler";
import { CADCursor } from "@/components/shell/CADCursor";
import { AmbientGutterDust } from "@/components/shell/AmbientGutterDust";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutEditorial } from "@/components/sections/AboutEditorial";
import { FeaturedBuildsStack } from "@/components/sections/FeaturedBuildsStack";
import { ProjectArchiveMatrix } from "@/components/sections/ProjectArchiveMatrix";
import { JourneyAndAwards } from "@/components/sections/JourneyAndAwards";
import { StackMatrix } from "@/components/sections/StackMatrix";
import { ContactFinale } from "@/components/sections/ContactFinale";
import { CaseStudyModal } from "@/components/sections/CaseStudyModal";
import { CVPreviewModal } from "@/components/cv/CVPreviewModal";

export function PortfolioApp() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const sec of SITE_SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleInspectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

  return (
    <>
      <CADCursor />
      <AmbientGutterDust />
      <TopUtilityBar activeSection={activeSection} onOpenCV={() => setCvOpen(true)} />
      <DraftingRuler activeSection={activeSection} />

      {/* Main Content Reserves 60px Right Rail on Desktop for ArtCraft-Grade CAD Drafting Ruler */}
      <main id="main-content" className="lg:pr-[60px]">
        <HeroSection
          onInspectProject={handleInspectById}
          onOpenCV={() => setCvOpen(true)}
        />
        <AboutEditorial />
        <FeaturedBuildsStack onSelectProject={setSelectedProject} />
        <ProjectArchiveMatrix onSelectProject={setSelectedProject} />
        <JourneyAndAwards />
        <StackMatrix />
        <ContactFinale onOpenCV={() => setCvOpen(true)} />
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <CVPreviewModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
