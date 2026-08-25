import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Mail,
  BookOpen,
  GraduationCap,
  Award,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { ChromaItem } from "../ui/ChromaGrid";

interface DosenModalProps {
  dosen: ChromaItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const modalContentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 350, damping: 30 },
  },
  exit: { opacity: 0, scale: 0.95, y: 15 },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
  },
};

export const DosenModal: React.FC<DosenModalProps> = ({
  dosen,
  isOpen,
  onClose,
}) => {
  if (!dosen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/80 backdrop-blur-md overflow-y-auto">
          <motion.div
            variants={modalContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-xl max-h-[85vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-slate-100 my-auto"
          >
            {/* Modal Header */}
            <div className="relative p-5 sm:p-6 bg-gradient-to-br from-primary/10 via-slate-50 dark:via-slate-900 to-slate-100 dark:to-slate-950 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
              <div className="flex items-start sm:items-center space-x-5">
                <div className="relative w-20 h-30 sm:w-24 sm:h-34 rounded-3xl overflow-hidden shadow-md border-2 border-white dark:border-slate-700 shrink-0">
                  <img
                    src={dosen.avatarUrl}
                    alt={dosen.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
                    {dosen.name}
                  </h2>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {dosen.title}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                    NIDN: {dosen.handle}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition shrink-0 cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              {/* Bio / Description */}
              {dosen.bio && (
                <motion.div
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                    Profil Singkat
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {dosen.bio}
                  </p>
                </motion.div>
              )}

              {/* Email */}
              {dosen.email && (
                <motion.div
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary dark:text-rose-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">
                        Email Kampus
                      </span>
                      <a
                        href={`mailto:${dosen.email}`}
                        className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:underline truncate block"
                      >
                        {dosen.email}
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Bidang Keahlian */}
              {dosen.expertise && dosen.expertise.length > 0 && (
                <motion.div
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center space-x-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>Bidang Keahlian / Research Expertise</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {dosen.expertise.map((exp, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-semibold"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Riwayat Pendidikan */}
              {dosen.education && dosen.education.length > 0 && (
                <motion.div
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center space-x-1.5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Riwayat Pendidikan</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {dosen.education.map((edu, idx) => (
                      <li
                        key={idx}
                        className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-700 shrink-0"></span>
                        <span>{edu}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Mata Kuliah yang Diampu */}
              {dosen.courses && dosen.courses.length > 0 && (
                <motion.div
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Mata Kuliah Diampu</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {dosen.courses.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="hidden sm:flex items-center space-x-2 text-xs text-slate-500"></div>
              <div className="flex items-center space-x-2.5 w-full sm:w-auto justify-end">
                {dosen.sintaUrl && (
                  <a
                    href={dosen.sintaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-4 py-2 rounded-3xl bg-primary hover:bg-primary/90 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md transition cursor-pointer"
                  >
                    <span>Profil SINTA</span>
                    <ExternalLink className="w-3.5 h-3.5" />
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

export default DosenModal;
