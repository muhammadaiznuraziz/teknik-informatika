export type TabType = 'home' | 'profil' | 'akademik' | 'mahasiswa' | 'alumni' | 'intelligent';

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  category: 'Pengumuman' | 'Prestasi' | 'Kegiatan' | 'Riset';
  image_url: string;
  published_date: string;
}

export interface DosenItem {
  id: string;
  name: string;
  nidn: string;
  position: string;
  expertise: string[];
  sinta_url: string;
  scholar_url: string;
  photo_url: string;
  email?: string;
}

export interface StudentProject {
  id: string;
  title: string;
  student_name: string;
  category: 'Web App' | 'Mobile App' | 'IoT' | 'AI';
  description: string;
  demo_url: string;
  github_url: string;
  supervisor: string;
  image_url?: string;
  tags?: string[];
}

export interface AlumniTracer {
  id: string;
  company_name: string;
  company_type: 'Pemerintah' | 'Startup' | 'Korporat' | 'BUMN' | 'Multinasional';
  position: string;
  alumni_name: string;
  grad_year: number;
  latitude: number;
  longitude: number;
  city: string;
  photo_url?: string;
}

export interface MetricItem {
  id: string;
  metric_name: string;
  metric_value: number;
  unit?: string;
  description?: string;
}

export interface MBKMPartner {
  id: string;
  name: string;
  logo_url: string;
  category: string;
  students_absorbed: number;
}

export interface Course {
  code: string;
  name: string;
  sks: number;
  semester: number;
  category: 'Wajib Prodi' | 'Peminatan AI' | 'Peminatan Web/Mobile' | 'Peminatan Jaringan' | 'Universitas';
  prerequisite?: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  quickReplies?: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    scores: {
      fullstack: number;
      data: number;
      network: number;
      ai: number;
    };
  }[];
}

export interface CareerRecommendation {
  title: string;
  key: string;
  badgeColor: string;
  description: string;
  skills: string[];
  suggestedCourses: string[];
  careerRoles: string[];
  averageSalary: string;
}
