import React from "react";
import ProfileCard from "./ProfileCard";

export interface ChromaItem {
  id?: string;
  name: string;
  title: string;
  handle: string;
  avatarUrl: string;
  status?: string;
  sintaUrl?: string;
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
}

export const ChromaGrid: React.FC<ChromaGridProps> = ({
  items = [],
  className = "",
  onItemClick,
}) => {
  return (
    <div
      className={`w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 justify-items-center ${className}`}
    >
      {items.map((item, index) => (
        <div key={item.id || index} className="w-full">
          <ProfileCard
            name={item.name}
            title={item.title}
            handle={item.handle}
            status={item.status || "Dosen Aktif"}
            avatarUrl={item.avatarUrl}
            contactText="SINTA"
            iconUrl={item.iconUrl}
            innerGradient={
              item.innerGradient ||
              "linear-gradient(145deg, rgba(128, 0, 0, 0.85) 0%, rgba(20, 0, 0, 0.95) 100%)"
            }
            enableTilt={true}
            onClick={() => onItemClick?.(item)}
            onContactClick={() => {
              if (item.sintaUrl) {
                window.open(item.sintaUrl, "_blank", "noopener,noreferrer");
              }
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default ChromaGrid;
