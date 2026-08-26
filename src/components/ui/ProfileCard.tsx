import React, { useRef, useState, useCallback } from "react";

export interface ProfileCardProps {
  name: string;
  title: string;
  handle?: string;
  status?: string;
  avatarUrl: string;
  miniAvatarUrl?: string;
  contactText?: string;
  iconUrl?: string;
  bio?: string;
  innerGradient?: string;
  enableTilt?: boolean;
  enableMobileTilt?: boolean;
  showUserInfo?: boolean;
  behindGlowEnabled?: boolean;
  behindGlowColor?: string;
  onContactClick?: () => void;
  onClick?: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
  title,
  handle,
  status,
  avatarUrl,
  contactText = "Contact",
  iconUrl,
  innerGradient = "linear-gradient(145deg, rgba(128, 0, 0, 0.85) 0%, rgba(20, 0, 0, 0.95) 100%)",
  enableTilt = false,
  showUserInfo = true,
  behindGlowEnabled = false,
  behindGlowColor = "rgba(100, 0, 0, 0.5)",
  onContactClick,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!enableTilt || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: y * -12, y: x * 12 });
    },
    [enableTilt],
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <div className="relative group" style={{ perspective: "800px" }}>
      {/* Behind glow effect */}
      {behindGlowEnabled && (
        <div
          className="absolute -inset-2 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"
          style={{ background: behindGlowColor }}
        />
      )}

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-white/10 transition-transform duration-300 ease-out cursor-pointer group"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          background: innerGradient,
        }}
      >
        {/* Avatar image */}
        <img
          src={avatarUrl}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-40 group-hover:opacity-50 transition-opacity duration-500"
          loading="lazy"
        />

        {/* Content overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-2 sm:p-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
          {/* Status badge */}
          {status && (
            <span className="self-start mb-auto mt-2 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
              {status}
            </span>
          )}

          {showUserInfo && (
            <div className="space-y-1">
              {/* Icon */}
              {iconUrl && (
                <img
                  src={iconUrl}
                  alt=""
                  className="w-5 h-5 rounded-full border border-white/20"
                />
              )}

              {/* Name */}
              <h3 className="text-white font-bold text-xs sm:text-sm leading-tight line-clamp-2">
                {name}
              </h3>

              {/* Title */}
              <p className="text-slate-300 text-[10px] sm:text-xs font-medium leading-tight">
                {title}
              </p>

              {/* Handle / NIDN */}
              {handle && (
                <p className="text-slate-400 text-[9px] sm:text-[10px] font-mono">
                  {handle}
                </p>
              )}

              {/* Contact button */}
              {onContactClick && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onContactClick();
                  }}
                  className="mt-2 w-full px-3 py-1.5 rounded-lg bg-background/10 hover:bg-background/20 backdrop-blur-sm border border-white/10 text-white text-[10px] sm:text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5"
                >
                  {contactText}
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
