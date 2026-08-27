"use client";

import React from "react";
import { motion } from "motion/react";
import { Code2, ShieldAlert, BrainCircuit, Database } from "lucide-react";
import { TabType } from "../../types";

interface FokusPembelajaranProps {
  setActiveTab?: (tab: TabType) => void;
}

export const FokusPembelajaran: React.FC<FokusPembelajaranProps> = () => {
  const fokusItems = [
    {
      icon: <Code2 className="w-6 h-6 text-primary" />,
      badge: "Software Engineering",
      title: "Rekayasa Perangkat Lunak",
      description:
        "Mempelajari arsitektur pengembangan aplikasi modern berskala besar, mencakup Full-Stack Web Development, Mobile Native & Cross-Platform, serta DevOps pipelines.",
      skills: ["React/Next.js", "Flutter", "Node.js", "Docker"],
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-primary" />,
      badge: "Cyber Security",
      title: "Keamanan Siber & Jaringan",
      description:
        "Fokus pada pertahanan infrastruktur digital, teknik ethical hacking, analisis kerentanan sistem, serta manajemen jaringan komputer tingkat lanjut.",
      skills: [
        "Penetration Testing",
        "Network Security",
        "Cryptography",
        "Linux Admin",
      ],
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-primary" />,
      badge: "Artificial Intelligence",
      title: "Kecerdasan Buatan & Data",
      description:
        "Mengkaji pemodelan algoritma cerdas, Machine Learning, Deep Learning, pengolahan Natural Language Processing (NLP), serta analisis Big Data.",
      skills: ["Python", "TensorFlow", "Data Mining", "Computer Vision"],
    },
    {
      icon: <Database className="w-6 h-6 text-primary" />,
      badge: "Cloud Computing",
      title: "Cloud & Enterprise Systems",
      description:
        "Mempersiapkan mahasiswa merancang infrastruktur komputasi awan yang handal, terdistribusi, serta manajemen basis data perusahaan skala enterprise.",
      skills: ["AWS/GCP", "Kubernetes", "Microservices", "SQL/NoSQL"],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <span>Jalur Peminatan Keahlian</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight font-display">
            Fokus <span className="text-primary">Pembelajaran</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-muted font-display leading-relaxed">
            Pilih jalur spesialisasi keahlian yang sesuai dengan tren industri
            teknologi global masa kini.
          </p>
        </motion.div>

        {/* Focus Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {fokusItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-surface border border-border/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner">
                    {item.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-wider border border-primary/20">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-3 group-hover:text-primary transition-colors font-display">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-display mb-6">
                  {item.description}
                </p>
              </div>

              {/* Skills Tags */}
              <div className="pt-4 border-t border-border/50">
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg bg-background text-foreground text-[11px] font-medium border border-border shadow-2xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FokusPembelajaran;
