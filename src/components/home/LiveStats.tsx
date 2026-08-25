"use client";
import React from "react";
import {
  Users,
  GraduationCap,
  Building2,
  Briefcase,
  AlertCircle,
} from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { useCountUp } from "../../hooks/useCountUp";
import { MetricItem } from "../../types";

interface MetricCardProps {
  item: MetricItem;
  icon: React.ElementType;
}

const MetricCard: React.FC<MetricCardProps> = ({ item, icon: Icon }) => {
  const animatedValue = useCountUp(item.metric_value, 1500);

  return (
    <div className="group relative p-6 sm:p-7 rounded-3xl bg-background border border-primary/20 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full overflow-hidden hover:border-primary/40">
      {/* 1. Layer Background */}
      <div className="absolute right-3 bottom-3 w-32 h-32 sm:w-36 sm:h-36 text-primary/[0.08] pointer-events-none select-none z-0 transition-transform duration-500 group-hover:scale-110 flex items-center justify-center">
        <Icon className="w-full h-full stroke-[1]" />
      </div>

      {/* 2. Layer Atas */}
      <div className="relative z-20 flex flex-col justify-between h-full">
        <div className="mt-2 sm:mt-3">
          <div className="flex items-baseline font-mono tracking-tight text-foreground">
            <span className="text-5xl sm:text-6xl font-black leading-none text-primary">
              {animatedValue.toLocaleString("id-ID")}
            </span>
            {item.unit && (
              <span className="text-2xl sm:text-3xl font-bold ml-1.5 text-primary">
                {item.unit}
              </span>
            )}
          </div>
          <h3 className="mt-2 text-sm sm:text-base font-bold text-foreground tracking-wide">
            {item.metric_name}
          </h3>
        </div>
      </div>
    </div>
  );
};

const MetricSkeleton: React.FC = () => (
  <div className="p-6 sm:p-7 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-red-500/10 dark:border-red-500/20 animate-pulse flex flex-col justify-between h-48 relative overflow-hidden">
    <div className="absolute right-3 bottom-3 w-32 h-32 text-slate-200 dark:text-slate-800/40 pointer-events-none select-none z-0 flex items-center justify-center">
      <AlertCircle className="w-full h-full stroke-[1]" />
    </div>
    <div className="relative z-20 mt-2">
      <div className="space-y-2.5">
        <div className="w-28 h-8 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="w-36 h-4 rounded bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  </div>
);

export const LiveStats: React.FC = () => {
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
    <section className="py-12 sm:py-16 bg-gradient-to-b from-[#fefcfa] to-white border-slate-200 dark:border-slate-800/80 transition-colors duration-300 font-sans relative overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 flex items-center gap-3 text-red-700 dark:text-red-400 text-sm shadow-xs">
            <AlertCircle className="w-6 h-6 shrink-0" />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <MetricSkeleton key={index} />
              ))
            : metrics && metrics.length > 0
              ? metrics.map((item) => {
                  const IconComponent = getIcon(item.metric_name);
                  return (
                    <MetricCard
                      key={item.id}
                      item={item}
                      icon={IconComponent}
                    />
                  );
                })
              : !loading && (
                  <div className="col-span-full py-12 text-center text-slate-500 text-sm bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                    Belum ada data metrik yang tersedia.
                  </div>
                )}
        </div>
      </div>
    </section>
  );
};

export default LiveStats;
