import React from "react";

interface PageStackItemProps {
  children: React.ReactNode;
  stickyTop?: string; // Menentukan batas tumpukan dari atas (misal: top-0 atau top-16 jika ada navbar)
  zIndex?: number;
  className?: string;
}

export const PageStackItem: React.FC<PageStackItemProps> = ({
  children,
  stickyTop = "top-0",
  zIndex = 10,
  className = "",
}) => {
  return (
    <div
      className={`sticky ${stickyTop} min-h-screen w-full flex flex-col justify-center transition-all duration-300 ${className}`}
      style={{ zIndex }}
    >
      {children}
    </div>
  );
};

export const PageScrollStackContainer: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <div className="relative w-full bg-slate-950 text-white">{children}</div>
  );
};


