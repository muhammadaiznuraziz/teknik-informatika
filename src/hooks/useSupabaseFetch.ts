import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import {
  INITIAL_METRICS,
  INITIAL_NEWS,
  INITIAL_DOSEN,
  INITIAL_PROJECTS,
  INITIAL_ALUMNI,
  INITIAL_MBKM_PARTNERS,
} from '../data/initialData';

const FALLBACK_DATA_MAP: Record<string, any[]> = {
  metrics: INITIAL_METRICS,
  news: INITIAL_NEWS,
  dosen: INITIAL_DOSEN,
  projects: INITIAL_PROJECTS,
  alumni_tracer: INITIAL_ALUMNI,
  mbkm_partners: INITIAL_MBKM_PARTNERS,
};

export function useSupabaseFetch<T = any>(table: string, selectColumns: string = '*') {
  const [data, setData] = useState<T[]>(() => (FALLBACK_DATA_MAP[table] as T[]) || []);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    if (isSupabaseConfigured && supabase) {
      try {
        const { data: result, error: fetchErr } = await supabase
          .from(table)
          .select(selectColumns);

        if (fetchErr) {
          console.warn(`Supabase fetch error for table '${table}', falling back to local dataset:`, fetchErr.message);
          setData((FALLBACK_DATA_MAP[table] as T[]) || []);
          setError(fetchErr.message);
        } else if (result && result.length > 0) {
          setData(result as T[]);
        } else {
          setData((FALLBACK_DATA_MAP[table] as T[]) || []);
        }
      } catch (err: any) {
        console.warn(`Exception during Supabase query for '${table}':`, err);
        setData((FALLBACK_DATA_MAP[table] as T[]) || []);
        setError(err?.message || 'Gagal mengambil data dari Supabase');
      } finally {
        setLoading(false);
      }
    } else {
      // Simulate brief network latency for realistic UX
      const timer = setTimeout(() => {
        setData((FALLBACK_DATA_MAP[table] as T[]) || []);
        setLoading(false);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [table, selectColumns]);

  useEffect(() => {
    fetchData();

    // Setup Supabase Realtime Channel if configured
    let subscription: any = null;
    if (isSupabaseConfigured && supabase) {
      subscription = supabase
        .channel(`public:${table}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table },
          (payload) => {
            console.log(`Realtime change detected in ${table}:`, payload);
            fetchData();
          }
        )
        .subscribe();
    } else if (table === 'metrics') {
      // Periodic subtle real-time pulse simulation for metrics if Supabase is offline
      const interval = setInterval(() => {
        setData((prevData) => {
          if (!prevData || prevData.length === 0) return prevData;
          return prevData.map((item: any) => {
            if (item.id === 'm1') {
              // Pulse active students slightly
              const delta = Math.floor(Math.random() * 3) - 1;
              return { ...item, metric_value: Math.max(850, item.metric_value + delta) };
            }
            return item;
          });
        });
      }, 8000);

      return () => clearInterval(interval);
    }

    return () => {
      if (subscription && supabase) {
        supabase.removeChannel(subscription);
      }
    };
  }, [table, fetchData]);

  return { data, loading, error, refetch: fetchData };
}
