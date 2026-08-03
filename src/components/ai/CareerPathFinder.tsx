import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle2, RotateCcw, ArrowRight, Compass, Award, BookOpen, GraduationCap } from 'lucide-react';
import { QuizQuestion, CareerRecommendation } from '../../types';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Aktivitas mana yang paling membuat Anda bersemangat saat memegang laptop?',
    options: [
      { label: 'Merancang tampilan aplikasi web yang cantik dan responsif.', scores: { fullstack: 3, data: 0, network: 0, ai: 0 } },
      { label: 'Menganalisis pola data angka, statistik, dan prediksi tren.', scores: { fullstack: 0, data: 3, network: 0, ai: 2 } },
      { label: 'Menyelidiki celah keamanan sistem dan merakit jaringan wifi/server.', scores: { fullstack: 0, data: 0, network: 3, ai: 0 } },
      { label: 'Melatih AI untuk mengenali foto wajah atau suara otomatis.', scores: { fullstack: 0, data: 2, network: 0, ai: 3 } },
    ],
  },
  {
    id: 2,
    question: 'Tipe proyek impian apa yang ingin Anda selesaikan untuk Skripsi/Tugas Akhir?',
    options: [
      { label: 'Sistem Informasi E-Commerce atau SaaS dengan React & Supabase.', scores: { fullstack: 3, data: 0, network: 0, ai: 0 } },
      { label: 'Aplikasi AI pendeteksi penyakit tanaman menggunakan Computer Vision.', scores: { fullstack: 0, data: 2, network: 0, ai: 3 } },
      { label: 'Dashboard Security Operations Center (SOC) pemantau serangan hacker.', scores: { fullstack: 0, data: 0, network: 3, ai: 0 } },
      { label: 'Analisis Sentiment opini publik Twitter/Social Media untuk keputusan bisnis.', scores: { fullstack: 0, data: 3, network: 0, ai: 1 } },
    ],
  },
  {
    id: 3,
    question: 'Bahasa pemrograman atau alat mana yang paling menarik perhatian Anda?',
    options: [
      { label: 'JavaScript / TypeScript, React, Tailwinds CSS, Node.js.', scores: { fullstack: 3, data: 0, network: 0, ai: 0 } },
      { label: 'Python, PyTorch, TensorFlow, Pandas, Jupyter Notebook.', scores: { fullstack: 0, data: 3, network: 0, ai: 3 } },
      { label: 'Cisco IOS, MikroTik Winbox, Wireshark, Linux Bash Scripting.', scores: { fullstack: 0, data: 0, network: 3, ai: 0 } },
      { label: 'Flutter / React Native & RESTful API Backend.', scores: { fullstack: 2, data: 0, network: 0, ai: 1 } },
    ],
  },
  {
    id: 4,
    question: 'Bagaimana pendekatan Anda dalam memecahkan masalah teka-teki logika?',
    options: [
      { label: 'Membaginya menjadi komponen antarmuka yang tersusun rapi.', scores: { fullstack: 3, data: 0, network: 0, ai: 0 } },
      { label: 'Mencari hubungan rumus matematis dan probabilitas di balik data.', scores: { fullstack: 0, data: 3, network: 0, ai: 2 } },
      { label: 'Menutup semua pintu lalu lintas yang mencurigakan secara sistematis.', scores: { fullstack: 0, data: 0, network: 3, ai: 0 } },
      { label: 'Mencoba berbagai algoritma pencarian sampai menemukan solusi optimal.', scores: { fullstack: 0, data: 1, network: 0, ai: 3 } },
    ],
  },
  {
    id: 5,
    question: 'Lingkungan praktikum laboratorium UMC mana yang paling Anda idamkan?',
    options: [
      { label: 'Lab Software Engineering dengan dual-monitor setup.', scores: { fullstack: 3, data: 0, network: 0, ai: 0 } },
      { label: 'Lab Cyber Security dengan rack server dan switch Cisco.', scores: { fullstack: 0, data: 0, network: 3, ai: 0 } },
      { label: 'Lab AI & IoT dengan workstation NVIDIA RTX 4090.', scores: { fullstack: 0, data: 2, network: 0, ai: 3 } },
    ],
  },
];

const RECOMMENDATIONS: Record<string, CareerRecommendation> = {
  fullstack: {
    title: 'Full-Stack Software Engineer & Web Architect',
    key: 'fullstack',
    badgeColor: 'bg-blue-500/10 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-700',
    description: 'Berdasarkan jawaban Anda, Anda sangat cocok menjadi Full-Stack Web/Mobile Developer. Anda memiliki minat kuat dalam membangun antarmuka pengguna interaktif dan arsitektur backend berskala tinggi.',
    skills: ['React / Next.js', 'Node.js / Express', 'Supabase & PostgreSQL', 'Tailwind CSS & State Management'],
    suggestedCourses: ['Pemrograman Web Lanjut (Semester 4)', 'Pemrograman Mobile (Semester 5)', 'Pengujian Perangkat Lunak (Semester 6)'],
    careerRoles: ['Frontend Engineer', 'Backend Developer', 'Full-Stack Developer'],
    averageSalary: 'Rp 8.000.000 - Rp 18.000.000 / Bulan',
  },
  data: {
    title: 'Data Scientist & Big Data Analyst',
    key: 'data',
    badgeColor: 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700',
    description: 'Anda berorientasi pada data, angka, dan statistik. Karir sebagai Data Scientist atau Data Engineer akan memungkinkan Anda mengubah tumpukan angka menjadi keputusan strategis bernilai jutaan rupiah.',
    skills: ['Python Data Stack (Pandas, NumPy)', 'Data Visualization (PowerBI)', 'SQL Querying', 'Predictive Analytics'],
    suggestedCourses: ['Aljabar Linier & Matriks (Semester 2)', 'Basis Data DBMS (Semester 3)', 'Kecerdasan Buatan (Semester 4)'],
    careerRoles: ['Data Scientist', 'Data Engineer', 'Business Intelligence Analyst'],
    averageSalary: 'Rp 9.000.000 - Rp 20.000.000 / Bulan',
  },
  network: {
    title: 'Cyber Security Analyst & Cloud Network Specialist',
    key: 'network',
    badgeColor: 'bg-rose-500/10 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-700',
    description: 'Anda adalah seorang penjaga benteng siber alami! Karir di bidang Cyber Security, Penetration Testing, dan Cloud Networking menjanjikan tantangan seru untuk melindungi infrastruktur perusahaan.',
    skills: ['Cisco & MikroTik Routing', 'Penetration Testing (Kali Linux)', 'Firewall & VPN Configuration', 'Wireshark SOC Monitoring'],
    suggestedCourses: ['Jaringan Komputer (Semester 3)', 'Keamanan Siber & Kriptografi (Semester 4)', 'Cloud Computing (Semester 5)'],
    careerRoles: ['Ethical Hacker / PenTester', 'Network Engineer', 'Security Operations Center (SOC) Analyst'],
    averageSalary: 'Rp 10.000.000 - Rp 22.000.000 / Bulan',
  },
  ai: {
    title: 'AI & Machine Learning Engineer',
    key: 'ai',
    badgeColor: 'bg-purple-500/10 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-700',
    description: 'Anda berada di garda terdepan revolusi Artificial Intelligence! Anda berpotensi besar merancang sistem Computer Vision, Large Language Models (LLM), dan solusi IoT pintar.',
    skills: ['PyTorch & TensorFlow', 'Computer Vision (CNN)', 'Natural Language Processing (NLP)', 'ESP32 IoT Integration'],
    suggestedCourses: ['Kecerdasan Buatan (Semester 4)', 'Machine Learning & Deep Learning (Semester 5)', 'IoT & Smart System (Semester 6)'],
    careerRoles: ['AI Research Engineer', 'Computer Vision Specialist', 'IoT Systems Developer'],
    averageSalary: 'Rp 11.000.000 - Rp 25.000.000 / Bulan',
  },
};

export const CareerPathFinder: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState({ fullstack: 0, data: 0, network: 0, ai: 0 });
  const [result, setResult] = useState<CareerRecommendation | null>(null);

  const handleOptionSelect = (optionScores: QuizQuestion['options'][0]['scores']) => {
    const updatedScores = {
      fullstack: scores.fullstack + optionScores.fullstack,
      data: scores.data + optionScores.data,
      network: scores.network + optionScores.network,
      ai: scores.ai + optionScores.ai,
    };
    setScores(updatedScores);

    if (currentQuestionIndex + 1 < QUESTIONS.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Calculate highest scoring key
      let maxKey: 'fullstack' | 'data' | 'network' | 'ai' = 'fullstack';
      let maxScore = -1;

      (Object.keys(updatedScores) as Array<keyof typeof updatedScores>).forEach((key) => {
        if (updatedScores[key] > maxScore) {
          maxScore = updatedScores[key];
          maxKey = key;
        }
      });

      const recommendation = RECOMMENDATIONS[maxKey];
      setResult(recommendation);

      // Trigger Celebration Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setScores({ fullstack: 0, data: 0, network: 0, ai: 0 });
    setResult(null);
  };

  const currentQ = QUESTIONS[currentQuestionIndex];

  return (
    <section id="ai-career" className="py-16 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-900 dark:text-amber-400 text-xs font-bold mb-2 border border-blue-200 dark:border-slate-700">
            <Compass className="w-4 h-4 text-amber-500" />
            <span>Kuis Adaptif Rekomendasi Karir</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Career Path Finder TI UMC
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Jawab 5 pertanyaan singkat untuk menemukan bidang peminatan spesialisasi yang paling cocok dengan potensi Anda.
          </p>
        </div>

        {!result ? (
          /* Question Box */
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-700">
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                Pertanyaan {currentQuestionIndex + 1} dari {QUESTIONS.length}
              </span>
              <div className="w-32 h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-900 to-amber-500 transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
              {currentQ.question}
            </h3>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(opt.scores)}
                  className="w-full text-left p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/40 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium text-xs sm:text-sm transition flex items-center justify-between group"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-1 transition shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Result Card */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-8 sm:p-10 border border-amber-500/40 shadow-2xl relative overflow-hidden"
          >
            <div className="flex items-center space-x-2 text-amber-500 text-xs font-bold uppercase mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Rekomendasi Spesialisasi Terbaik</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {result.title}
            </h3>

            <p className="mt-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {result.description}
            </p>

            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700/80 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-extrabold text-blue-900 dark:text-amber-400 uppercase tracking-wider mb-2">
                  Kemampuan Kunci yang Diperlukan:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {result.skills.map((s, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-extrabold text-blue-900 dark:text-amber-400 uppercase tracking-wider mb-2">
                  Matakuliah Pendukung Utama di UMC:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {result.suggestedCourses.map((c, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Estimasi Gaji Industri: <strong className="text-amber-600 dark:text-amber-400">{result.averageSalary}</strong>
              </div>

              <button
                onClick={handleReset}
                className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs flex items-center space-x-2 transition"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Kuis</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
