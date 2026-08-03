import React, { useState, useEffect } from "react";

export interface FolderProps {
  color?: string;
  size?: number;
  items?: React.ReactNode[];
  className?: string;
}

const darkenColor = (hex: string, percent: number): string => {
  let color = hex.startsWith("#") ? hex.slice(1) : hex;
  if (color.length === 3) {
    color = color
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const num = parseInt(color.slice(0, 6), 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
  g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
  b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
  return (
    "#" +
    ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()
  );
};

export const Folder: React.FC<FolderProps> = ({
  color = "#d97706",
  size = 1,
  items = [],
  className = "",
}) => {
  const maxItems = 3;
  const papers: React.ReactNode[] = items.slice(0, maxItems);
  while (papers.length < maxItems) {
    papers.push(null);
  }

  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [paperOffsets, setPaperOffsets] = useState<{ x: number; y: number }[]>(
    Array.from({ length: maxItems }, () => ({ x: 0, y: 0 })),
  );

  // Deteksi ukuran layar untuk menyesuaikan rentang animasi folder
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const mainColor = color;
  const folderBackColor = darkenColor(mainColor, 0.2);
  const paper1 = "#f8fafc";
  const paper2 = "#f1f5f9";
  const paper3 = "#ffffff";

  const handleClick = () => {
    setOpen((prev) => !prev);
    if (open) {
      setPaperOffsets(Array.from({ length: maxItems }, () => ({ x: 0, y: 0 })));
    }
  };

  const handlePaperMouseMove = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
  ) => {
    if (!open || isMobile) return; // Nonaktifkan paraks/hover offset di touch device
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offsetX = (e.clientX - centerX) * 0.15;
    const offsetY = (e.clientY - centerY) * 0.15;
    setPaperOffsets((prev) => {
      const newOffsets = [...prev];
      newOffsets[index] = { x: offsetX, y: offsetY };
      return newOffsets;
    });
  };

  const handlePaperMouseLeave = (
    _e: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
  ) => {
    setPaperOffsets((prev) => {
      const newOffsets = [...prev];
      newOffsets[index] = { x: 0, y: 0 };
      return newOffsets;
    });
  };

  const scaleStyle = { transform: `scale(${size})` };

  // Penyesuaian transformasi terbuka (lebih ciut jika di HP agar tidak melimpah/overflow)
  const getOpenTransform = (index: number) => {
    if (isMobile) {
      if (index === 0) return "translate(-85%, -55%) rotate(-10deg)";
      if (index === 1) return "translate(5%, -55%) rotate(10deg)";
      if (index === 2) return "translate(-40%, -80%) rotate(3deg)";
    } else {
      if (index === 0) return "translate(-120%, -70%) rotate(-15deg)";
      if (index === 1) return "translate(10%, -70%) rotate(15deg)";
      if (index === 2) return "translate(-50%, -100%) rotate(5deg)";
    }
    return "";
  };

  return (
    <div
      style={scaleStyle}
      className={`inline-block select-none ${className}`.trim()}
    >
      <div
        className={`group relative transition-all duration-200 ease-in cursor-pointer focus:outline-none ${
          !open ? "hover:-translate-y-1.5" : ""
        }`}
        style={{
          transform: open ? "translateY(-8px)" : undefined,
        }}
        onClick={handleClick}
        tabIndex={0}
        role="button"
        aria-expanded={open}
      >
        {/* Folder Back Body */}
        <div
          className="relative w-[100px] h-[80px] rounded-tl-none rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px] shadow-sm"
          style={{ backgroundColor: folderBackColor }}
        >
          {/* Folder Tab Top Left */}
          <span
            className="absolute z-0 bottom-[98%] left-0 w-[35px] h-[10px] rounded-tl-[5px] rounded-tr-[5px]"
            style={{ backgroundColor: folderBackColor }}
          />

          {/* Papers */}
          {papers.map((item, i) => {
            let sizeClasses = "";
            if (i === 0) sizeClasses = "w-[70%] h-[80%]";
            if (i === 1)
              sizeClasses = open ? "w-[80%] h-[80%]" : "w-[80%] h-[70%]";
            if (i === 2)
              sizeClasses = open ? "w-[90%] h-[80%]" : "w-[90%] h-[60%]";

            const transformStyle = open
              ? `${getOpenTransform(i)} translate(${paperOffsets[i].x}px, ${paperOffsets[i].y}px)`
              : undefined;

            return (
              <div
                key={i}
                onMouseMove={(e) => handlePaperMouseMove(e, i)}
                onMouseLeave={(e) => handlePaperMouseLeave(e, i)}
                className={`absolute z-20 bottom-[10%] left-1/2 transition-all duration-300 ease-in-out overflow-hidden shadow-md border border-slate-200/80 ${
                  !open
                    ? "transform -translate-x-1/2 translate-y-[10%] group-hover:translate-y-0"
                    : "hover:scale-105"
                } ${sizeClasses}`}
                style={{
                  ...(!open ? {} : { transform: transformStyle }),
                  backgroundColor: i === 0 ? paper1 : i === 1 ? paper2 : paper3,
                  borderRadius: "6px",
                }}
              >
                {item}
              </div>
            );
          })}

          {/* Folder Front Flaps */}
          <div
            className={`absolute z-30 w-full h-full origin-bottom transition-all duration-300 ease-in-out ${
              !open ? "group-hover:[transform:skew(15deg)_scaleY(0.6)]" : ""
            }`}
            style={{
              backgroundColor: mainColor,
              borderRadius: "5px 10px 10px 10px",
              ...(open && { transform: "skew(15deg) scaleY(0.6)" }),
            }}
          />
          <div
            className={`absolute z-30 w-full h-full origin-bottom transition-all duration-300 ease-in-out opacity-90 ${
              !open ? "group-hover:[transform:skew(-15deg)_scaleY(0.6)]" : ""
            }`}
            style={{
              backgroundColor: mainColor,
              borderRadius: "5px 10px 10px 10px",
              ...(open && { transform: "skew(-15deg) scaleY(0.6)" }),
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Folder;
