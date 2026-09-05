import React from "react";
import { motion } from "framer-motion";
import ProfileCard from "./ProfileCard";
import { useLanguage } from "../../context/LanguageContext";

export interface ChromaItem {
  id?: string;
  name: string;
  title: string;
  handle: string;
  avatarUrl: string;
  status?: string;
  sintaUrl?: string;
  scholarUrl?: string;
  linkedinUrl?: string;
  iconUrl?: string;
  innerGradient?: string;
  email?: string;
  expertise?: string[];
  education?: string[];
  courses?: string[];
  bio?: string;
}

export interface ChromaGridProps {
  items?: ChromaItem[];
  className?: string;
  onItemClick?: (item: ChromaItem) => void;
  onDetailClick?: (item: ChromaItem) => void;
  gap?: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as any },
  },
};

export const ChromaGrid: React.FC<ChromaGridProps> = ({
  items = [],
  className = "",
  onItemClick,
  onDetailClick,
}) => {
  const { t } = useLanguage();

  return (
    <div
      className={`w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 justify-items-center ${className}`}
    >
      {items.map((item, index) => (
        <motion.div
          key={item.id || index}
          className="w-full"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.05 }}
        >
          <ProfileCard
            name={item.name}
            title={item.title}
            handle={item.handle}
            avatarUrl={item.avatarUrl}
            contactText={t("dosen.detailBtn")}
            iconUrl={item.iconUrl}
            innerGradient={
              item.innerGradient ||
              "linear-gradient(145deg, rgba(128, 0, 0, 0.85) 0%, rgba(20, 0, 0, 0.95) 100%)"
            }
            enableTilt={true}
            enableMobileTilt={false}
            onClick={() => onItemClick?.(item)}
            onContactClick={() => {
              if (onDetailClick) {
                onDetailClick(item);
              }
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default ChromaGrid;


