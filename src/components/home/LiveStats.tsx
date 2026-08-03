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
    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-2">
        <div className="p-2 sm:p-2.5 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-rose-400 border border-primary/20 shrink-0">
          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-right truncate">
          Terverifikasi
        </span>
      </div>

      <div className="mt-3 sm:mt-4">
        <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-baseline font-mono">
          <span>{animatedValue.toLocaleString("id-ID")}</span>
          <span className="text-sm sm:text-base text-primary dark:text-rose-400 ml-1 font-bold">
            {item.unit || ""}
          </span>
        </div>
        <h3 className="mt-1 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 truncate">
          {item.metric_name}
        </h3>
        {item.description && (
          <p className="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
};

const MetricSkeleton: React.FC = () => (
  <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 animate-pulse flex flex-col justify-between h-36">
    <div className="flex justify-between items-center">
      <div className="w-9 h-9 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="w-16 h-3 rounded bg-slate-200 dark:bg-slate-800" />
    </div>
    <div className="space-y-2">
      <div className="w-24 h-7 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="w-32 h-4 rounded bg-slate-200 dark:bg-slate-800" />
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
    if (lower.includes("mitra") || lower.includes("perusahaan"))
      return Building2;
    return Briefcase;
  };

  return (
    <section className="py-8 sm:py-12 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 flex items-center gap-3 text-red-700 dark:text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>
              Gagal memuat data statistik live. Silakan muat ulang halaman.
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <MetricSkeleton key={index} />
              ))
            : metrics && metrics.length > 0
              ? metrics.map((item) => (
                  <MetricCard
                    key={item.id}
                    item={item}
                    icon={getIcon(item.metric_name)}
                  />
                ))
              : !loading && (
                  <div className="col-span-full py-6 text-center text-slate-500 text-sm">
                    Belum ada data metrik yang tersedia.
                  </div>
                )}
        </div>
      </div>
    </section>
  );
};
