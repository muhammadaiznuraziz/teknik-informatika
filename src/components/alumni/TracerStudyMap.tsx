import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Loader2 } from 'lucide-react';
import { useSupabaseFetch } from '../../hooks/useSupabaseFetch';
import { useTheme } from '../../context/ThemeContext';
import { AlumniTracer } from '../../types';

// Helper component untuk mengatasi bug render tile abu-abu / map sizing di Leaflet React
const MapResizeHandler: React.FC = () => {
  const map = useMap();
  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 250);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
};

// Custom Leaflet Pin disesuaikan dengan skema warna Primary Maroon & Accent Gold
const customPinIcon = L.divIcon({
  className: 'custom-leaflet-pin',
  html: `<div style="
    background-color: var(--color-primary, #800000);
    border: 2px solid var(--color-accent, #f59e0b);
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  ">
    <div style="width: 10px; height: 10px; background-color: var(--color-accent, #f59e0b); border-radius: 50%;"></div>
  </div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

export const TracerStudyMap: React.FC = () => {
  const { data: alumniList, loading } = useSupabaseFetch<AlumniTracer>('alumni_tracer');
  const { theme } = useTheme();

  const safeAlumniList = alumniList || [];
  const defaultCenter: [number, number] = [-6.3, 107.0]; // Cirebon - Jakarta Corridor

  return (
    <section id="tracer" className="py-20 bg-background dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-rose-500/10 text-primary dark:text-rose-400 text-xs font-bold mb-3 border border-primary/20 dark:border-rose-500/20 backdrop-blur-sm">
              <MapPin className="w-4 h-4 text-accent" />
              <span>Interactive Leaflet Tracer Map</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground dark:text-white tracking-tight">
              Sebaran Karir Alumni TI UMC di Indonesia
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Klik pada penanda peta (pin) untuk melihat lokasi instansi, perusahaan, dan posisi alumni.
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs font-bold text-slate-600 dark:text-slate-400 px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <span className="w-3 h-3 rounded-full bg-primary border-2 border-accent inline-block shadow-sm" />
            <span>Lokasi Karir Terverifikasi ({safeAlumniList.length} Titik)</span>
          </div>
        </div>

        {/* Map Container Box with Strict Sizing */}
        <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl h-[520px] w-full relative z-10 bg-slate-100 dark:bg-slate-900">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Memuat Peta Sebaran Alumni...</p>
            </div>
          ) : (
            <MapContainer
              center={defaultCenter}
              zoom={7}
              scrollWheelZoom={false}
              style={{ width: '100%', height: '100%', zIndex: 1 }}
            >
              <MapResizeHandler />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url={
                  theme === 'dark'
                    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
                    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                }
              />

              {safeAlumniList.map((alumni) => (
                <Marker
                  key={alumni.id}
                  position={[alumni.latitude, alumni.longitude]}
                  icon={customPinIcon}
                >
                  <Popup className="custom-leaflet-popup">
                    <div className="p-2 text-slate-900 dark:text-slate-100 font-sans min-w-[200px]">
                      <div className="px-2.5 py-0.5 rounded-full bg-accent/20 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold inline-block mb-1.5 border border-accent/30">
                        {alumni.company_type}
                      </div>
                      <h4 className="font-extrabold text-sm text-foreground dark:text-white">{alumni.company_name}</h4>
                      <p className="text-xs font-bold text-primary dark:text-rose-400 mt-0.5">{alumni.position}</p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1.5 pt-1.5 border-t border-slate-100 dark:border-slate-800">
                        Alumni: <strong className="text-foreground dark:text-white">{alumni.alumni_name}</strong> (Lulus {alumni.grad_year})
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Lokasi: {alumni.city}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          )}
        </div>

      </div>
    </section>
  );
};

export default TracerStudyMap;