"use client";

import React from "react";
import { motion } from "motion/react";
import { Instagram, Youtube, Linkedin, Github, MapPin } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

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

interface FooterLinkProps {
  link: FooterLinkItem;
  onNavClick?: (tab: string, sectionId?: string) => void;
}

const FooterLink: React.FC<FooterLinkProps> = ({ link, onNavClick }) => {
  const isExternal =
    link.isExternal ||
    (link.href &&
      (link.href.startsWith("http") ||
        link.href.startsWith("mailto") ||
        link.href.startsWith("tel")));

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
          className="text-gray-300 hover:text-white text-xs sm:text-sm transition-colors duration-200 block py-1 font-medium drop-shadow cursor-pointer truncate"
          aria-label={link.ariaLabel || link.label}
        >
          {link.label}
        </a>
      </motion.div>
    </li>
  );
};

interface FooterProps {
  setActiveTab?: (tab: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const { t } = useLanguage();
  const illustrationSrc = "/images/gedung.svg";

  const footerData: FooterColumn[] = [
    {
      title: t("navbar.profileAcademic"),
      links: [
        { label: t("navbar.aboutProdi"), tab: "profil", sectionId: "AboutProdiSection" },
        { label: t("navbar.visiMisi"), tab: "profil", sectionId: "visimisi" },
        { label: t("navbar.akreditasi"), tab: "profil", sectionId: "akreditasi" },
        { label: t("navbar.fasilitas"), tab: "profil", sectionId: "fasilitas" },
        { label: t("navbar.dosenDirectory"), tab: "profil", sectionId: "dosen" },
      ],
    },
    {
      title: t("navbar.studentAffairs"),
      links: [
        { label: "HIMASANTIKA", tab: "mahasiswa", sectionId: "himasantika" },
        { label: t("navbar.projectShowcase"), tab: "mahasiswa", sectionId: "showcase" },
        { label: t("navbar.studentPrestasi"), tab: "mahasiswa", sectionId: "Prestasi" },
        { label: t("navbar.photoGallery"), tab: "mahasiswa", sectionId: "gallery" },
        { label: t("navbar.mbkmProgram"), tab: "mahasiswa", sectionId: "mbkm" },
      ],
    },
    {
      title: "Kontak",
      links: [
        {
          label: "Email: infotek@umc.ac.id",
          href: "mailto:infotek@umc.ac.id",
          isExternal: true,
        },
        {
          label: "Telp: (0231) 480138",
          href: "tel:0231480138",
          isExternal: true,
        },
        {
          label: "Jl. Fatahillah No. 40 Cirebon",
          href: "https://maps.google.com",
          isExternal: true,
        },
        {
          label: "Instagram @tif_umc",
          href: "https://instagram.com",
          isExternal: true,
        },
        {
          label: "YouTube UMC Official",
          href: "https://youtube.com",
          isExternal: true,
        },
        {
          label: "GitHub HIMASANTIKA",
          href: "https://github.com",
          isExternal: true,
        },
      ],
    },
  ];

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
    <footer className="relative bg-[#660000] text-white overflow-hidden font-sans">
      {/* Background Ilustrasi Full Lebar */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <img
          src={illustrationSrc}
          alt="Ilustrasi Gedung"
          className="w-full h-full object-cover opacity-45"
        />
      </div>

      {/* LAYER 1: Header / Logo & Navigasi */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 relative z-10 pt-10 sm:pt-16 pb-8 border-b border-red-700/60">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start gap-4 pb-8 border-b border-red-700/40"
        >
          <div className="w-64 h-28 sm:w-80 sm:h-36 flex items-center justify-start p-1 overflow-hidden">
            <img
              src="/images/logo.svg"
              alt="Logo Informatika UMC"
              className="w-full h-full object-contain filter drop-shadow-lg"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          </div>
          <p className="text-xs sm:text-sm text-red-100/90 max-w-md font-medium">
            {t("footer.description")}
          </p>
        </motion.div>

        {/* Navigation & Location Grid */}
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 py-8 sm:py-12"
        >
          {footerData.map((column, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5 },
                },
              }}
              className="space-y-3"
            >
              <h4 className="text-white font-bold text-xs sm:text-base tracking-wide uppercase flex items-center gap-2 drop-shadow">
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

          {/* Section Lokasi Kampus */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5 },
              },
            }}
            className="space-y-3"
          >
            <h4 className="text-white font-bold text-xs sm:text-base tracking-wide uppercase flex items-center gap-2 drop-shadow">
              <span className="w-1.5 h-1.5 rounded-full bg-red-300 shadow-sm" />
              {t("footer.locationTitle")}
            </h4>

            <div className="flex items-start gap-2 text-xs sm:text-sm text-gray-300 font-medium">
              <MapPin className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
              <span>{t("footer.locationAddress")}</span>
            </div>

            {/* Responsive Google Maps Embed Card */}
            <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-white/20 shadow-xl group">
              <iframe
                src="https://maps.google.com/maps?q=Universitas%20Muhammadiyah%20Cirebon%20Kampus%202,%20Jl.%20Fatahillah%20No.%2040%20Cirebon&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter brightness-95 contrast-[1.02] group-hover:brightness-100 transition-all duration-300"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Lokasi Kampus UMC"
              />
              <div className="absolute bottom-2 right-2 z-10">
                <a
                  href="https://maps.google.com/?q=Universitas+Muhammadiyah+Cirebon+Kampus+2+Jl.+Fatahillah+No.+40+Cirebon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-black/75 hover:bg-black/90 backdrop-blur-md text-white text-[10px] font-bold border border-white/20 transition-all duration-200 flex items-center gap-1 cursor-pointer shadow-md"
                >
                  <span>{t("footer.openMap")}</span>
                  <span className="text-[9px]">↗</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* LAYER 3: Bottom Bar */}
      <div className="relative z-30 w-full border-t border-red-900/50 bg-black/50 backdrop-blur-md">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 flex flex-col items-center justify-between gap-4 text-xs text-gray-300 text-center md:flex-row md:text-left">
          {/* Copyright & Legal Links */}
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p className="font-sans">
              &copy; {t("footer.copyright")}
            </p>
            <div className="hidden md:flex items-center text-red-400">|</div>
            <div className="flex items-center gap-4">
              <a href="/privacy" className="hover:text-white transition-colors">
                {t("footer.legalPrivacy")}
              </a>
              <a href="/terms" className="hover:text-white transition-colors">
                {t("footer.legalTerms")}
              </a>
            </div>
          </div>

          {/* Attribution & Social Media Icons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <span className="font-medium text-red-200">
              {t("footer.developedBy")}{" "}
              <span className="text-white font-semibold">HIMASANTIKA</span>
            </span>

            <div className="flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-black/40 border border-white/20 flex items-center justify-center text-gray-200 hover:text-white hover:bg-black/70 transition-all cursor-pointer"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg bg-black/40 border border-white/20 flex items-center justify-center text-gray-200 hover:text-white hover:bg-black/70 transition-all cursor-pointer"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-black/40 border border-white/20 flex items-center justify-center text-gray-200 hover:text-white hover:bg-black/70 transition-all cursor-pointer"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-lg bg-black/40 border border-white/20 flex items-center justify-center text-gray-200 hover:text-white hover:bg-black/70 transition-all cursor-pointer"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
