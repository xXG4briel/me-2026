"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import PersonalProjectCard from "@/components/ui/PersonalProjectCard";
import { personalProjects } from "@/lib/portfolio-data";

export default function PersonalProjects() {
  return (
    <section
      id="personal-projects"
      data-section="personal-projects"
      className="animate-fade-up anim-delay-3"
    >
      <SectionTitle>Personal Projects</SectionTitle>
      <div className="flex flex-col gap-4">
        {personalProjects.map((project) => (
          <PersonalProjectCard key={project.codeUrl} project={project} />
        ))}
      </div>
    </section>
  );
}
