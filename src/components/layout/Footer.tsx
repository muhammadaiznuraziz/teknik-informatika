"use client";

import React from "react";
import { motion } from "framer-motion";
import { Instagram, Youtube, Linkedin, Github, Code2, Terminal } from "lucide-react";

// ==========================================
// 1. DATA FOOTER (Selaras dengan Navbar)
// ==========================================
export interface FooterLinkItem {
  label: string;
  tab?: string;
  sectionId?: string;
  href?: string;
  isExternal?: boolean;
  ariaLabel?: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export const footerData: FooterColumn[] = [
  {
    title: "Profil Prodi",
    links: [
      { label: "Tentang Prodi", tab: "profil", sectionId: "AboutProdiSection" },
      { label: "Visi & Misi", tab: "profil", sectionId: "visimisi" },
      { label: "Akreditasi", tab: "profil", sectionId: "akreditasi" },
      { label: "Fasilitas", tab: "profil", sectionId: "fasilitas" },
      { label: "Direktori Dosen", tab: "profil", sectionId: "dosen" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "HIMASANTIKA", tab: "mahasiswa", sectionId: "himasantika" },
      { label: "Showcase Proyek", tab: "mahasiswa", sectionId: "showcase" },
      { label: "Prestasi Mahasiswa", tab: "mahasiswa", sectionId: "Prestasi" },
      { label: "Galeri Foto", tab: "mahasiswa", sectionId: "gallery" },
      { label: "Program MBKM", tab: "mahasiswa", sectionId: "mbkm" },
    ],
  },
  {
    title: "Alumni & Riset",
    links: [
      { label: "Tracer Study", tab: "alumni", sectionId: "tracer" },
      { label: "Testimoni Karir", tab: "alumni", sectionId: "testimoni" },
    ],
  },
  {
    title: "Kontak",
    links: [
      { label: "Email: infotek@umc.ac.id", href: "mailto:infotek@umc.ac.id", isExternal: true },
      { label: "Telp: (0231) 480138", href: "tel:0231480138", isExternal: true },
      { label: "Jl. Fatahillah No. 40 Cirebon", href: "https://maps.google.com", isExternal: true },
      { label: "Instagram @tif_umc", href: "https://instagram.com", isExternal: true },
      { label: "YouTube UMC Official", href: "https://youtube.com", isExternal: true },
      { label: "GitHub HIMASANTIKA", href: "https://github.com", isExternal: true },
    ],
  },
];

// ==========================================
// 2. REUSABLE LINK COMPONENT
// ==========================================
interface FooterLinkProps {
  link: FooterLinkItem;
  onNavClick?: (tab: string, sectionId?: string) => void;
}

const FooterLink: React.FC<FooterLinkProps> = ({ link, onNavClick }) => {
  const isExternal = link.isExternal || (link.href && (link.href.startsWith("http") || link.href.startsWith("mailto") || link.href.startsWith("tel")));

  const handleClick = (e: React.MouseEvent) => {
    if (!isExternal && link.tab && onNavClick) {
      e.preventDefault();
      onNavClick(link.tab, link.sectionId);
    }
  };

  return (
    <li>
      <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
        <a
          href={link.href || "#"}
          onClick={handleClick}
          target={isExternal ? "_blank" : "_self"}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-gray-300 hover:text-white text-sm transition-colors duration-200 block py-1 font-medium drop-shadow cursor-pointer"
          aria-label={link.ariaLabel || link.label}
        >
          {link.label}
        </a>
      </motion.div>
    </li>
  );
};

// ==========================================
// 3. MAIN FOOTER COMPONENT
// ==========================================
interface FooterProps {
  setActiveTab?: (tab: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const illustrationSrc = "/images/gedung.svg";

  const handleFooterNavClick = (tabId: string, sectionId?: string) => {
    if (setActiveTab) {
      setActiveTab(tabId);
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#800000] text-white p-5 overflow-hidden">
      
      {/* Background Ilustrasi Full Lebar */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <img
          src={illustrationSrc}
          alt="Ilustrasi Gedung"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* LAYER 1: Quick Links Content */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center pb-16 border-b border-red-800/60 gap-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-black/30 border border-white/20 flex items-center justify-center text-white backdrop-blur-sm">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg tracking-tight text-white font-sans drop-shadow-md">
                Teknik Informatika
              </h3>
              <p className="text-xs text-red-200 tracking-wider uppercase font-sans">
                Universitas Muhammadiyah Cirebon
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-16"
        >
          {footerData.map((column, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="space-y-4"
            >
              <h4 className="text-white font-bold text-base tracking-wide font-sans uppercase flex items-center gap-2 drop-shadow">
                <span className="w-1.5 h-1.5 rounded-full bg-red-300 shadow-sm" />
                {column.title}
              </h4>
              <nav aria-label={`Navigasi ${column.title}`}>
                <ul className="space-y-1.5">
                  {column.links.map((link, lIdx) => (
                    <FooterLink 
                      key={lIdx} 
                      link={link} 
                      onNavClick={handleFooterNavClick} 
                    />
                  ))}
                </ul>
              </nav>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* LAYER 3: Bottom Bar */}
      <div className="relative z-30 w-full border-t border-red-950/50 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-300">
          
          {/* Copyright & Legal Links */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <p className="font-sans">
              &copy; 2026 Program Studi Teknik Informatika <br className="hidden sm:inline" />
              <span className="text-white font-medium">Universitas Muhammadiyah Cirebon</span>
            </p>
            <div className="hidden md:flex items-center gap-2 text-red-400">|</div>
            <div className="flex items-center gap-6">
              <a href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

          {/* Attribution & Social Media Icons */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <span className="font-medium text-red-200">
              Designed & Developed by <span className="text-white font-semibold">HIMASANTIKA</span>
            </span>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Teknik Informatika UMC"
                className="w-9 h-9 rounded-xl bg-black/40 border border-white/20 flex items-center justify-center text-gray-200 hover:text-white hover:bg-black/70 transition-all duration-200"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Channel Resmi UMC"
                className="w-9 h-9 rounded-xl bg-black/40 border border-white/20 flex items-center justify-center text-gray-200 hover:text-white hover:bg-black/70 transition-all duration-200"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Program Studi"
                className="w-9 h-9 rounded-xl bg-black/40 border border-white/20 flex items-center justify-center text-gray-200 hover:text-white hover:bg-black/70 transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository HIMASANTIKA"
                className="w-9 h-9 rounded-xl bg-black/40 border border-white/20 flex items-center justify-center text-gray-200 hover:text-white hover:bg-black/70 transition-all duration-200"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;