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
}

export interface ChromaGridProps {
  items?: ChromaItem[];
  className?: string;
}

export const ChromaGrid: React.FC<ChromaGridProps> = ({
  items = [],
  className = "",
}) => {
  return (
    <div
      className={`w-full grid grid-cols-4 gap-1.5 sm:gap-4 md:gap-6 justify-items-center ${className}`}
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
