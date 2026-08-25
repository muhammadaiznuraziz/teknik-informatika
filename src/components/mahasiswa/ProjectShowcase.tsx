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
      className="py-16 md:py-24 bg-white transition-colors duration-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Student Project Showcase
          </h2>
          <p className="mt-2 text-slate-600 max-w-lg">
            Kumpulan karya inovatif mahasiswa Teknik Informatika.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <Loader2 className="w-8 h-8 text-[#800000] animate-spin" />
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
              Memuat Proyek...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-20 rounded-2xl bg-slate-50 border border-slate-100">
            <Code2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">
              Belum ada proyek
            </h3>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && filteredProjects.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#800000]/30 transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* Image Header */}
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <img
                      src={
                        proj.image_url ||
                        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600"
                      }
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#800000] text-white font-semibold text-[10px] uppercase tracking-wider">
                      {proj.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-sm font-medium text-[#800000] mt-1">
                      {proj.student_name}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {proj.description}
                    </p>

                    {/* Tech Tags */}
                    {proj.tags && proj.tags.length > 0 && (
                      <div className="mt-auto pt-4 flex flex-wrap gap-2">
                        {proj.tags.slice(0, 3).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-[#800000]" />
                      {proj.supervisor}
                    </div>
                    <div className="flex items-center gap-2">
                      {proj.github_url && (
                        <a
                          href={proj.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 text-slate-500 hover:text-[#000080]"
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
                          className="px-4 py-2 rounded-lg bg-[#800000] text-white font-semibold text-xs hover:bg-[#600000] transition"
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