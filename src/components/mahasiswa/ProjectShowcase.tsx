"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code2, Github, UserCheck, Loader2 } from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { StudentProject } from "../../types";
import ProjectModal from "./ProjectModal";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUp, staggerContainer, fadeUpSm, VIEWPORT_ONCE } from "../../lib/motion";

export const ProjectShowcase: React.FC = () => {
  const { t } = useLanguage();
  const { data: projects, loading } =
    useSupabaseFetch<StudentProject>("projects");
  const [selectedCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(
    null,
  );

  const filteredProjects =
    selectedCategory === "All"
      ? projects || []
      : (projects || []).filter((p) => p.category === selectedCategory);

  return (
    <section
      id="showcase"
      className="relative overflow-hidden pt-28 sm:pt-36 md:pt-44 pb-16 md:pb-24 scroll-mt-20 sm:scroll-mt-24 md:scroll-mt-28 bg-background transition-colors duration-300 font-display"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight font-display">
            {t("proyek.title")}
          </h2>
          <p className="mt-2 text-xs sm:text-sm md:text-base text-muted max-w-lg font-display leading-relaxed">
            {t("proyek.subtitle")}
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-xs font-semibold text-muted uppercase tracking-widest font-display">
              {t("proyek.loading")}
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-20 rounded-3xl bg-surface border border-border">
            <Code2 className="w-12 h-12 text-muted mx-auto mb-3" />
            <h3 className="text-base font-bold text-foreground font-display">
              {t("proyek.empty")}
            </h3>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && filteredProjects.length > 0 && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj) => (
                <motion.div
                  key={proj.id}
                  layout
                  variants={fadeUpSm}
                  exit={{ opacity: 0, y: 10 }}
                  whileHover={{ y: -5, transition: { duration: 0.22, ease: [0.25, 1, 0.5, 1] } }}
                  onClick={() => setSelectedProject(proj)}
                  className="bg-background rounded-3xl overflow-hidden border border-border/80 hover:border-primary/40 transition-shadow duration-300 flex flex-col cursor-pointer group shadow-sm hover:shadow-xl"
                >
                  {/* Image Header */}
                  <div className="relative h-48 sm:h-52 bg-surface overflow-hidden">
                    <img
                      src={
                        proj.image_url ||
                        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600"
                      }
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-white font-bold text-[10px] uppercase tracking-wider">
                      {proj.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug font-display group-hover:text-primary transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-primary mt-1 font-display">
                      {proj.student_name}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed line-clamp-3 font-display">
                      {proj.description}
                    </p>

                    {/* Tech Tags */}
                    {proj.tags && proj.tags.length > 0 && (
                      <div className="mt-auto pt-4 flex flex-wrap gap-2">
                        {proj.tags.slice(0, 3).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-surface text-foreground border border-border shadow-2xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="px-6 py-4 border-t border-border flex items-center justify-between">
                    <div className="text-xs text-muted flex items-center gap-1.5 font-display">
                      <UserCheck className="w-4 h-4 text-primary" />
                      <span className="truncate max-w-[140px] sm:max-w-[160px]">
                        {proj.supervisor}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {proj.github_url && (
                        <a
                          href={proj.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 text-muted hover:text-primary transition-colors cursor-pointer"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                      {proj.demo_url && (
                        <a
                          href={proj.demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-4 py-2 rounded-xl bg-primary/90 text-white font-bold text-xs hover:bg-primary transition-all cursor-pointer shadow-sm"
                        >
                          {t("proyek.demoBtn")}
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectShowcase;
