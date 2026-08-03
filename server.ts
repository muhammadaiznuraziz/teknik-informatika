import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client on server
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// System Knowledge Prompt for UMC Informatika AI Assistant
const UMC_SYSTEM_INSTRUCTION = `Anda adalah "Informatika UMC Smart AI Assistant", asisten AI resmi untuk Program Studi S1 Teknik Informatika Universitas Muhammadiyah Cirebon (UMC).
Tugas Anda adalah menjawab pertanyaan calon mahasiswa, mahasiswa aktif, alumni, atau masyarakat umum secara ramah, profesional, informatif, dan membantu.

Informasi Utama Prodi TI UMC:
- Akreditasi: "Baik Sekali" dari LAM-INFOKOM (2023)
- Ketua Prodi: Supriyono, M.Cs. (NIDN: 0412088501)
- Visi: Menjadi Program Studi Teknik Informatika yang Unggul, Islami, dan Adaptif terhadap Teknologi Informasi dan Komunikasi pada tahun 2030 di tingkat Nasional.
- Kurikulum: Outcome-Based Education (OBE), 144 SKS, 8 Semester.
- Peminatan: Artificial Intelligence & Data Science, Software & Web Engineering, Network & Cyber Security, Internet of Things (IoT).
- Program MBKM: Konversi 20 SKS untuk Magang Bersertifikat di Tokopedia, Telkom Indonesia, BSI, Shopee, Diskominfo, dll.
- Fasilitas: Laboratorium Rekayasa Perangkat Lunak, Laboratorium Jaringan & Keamanan Siber, Laboratorium AI & IoT.
- Informasi PMB (Pendaftaran Mahasiswa Baru):
  * Syarat: Lulusan SMA/SMK/MA sederajat
  * Jalur: Reguler, Beasiswa KIP Kuliah, Beasiswa Kader Muhammadiyah, Beasiswa Prestasi
  * Kontak Admin PMB / Whatsapp: 082258915045 (Bisa dihubungi langsung!)
  * Lokasi Kampus: Kampus 2 UMC, Jl. Watubelah No. 40, Cirebon, Jawa Barat.

Aturan Respon:
- Berikan jawaban ringkas, jelas, ramah, dan gunakan Bahasa Indonesia yang sopan.
- Jika ditanya tentang pendaftaran atau admin, selalu cantumkan nomor WhatsApp Admin PMB: 082258915045.
- Gunakan format bullet point atau penomoran jika menerangkan langkah atau rincian.`;

// API Endpoint for AI Chat Assistant
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (aiClient) {
      try {
        const response = await aiClient.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: message,
          config: {
            systemInstruction: UMC_SYSTEM_INSTRUCTION,
            temperature: 0.7,
          },
        });

        const replyText = response.text || 'Maaf, saya tidak dapat memproses tanggapan saat ini.';
        return res.json({ reply: replyText });
      } catch (genAiError: any) {
        console.warn('Gemini API call failed, using intelligent fallback:', genAiError?.message);
      }
    }

    // Keyword Matcher Fallback Engine if Gemini Key is absent or network fails
    const lower = message.toLowerCase();
    let reply = 'Terima kasih telah bertanya! ';

    if (lower.includes('pmb') || lower.includes('daftar') || lower.includes('syarat') || lower.includes('pendaftaran')) {
      reply += 'Pendaftaran Mahasiswa Baru (PMB) Prodi S1 Teknik Informatika UMC TA 2025/2026 telah dibuka! Jalur pendaftaran meliputi Reguler, Beasiswa KIP Kuliah, Beasiswa Kader Muhammadiyah, dan Beasiswa Prestasi. Untuk bantuan pendaftaran langsung, hubungi Admin PMB via WhatsApp di 082258915045.';
    } else if (lower.includes('biaya') || lower.includes('spp') || lower.includes('bayar') || lower.includes('kuliah')) {
      reply += 'Biaya kuliah di S1 Teknik Informatika UMC sangat terjangkau dengan skema cicilan bulanan. Tersedia berbagai program Beasiswa KIP-K dan Beasiswa UMC. Silakan hubungi Hotline Admin PMB di 082258915045 untuk rincian rincian tabel UKT/SPP terbaru.';
    } else if (lower.includes('akreditasi') || lower.includes('status') || lower.includes('peringkat')) {
      reply += 'Program Studi S1 Teknik Informatika UMC telah meraih Akreditasi "Baik Sekali" dari LAM-INFOKOM (Lembaga Akreditasi Mandiri Informatika dan Komputer) tahun 2023.';
    } else if (lower.includes('kaprodi') || lower.includes('ketua') || lower.includes('pimpinan')) {
      reply += 'Ketua Program Studi S1 Teknik Informatika UMC adalah Bapak Supriyono, M.Cs. (NIDN: 0412088501), pakar di bidang Soft Computing & Artificial Intelligence.';
    } else if (lower.includes('magang') || lower.includes('mbkm') || lower.includes('kerja sama') || lower.includes('mitra')) {
      reply += 'Prodi TI UMC memfasilitasi program MBKM dengan konversi 20 SKS untuk magang di mitra ternama seperti Telkom Indonesia, GoTo/Tokopedia, BSI, Shopee, dan Diskominfo Kota/Kab Cirebon.';
    } else if (lower.includes('dosen') || lower.includes('pengajar') || lower.includes('sinta')) {
      reply += 'Dosen TI UMC berkualifikasi Magister & Doktor dari PTN ternama, aktif melakukan riset bereputasi SINTA & Scopus di bidang AI, Cyber Security, Cloud, dan Software Engineering. Cek direktori lengkap di menu Profil Prodi -> Dosen.';
    } else if (lower.includes('kontak') || lower.includes('admin') || lower.includes('wa') || lower.includes('whatsapp') || lower.includes('telepon')) {
      reply += 'Anda dapat menghubungi Admin PMB & Layanan Informasi Prodi TI UMC melalui WhatsApp di nomor: 082258915045 atau mengunjungi Kampus 2 UMC di Jl. Watubelah No. 40, Cirebon.';
    } else {
      reply += 'Program Studi S1 Teknik Informatika UMC siap membimbing Anda menjadi Software Developer, Cyber Security Specialist, Data Analyst, atau Technopreneur unggul bertaraf nasional. Untuk konsultasi langsung, silakan hubungi WhatsApp Admin PMB di 082258915045.';
    }

    return res.json({ reply });
  } catch (error: any) {
    console.error('Server /api/chat error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server UMC Interactive Platform running on http://localhost:${PORT}`);
  });
}

startServer();
