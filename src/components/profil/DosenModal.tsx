import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, BookOpen, GraduationCap, Award, ExternalLink, UserCheck, ShieldCheck } from 'lucide-react';
import { ChromaItem } from '../ui/ChromaGrid';

interface DosenModalProps {
  dosen: ChromaItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DosenModal: React.FC<DosenModalProps> = ({ dosen, isOpen, onClose }) => {
  if (!dosen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pt-20 sm:pt-24 bg-slate-900/80 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="w-full max-w-2xl max-h-[90vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-slate-100"
          >
            {/* Modal Header */}
            <div className="relative p-6 sm:p-8 bg-gradient-to-br from-primary/10 via-slate-50 dark:via-slate-900 to-slate-100 dark:to-slate-950 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between">
              <div className="flex items-center space-x-4 sm:space-x-5">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shadow-lg border-2 border-white dark:border-slate-700 shrink-0">
                  <img
                    src={dosen.avatarUrl}
                    alt={dosen.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center space-x-1">
                      <UserCheck className="w-3 h-3" />
                      <span>{dosen.status || "Dosen Aktif"}</span>
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    {dosen.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-primary dark:text-rose-400 mt-0.5">
                    {dosen.title}
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                    NIDN: {dosen.handle}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm">
              {/* Bio / Description */}
              {dosen.bio && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                    Profil Singkat
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs sm:text-sm">
                    {dosen.bio}
                  </p>
                </div>
              )}

              {/* Email */}
              {dosen.email && (
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary dark:text-rose-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Email Kampus</span>
                    <a href={`mailto:${dosen.email}`} className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:underline">
                      {dosen.email}
                    </a>
                  </div>
                </div>
              )}

              {/* Bidang Keahlian */}
              {dosen.expertise && dosen.expertise.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5 flex items-center space-x-1.5">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Bidang Keahlian / Research Expertise</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {dosen.expertise.map((exp, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-semibold"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Riwayat Pendidikan */}
              {dosen.education && dosen.education.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5 flex items-center space-x-1.5">
                    <GraduationCap className="w-4 h-4 text-blue-500" />
                    <span>Riwayat Pendidikan</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {dosen.education.map((edu, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        <span>{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Mata Kuliah yang Diampu */}
              {dosen.courses && dosen.courses.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5 flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4 text-emerald-500" />
                    <span>Mata Kuliah Diampu</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {dosen.courses.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Teknik Informatika UMC</span>
              </div>
              <div className="flex items-center space-x-3">
                {dosen.sintaUrl && (
                  <a
                    href={dosen.sintaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md transition"
                  >
                    <span>Profil SINTA</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DosenModal;
