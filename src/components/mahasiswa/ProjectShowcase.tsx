"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code2, ExternalLink, Github, UserCheck, Loader2 } from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { StudentProject } from "../../types";
import ProjectModal from "./ProjectModal";

export const ProjectShowcase: React.FC = () => {
  const { data: projects, loading } =
    useSupabaseFetch<StudentProject>("projects");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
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
      className="py-16 md:py-24 bg-background transition-colors duration-200"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header Section */}
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            Student Project Showcase
          </h2>
          <p className="mt-2 text-muted max-w-lg">
            Kumpulan karya inovatif mahasiswa Teknik Informatika.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <Loader2 className="w-8 h-8 text-primary/90 animate-spin" />
            <p className="text-xs font-semibold text-muted uppercase tracking-widest">
              Memuat Proyek...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-20 rounded-2xl bg-surface border border-slate-100">
            <Code2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-foreground">
              Belum ada proyek
            </h3>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj) => (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedProject(proj)}
                  className="bg-background rounded-2xl overflow-hidden border border-border hover:border-[#800000]/30 transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* Image Header */}
                  <div className="relative h-48 bg-surface overflow-hidden">
                    <img
                      src={
                        proj.image_url ||
                        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600"
                      }
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary/90 text-white font-semibold text-[10px] uppercase tracking-wider">
                      {proj.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-foreground leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-sm font-medium text-primary/90 mt-1">
                      {proj.student_name}
                    </p>
                    <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3">
                      {proj.description}
                    </p>

                    {/* Tech Tags */}
                    {proj.tags && proj.tags.length > 0 && (
                      <div className="mt-auto pt-4 flex flex-wrap gap-2">
                        {proj.tags.slice(0, 3).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-surface text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-xs text-muted flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-primary/90" />
                      {proj.supervisor}
                    </div>
                    <div className="flex items-center gap-2">
                      {proj.github_url && (
                        <a
                          href={proj.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 text-muted hover:text-[#000080]"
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
                          className="px-4 py-2 rounded-lg bg-primary/90 text-white font-semibold text-xs hover:bg-primary/80 transition cursor-pointer"
                        >
                          Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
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
