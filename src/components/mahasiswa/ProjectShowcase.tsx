"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Loader2,
  ArrowUpRight,
  X,
  Github,
  ExternalLink,
  UserCheck,
  Layers,
  Cpu,
} from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { StudentProject } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import {
  fadeUp,
  staggerContainer,
  fadeUpSm,
  VIEWPORT_ONCE,
} from "../../lib/motion";

export const ProjectShowcase: React.FC = () => {
  const { t } = useLanguage();
  const { data: projects, loading } =
    useSupabaseFetch<StudentProject>("projects");
  const [selectedCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(
    null,
  );

  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects || []
      : (projects || []).filter((p) => p.category === selectedCategory);

  const cardBgColors = [
    "bg-[#dbeafe]",
    "bg-[#fef9c3]",
    "bg-[#ede9fe]",
    "bg-[#ffedd5]",
    "bg-[#dcfce7]",
  ];

  return (
    <section
      id="showcase"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 md:pb-24 bg-background transition-colors duration-300 font-display scroll-mt-32"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col gap-10">
          {/* Top Section: Judul & Subtitle di Atas */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-foreground/10"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight font-display leading-[1.1] max-w-xl">
              {t("proyek.title")}
            </h2>
            <p className="text-xs sm:text-sm text-muted font-display leading-relaxed max-w-md">
              {t("proyek.subtitle")}
            </p>
          </motion.div>

          {/* Bottom Section: Cards Grid */}
          <div className="w-full">
            {/* Loading State */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 className="w-7 h-7 text-primary animate-spin" />
                <p className="text-xs font-semibold text-muted uppercase tracking-widest font-display">
                  {t("proyek.loading")}
                </p>
              </div>
            )}

            {/* Empty State */}
            {!loading && filteredProjects.length === 0 && (
              <div className="text-center py-16 rounded-3xl bg-surface border border-border">
                <Code2 className="w-10 h-10 text-muted mx-auto mb-3" />
                <h3 className="text-sm font-bold text-foreground font-display">
                  {t("proyek.empty")}
                </h3>
              </div>
            )}

            {/* Projects Grid Container */}
            {!loading && filteredProjects.length > 0 && (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((proj, idx) => {
                    const randomBg = cardBgColors[idx % cardBgColors.length];
                    const isExpanded = expandedCardId === proj.id;

                    return (
                      <motion.div
                        key={proj.id}
                        layout
                        variants={fadeUpSm}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        onClick={() =>
                          setExpandedCardId(isExpanded ? null : proj.id)
                        }
                        className="bg-surface rounded-3xl p-5 sm:p-6 border-2 border-foreground/15 shadow-sm hover:shadow-lg hover:border-primary transition-all duration-300 flex flex-col justify-between cursor-pointer group"
                      >
                        <div>
                          {/* Top Meta Tag & Icon Tombol Modal */}
                          <div className="flex items-center justify-between mb-4">
                            <span className="px-3 py-1 rounded-full bg-background border border-foreground/15 text-foreground font-bold text-[11px] shadow-2xs">
                              {proj.category}
                            </span>
                            <div
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(proj);
                              }}
                              className="w-8 h-8 rounded-full bg-background border border-foreground/15 flex items-center justify-center group-hover:bg-primary group-hover:text-background group-hover:border-primary transition-all shadow-2xs"
                              title={t("proyek.detailTitle")}
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </div>
                          </div>

                          {/* Title & Student Name */}
                          <div className="mb-4 space-y-1">
                            <h3 className="text-base sm:text-lg font-extrabold text-foreground leading-snug font-display group-hover:text-primary transition-colors">
                              {proj.title}
                            </h3>
                            <p className="text-xs font-bold text-primary">
                              {proj.student_name}
                            </p>
                          </div>

                          {/* Transisi Animasi Deskripsi Ketika Card Diklik/Di-expand */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{
                                  duration: 0.3,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="overflow-hidden space-y-2 pb-4 text-xs text-muted leading-relaxed font-display"
                              >
                                <p>{proj.description}</p>
                                {proj.tags && proj.tags.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5 pt-2">
                                    {proj.tags.map((tag, tIdx) => (
                                      <span
                                        key={tIdx}
                                        className="px-2 py-0.5 rounded bg-background text-foreground text-[10px] font-semibold border border-foreground/10"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Bottom Image / Illustration Box */}
                        <div className="space-y-3">
                          <div
                            className={`w-full h-32 sm:h-36 rounded-2xl overflow-hidden border border-foreground/15 relative ${randomBg} flex items-center justify-center`}
                          >
                            <img
                              src={
                                proj.image_url ||
                                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600"
                              }
                              alt={proj.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 mix-blend-multiply opacity-90"
                            />
                          </div>

                          <div className="flex items-center justify-between text-[11px] font-bold text-muted pt-1">
                            <span>{proj.supervisor}</span>
                            <span className="text-primary underline underline-offset-4 font-mono">
                              {isExpanded ? t("proyek.closeBtn") : t("proyek.summaryBtn")}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Inline Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/75 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl bg-background border-2 border-foreground/15 rounded-[2.5rem] shadow-2xl flex flex-col lg:flex-row overflow-hidden text-foreground my-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-surface hover:bg-primary hover:text-background text-foreground transition-all shadow-md cursor-pointer border border-foreground/10"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="lg:w-5/12 bg-surface p-6 sm:p-8 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-foreground/10">
                <div className="w-full h-72 sm:h-80 rounded-3xl overflow-hidden border-2 border-foreground/15 shadow-inner relative bg-background">
                  <img
                    src={
                      selectedProject.image_url ||
                      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800"
                    }
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="mt-6 flex items-center justify-between text-xs text-muted font-display font-bold">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-primary" />
                    <span>{selectedProject.supervisor}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {selectedProject.student_name}
                  </span>
                </div>
              </div>

              <div className="lg:w-7/12 p-8 sm:p-10 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <div>
                    <span className="px-3.5 py-1.5 rounded-full bg-primary text-background font-black text-[11px] uppercase tracking-widest font-mono">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-foreground mt-3 tracking-tight font-display">
                      {selectedProject.title}
                    </h2>
                  </div>

                  <div className="space-y-5 pt-2">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-2xl bg-primary/10 text-primary border border-primary/20 shrink-0 mt-1">
                        <Layers className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-foreground font-display">
                          {t("proyek.modalTitle")}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted leading-relaxed font-display mt-1">
                          {selectedProject.description}
                        </p>
                      </div>
                    </div>

                    {selectedProject.tags &&
                      selectedProject.tags.length > 0 && (
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-2xl bg-secondary/10 text-secondary border border-secondary/20 shrink-0 mt-1">
                            <Cpu className="w-5 h-5" />
                          </div>
                          <div className="w-full">
                            <h4 className="text-sm font-extrabold text-foreground font-display">
                              {t("proyek.modalTech")}
                            </h4>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {selectedProject.tags.map((tag, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 rounded-lg bg-surface text-foreground text-xs font-bold border border-foreground/10 shadow-2xs"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                  </div>
                </div>

                <div className="pt-6 border-t border-foreground/10 flex items-center justify-end gap-3">
                  {selectedProject.github_url && (
                    <a
                      href={selectedProject.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-2xl bg-surface hover:bg-foreground hover:text-background text-foreground transition-all border border-foreground/15 shadow-sm flex items-center justify-center"
                      title="Repository GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {selectedProject.demo_url && (
                    <a
                      href={selectedProject.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-2xl bg-primary text-background font-black text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-lg flex items-center gap-2 font-display"
                    >
                      <span>{t("proyek.modalDemo")}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectShowcase;
