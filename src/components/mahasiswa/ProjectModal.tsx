import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Github, UserCheck, Code2, Tag } from 'lucide-react';
import { StudentProject } from '../../types';

interface ProjectModalProps {
  project: StudentProject | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-xl flex flex-col overflow-hidden text-slate-900 my-auto"
          >
            {/* Modal Header */}
            <div className="relative h-64 bg-slate-100 overflow-hidden shrink-0">
              <img
                src={project.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800'}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white text-slate-900 transition shadow-sm"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#800000] text-white font-semibold text-[10px] uppercase tracking-wider">
                  {project.category}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-3 tracking-tight">
                  {project.title}
                </h2>
                <p className="text-sm font-medium text-[#800000] mt-1">
                  Oleh: {project.student_name}
                </p>
              </div>

              {/* Description */}
              <div className="prose prose-sm prose-slate max-w-none">
                <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Deskripsi Proyek</h4>
                <p className="text-slate-600 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Tags */}
              {project.tags && project.tags.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500 mb-3">Teknologi</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-8 py-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-[#800000]" />
                {project.supervisor}
              </div>
              <div className="flex items-center gap-3">
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-slate-600 hover:text-[#000080] transition"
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
                    className="px-5 py-2.5 rounded-lg bg-[#800000] text-white font-semibold text-xs hover:bg-[#600000] transition"
                  >
                    Lihat Demo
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