import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Eye, RotateCw, Monitor, Cpu, Shield, Sparkles, MapPin, Info } from 'lucide-react';

interface LabScene {
  id: string;
  name: string;
  title: string;
  image: string;
  description: string;
  pcs: number;
  specs: string;
  hotspots: {
    x: number;
    y: number;
    title: string;
    desc: string;
  }[];
}

const LAB_SCENES: LabScene[] = [
  {
    id: 'lab-rpl',
    name: 'Lab Software Engineering',
    title: 'Laboratorium Rekayasa Perangkat Lunak',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
    description: 'Laboratorium utama untuk praktikum Pemrograman Web, Mobile Development, Software Architecture, dan Basis Data dengan PC spesifikasi i7 & SSD.',
    pcs: 40,
    specs: 'Intel Core i7 13th Gen, 32GB RAM DDR5, NVMe 1TB, Dual Monitor Setup',
    hotspots: [
      { x: 25, y: 40, title: 'Server Rack Local', desc: 'Server lokal untuk testing deployment Docker & Supabase' },
      { x: 65, y: 55, title: 'Smart Workstation', desc: 'Dual-monitor PC untuk pengkodean frontend & backend' },
      { x: 80, y: 35, title: 'Interactive Projector', desc: 'Layar presentasi interaktif untuk asistensi praktikum' },
    ],
  },
  {
    id: 'lab-jaringan',
    name: 'Lab Cyber Security & Network',
    title: 'Laboratorium Keamanan Siber & Jaringan',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
    description: 'Dilengkapi perangkat MikroTik, Cisco Router/Switch, dan infrastruktur Cloud Security untuk praktikum Ethical Hacking & Network Monitoring.',
    pcs: 35,
    specs: 'Cisco Catalyst Switches, MikroTik CCR, Server Linux Security SOC',
    hotspots: [
      { x: 30, y: 50, title: 'MikroTik Router Board', desc: 'Modul praktikum konfigurasi OSPF, BGP, dan Firewall' },
      { x: 70, y: 45, title: 'SOC Monitoring Wall', desc: 'Layar terpusat analisis trafik Wireshark & Snort IDS' },
    ],
  },
  {
    id: 'lab-ai',
    name: 'Lab AI & IoT Innovation',
    title: 'Laboratorium Kecerdasan Buatan & IoT',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    description: 'Pusat riset Computer Vision, Deep Learning, dan prototyping alat IoT berbasis ESP32/Raspberry Pi dengan Workstation GPU NVIDIA RTX 4090.',
    pcs: 30,
    specs: 'NVIDIA RTX 4090 Workstations, ESP32 Microcontrollers, 3D Printers',
    hotspots: [
      { x: 40, y: 60, title: 'NVIDIA GPU Rig', desc: 'Deep Learning training rig untuk PyTorch & TensorFlow' },
      { x: 75, y: 50, title: 'IoT Prototyping Bench', desc: 'Solder station, Osiloskop, & koleksi sensor sensorik' },
    ],
  },
];

export const VirtualTour360: React.FC = () => {
  const [activeSceneId, setActiveSceneId] = useState<string>('lab-rpl');
  const [activeHotspot, setActiveHotspot] = useState<LabScene['hotspots'][0] | null>(null);
  const [rotation, setRotation] = useState<number>(0);

  const activeScene = LAB_SCENES.find((s) => s.id === activeSceneId) || LAB_SCENES[0];

  const handleRotate = () => {
    setRotation((prev) => (prev + 30) % 360);
  };

  return (
    <section id="virtualtour" className="py-16 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-extrabold uppercase tracking-widest">
              <Compass className="w-4 h-4" />
              <span>Interactive Virtual Tour 360°</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mt-1">
              Eksplor Fasilitas Laboratorium TI UMC
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Klik titik hot-spot interaktif untuk mempelajari spesifikasi dan perangkat laboratorium.
            </p>
          </div>

          {/* Scene Selector Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {LAB_SCENES.map((scene) => (
              <button
                key={scene.id}
                onClick={() => {
                  setActiveSceneId(scene.id);
                  setActiveHotspot(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 ${
                  activeSceneId === scene.id
                    ? 'bg-amber-500 text-slate-950 shadow-lg'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>{scene.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Virtual Tour Viewer Box */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950 h-[450px] sm:h-[520px] group">
          {/* Panoramic Image Stage */}
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out"
            style={{
              backgroundImage: `url('${activeScene.image}')`,
              transform: `scale(1.05) rotate(${rotation * 0.05}deg)`,
            }}
          />

          {/* Dark Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40 pointer-events-none" />

          {/* Control Bar Top Left */}
          <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
            <span className="px-3.5 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-amber-300 border border-slate-700 text-xs font-bold flex items-center space-x-1.5 shadow-md">
              <Eye className="w-4 h-4 text-amber-400" />
              <span>{activeScene.title}</span>
            </span>
            <button
              onClick={handleRotate}
              className="p-2 rounded-xl bg-slate-950/80 hover:bg-slate-800 text-slate-200 border border-slate-700 transition"
              title="Putar Panorama View"
            >
              <RotateCw className="w-4 h-4 text-amber-400" />
            </button>
          </div>

          {/* Interactive Hotspot Markers */}
          {activeScene.hotspots.map((spot, idx) => (
            <div
              key={idx}
              className="absolute z-20"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <button
                onClick={() => setActiveHotspot(spot)}
                className="relative group/spot flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-bold shadow-lg transform hover:scale-125 transition"
              >
                <span className="absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-75" />
                <MapPin className="w-4 h-4 relative z-10" />
              </button>
            </div>
          ))}

          {/* Hotspot Popup Card */}
          <AnimatePresence>
            {activeHotspot && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="absolute bottom-20 left-6 z-30 max-w-sm bg-slate-900/95 backdrop-blur-md border border-amber-500/40 p-4 rounded-2xl shadow-2xl text-xs"
              >
                <div className="flex items-center justify-between font-bold text-amber-400 mb-1">
                  <span className="flex items-center space-x-1">
                    <Info className="w-3.5 h-3.5" />
                    <span>{activeHotspot.title}</span>
                  </span>
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="text-slate-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <p className="text-slate-200 leading-relaxed">{activeHotspot.desc}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Info Bar inside Panorama */}
          <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
            <div className="space-y-1">
              <p className="text-slate-300 font-medium">{activeScene.description}</p>
              <p className="text-amber-300 font-semibold">Spesifikasi: {activeScene.specs}</p>
            </div>
            <div className="shrink-0 px-3 py-1.5 rounded-xl bg-blue-900/60 border border-blue-700/60 text-blue-200 font-bold flex items-center space-x-1.5">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>{activeScene.pcs} Unit PC Super Workstation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
