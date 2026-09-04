"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Github, ExternalLink, UserCheck, Layers, Cpu } from "lucide-react";
import { StudentProject } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

interface ProjectModalProps {
  project: StudentProject | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const { t } = useLanguage();
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/75 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl bg-background border-2 border-foreground/15 rounded-[2.5rem] shadow-2xl flex flex-col lg:flex-row overflow-hidden text-foreground my-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol Close Absolute */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-surface hover:bg-primary hover:text-background text-foreground transition-all shadow-md cursor-pointer border border-foreground/10"
              aria-label="Tutup modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Kolom Kiri: Ilustrasi / Gambar Proyek (Menyerupai mockup visual preview di kiri referensi) */}
            <div className="lg:w-5/12 bg-surface p-6 sm:p-8 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-foreground/10">
              <div className="w-full h-72 sm:h-80 rounded-3xl overflow-hidden border-2 border-foreground/15 shadow-inner relative bg-background">
                <img
                  src={
                    project.image_url ||
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800"
                  }
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-muted font-display font-bold">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-primary" />
                  <span>{project.supervisor}</span>
                </div>
                <span className="px-3 py-1 rounded-full text-primary border ">
                  {project.student_name}
                </span>
              </div>
            </div>

            {/* Kolom Kanan: Detail Step / Fitur Proyek (Menyerupai tata letak daftar list langkah di sebelah kanan referensi) */}
            <div className="lg:w-7/12 p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div>
                  <span className="px-3.5 py-1.5 rounded-full bg-primary text-background font-black text-[11px] uppercase tracking-widest font-mono">
                    {project.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground mt-3 tracking-tight font-display">
                    {project.title}
                  </h2>
                </div>

                {/* List Informasi / Deskripsi ala Step-by-Step Referensi */}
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
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Step */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-2xl bg-secondary/10 text-secondary border border-secondary/20 shrink-0 mt-1">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div className="w-full">
                        <h4 className="text-sm font-extrabold text-foreground font-display">
                          {t("proyek.modalTech")}
                        </h4>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {project.tags.map((tag, idx) => (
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

              {/* Modal Footer / Action Buttons */}
              <div className="pt-6 border-t border-foreground/10 flex items-center justify-end gap-3">
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl bg-surface hover:bg-foreground hover:text-background text-foreground transition-all border border-foreground/15 shadow-sm flex items-center justify-center"
                    title="Repository GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {project.demo_url && (
                  <a
                    href={project.demo_url}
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
  );
};

export default ProjectModal;
