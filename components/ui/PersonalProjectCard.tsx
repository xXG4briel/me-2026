"use client";

import Image from "next/image";
import { ArrowUpRight, Code } from "lucide-react";
import CopyContextButton from "./CopyContextButton";
import TechTag from "./TechTag";
import { useLanguage } from "@/lib/i18n";
import { ui, type PersonalProject } from "@/lib/portfolio-data";

const actionClass =
  "inline-flex items-center justify-center gap-2 px-3 py-2 text-xs text-primary border border-subtle rounded hover:border-secondary hover:bg-surface transition-colors duration-200 cursor-none";

export default function PersonalProjectCard({ project }: { project: PersonalProject }) {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <article className="border border-subtle rounded-md overflow-hidden hover:border-secondary transition-colors duration-200">
      <Image
        src={project.image}
        alt={project.imageAlt[lang]}
        className="aspect-video w-full object-cover"
      />
      <div className="p-5">
        <h3 className="text-sm font-medium text-primary mb-2">{project.title}</h3>
        <p className="text-sm text-secondary leading-relaxed mb-4">
          {project.description[lang]}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <TechTag key={tag}>{tag}</TechTag>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={actionClass}
          >
            <Code size={14} aria-hidden="true" />
            {t.viewCode}
          </a>
          <a
            href={project.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={actionClass}
          >
            <ArrowUpRight size={14} aria-hidden="true" />
            {t.viewSite}
          </a>
          <CopyContextButton text={project.llmContext[lang]} className={actionClass} />
        </div>
      </div>
    </article>
  );
}
