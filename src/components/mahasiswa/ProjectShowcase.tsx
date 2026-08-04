import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, ExternalLink, Github, UserCheck, Loader2 } from 'lucide-react';
import { useSupabaseFetch } from '../../hooks/useSupabaseFetch';
import { StudentProject } from '../../types';
import ProjectModal from './ProjectModal';

export const ProjectShowcase: React.FC = () => {
  const { data: projects, loading } = useSupabaseFetch<StudentProject>('projects');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);

  const categories = ['All', 'Web App', 'Mobile App', 'IoT', 'AI'];

  const filteredProjects = selectedCategory === 'All'
    ? (projects || [])
    : (projects || []).filter((p) => p.category === selectedCategory);

  return (
    <section id="showcase" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-rose-500/10 text-primary dark:text-rose-400 text-xs font-bold mb-3 border border-primary/20 dark:border-rose-500/20 backdrop-blur-sm">
              <Code2 className="w-4 h-4 text-accent" />
              <span>Galeri Karya Inovasi Mahasiswa</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground dark:text-white tracking-tight">
              Student Project Showcase
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Hasil karya skripsi, tugas akhir, dan riset praktikum mahasiswa TI UMC yang siap diuji melalui demo live.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Memuat Proyek...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-20 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <Code2 className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">Belum ada proyek untuk kategori ini</h3>
            <p className="text-xs text-slate-500 mt-1">Silakan pilih kategori lain atau cek kembali nanti.</p>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj) => (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedProject(proj)}
                  className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    {/* Image Header with Category Badge */}
                    <div className="relative h-52 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={proj.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600'}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary/90 text-white font-bold text-xs shadow-md backdrop-blur-sm">
                        {proj.category}
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-foreground dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                        {proj.title}
                      </h3>

                      <p className="text-xs font-semibold text-accent mt-1">
                        Oleh: {proj.student_name}
                      </p>

                      <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                        {proj.description}
                      </p>

                      {/* Tech Tags */}
                      {proj.tags && proj.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {proj.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer: Supervisor & Demo/GitHub Links */}
                  <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between gap-2">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center space-x-1.5 truncate">
                      <UserCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span className="truncate">Pembimbing: {proj.supervisor}</span>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      {proj.github_url && (
                        <a
                          href={proj.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                          title="Repository GitHub"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {proj.demo_url && (
                        <a
                          href={proj.demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-3.5 py-1.5 rounded-xl bg-accent text-slate-950 font-bold text-xs flex items-center space-x-1 hover:bg-amber-400 transition shadow-sm"
                        >
                          <span>Demo</span>
                          <ExternalLink className="w-3 h-3" />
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

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};