"use client";
import React from "react";
import { motion } from "motion/react";
import { Users, GraduationCap, Briefcase, AlertCircle } from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { useCountUp } from "../../hooks/useCountUp";
import { MetricItem } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUpSm, staggerContainer, VIEWPORT_ONCE } from "../../lib/motion";

interface MetricCardProps {
  item: MetricItem;
  icon: React.ElementType;
}

const MetricCard: React.FC<MetricCardProps> = ({ item, icon: Icon }) => {
  const { language, t } = useLanguage();
  const animatedValue = useCountUp(item.metric_value, 1500);

  const getMetricTitle = () => {
    if (item.id && t(`stats.${item.id}`) !== `stats.${item.id}`) {
      return t(`stats.${item.id}`);
    }
    const lower = item.metric_name.toLowerCase();
    if (lower.includes("mahasiswa aktif") || lower.includes("active student")) return t("stats.m1");
    if (lower.includes("alumni") || lower.includes("lulusan") || lower.includes("tracked")) return t("stats.m2");
    if (lower.includes("mitra") || lower.includes("partner")) return t("stats.m3");
    if (lower.includes("magang") || lower.includes("mbkm") || lower.includes("intern")) return t("stats.m4");
    return item.metric_name;
  };

  return (
    <motion.div
      whileHover={{
        y: -4,
        transition: { duration: 0.22, ease: [0.25, 1, 0.5, 1] },
      }}
      className="group relative p-6 sm:p-7 rounded-3xl bg-background shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between h-full overflow-hidden hover:border-primary/40 border border-transparent"
    >
      {/* 1. Layer Background Watermark Icon dengan Aksen Primary */}
      <div className="absolute right-3 bottom-3 w-32 h-32 sm:w-36 sm:h-36 text-primary/[0.08] pointer-events-none select-none z-0 transition-transform duration-500 group-hover:scale-110 flex items-center justify-center">
        <Icon className="w-full h-full stroke-[1]" />
      </div>

      {/* 2. Layer Atas Konten Metrik */}
      <div className="relative z-20 flex flex-col justify-between h-full">
        <div className="mt-2 sm:mt-3">
          <div className="flex items-baseline font-mono tracking-tight text-foreground">
            <span className="text-4xl sm:text-5xl lg:text-6xl font-black leading-none text-primary/90">
              {animatedValue.toLocaleString(language === "en" ? "en-US" : "id-ID")}
            </span>
            {item.unit && (
              <span className="text-2xl sm:text-3xl font-bold ml-1.5 text-primary/90">
                {item.unit}
              </span>
            )}
          </div>
          <h3 className="mt-3 text-sm sm:text-base font-bold text-foreground tracking-wide font-display">
            {getMetricTitle()}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};

const MetricSkeleton: React.FC = () => (
  <div className="p-6 sm:p-7 rounded-3xl bg-background backdrop-blur-xl border border-background animate-pulse flex flex-col justify-between h-44 sm:h-48 relative overflow-hidden">
    <div className="absolute right-3 bottom-3 w-32 h-32 text-muted/20 pointer-events-none select-none z-0 flex items-center justify-center">
      <AlertCircle className="w-full h-full stroke-[1]" />
    </div>
    <div className="relative z-20 mt-2">
      <div className="space-y-3">
        <div className="w-28 h-8 rounded-xl bg-surface" />
        <div className="w-36 h-4 rounded-xl bg-surface" />
      </div>
    </div>
  </div>
);

export const LiveStats: React.FC = () => {
  const { t } = useLanguage();
  const {
    data: metrics = [],
    loading,
    error,
  } = useSupabaseFetch<MetricItem>("metrics");

  const getIcon = (metricName: string) => {
    const lower = metricName.toLowerCase();
    if (lower.includes("mahasiswa") && !lower.includes("magang")) return Users;
    if (lower.includes("alumni") || lower.includes("lulusan"))
      return GraduationCap;

    return Briefcase;
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-surface transition-colors duration-300 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-600 text-sm shadow-sm">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <span>{t("stats.error")}</span>
          </div>
        )}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <MetricSkeleton key={index} />
              ))
            : metrics && metrics.length > 0
              ? metrics.map((item) => {
                  const IconComponent = getIcon(item.metric_name);
                  return (
                    <motion.div key={item.id} variants={fadeUpSm}>
                      <MetricCard item={item} icon={IconComponent} />
                    </motion.div>
                  );
                })
              : !loading && (
                  <div className="col-span-full py-12 text-center text-muted text-sm bg-background rounded-3xl border border-border">
                    {t("stats.empty")}
                  </div>
                )}
        </motion.div>
      </div>
    </section>
  );
};

export default LiveStats;
