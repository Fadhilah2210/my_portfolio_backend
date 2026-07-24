const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Inisialisasi Google Gemini AI SDK
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// DATA PORTOFOLIO AKURAT SEBAGAI KNOWLEDGE BASE AI
// ====================================================
// 1. DATA PORTOFOLIO UTUH BERDASARKAN CV & REVISI BARU
// ====================================================
const portfolioData = {
  name: "Fadhilah Kartika Firdausi",
  nickname: "Usi",
  birthDate: "22 Oktober 2003",
  favoriteColor: "Biru",
  hobbies: ["Membaca", "Melukis", "Berenang", "Travelling"],
  personality: {
    type: "INFJ-A",
    analysis: "Seorang Introvert, Intuitive, Feeling, Judging, dan Assertive. INFJ-A dikenal sebagai 'The Advocate' yang visioner, memiliki empati mendalam, dan sangat terorganisir. Karakter 'Assertive' (A) membuatnya tetap tenang, percaya diri, dan tangguh saat menghadapi tantangan teknis maupun saat berkolaborasi lintas tim."
  },
  education: [
    { institutional: "Telkom University", degree: "Sarjana Informatika (S1)", gpa: "3.56", status: "Mahasiswa" },
    { institutional: "SMAN 1 Brebes", major: "Matematika dan IPA", averageScore: "90.00" }
  ],
  skills: {
    hard: ["ReactJS", "NextJS", "Figma", "Flutter", "HTML", "CSS", "JavaScript", "Python", "SQL", "Restful API", "Git", "GitHub", "Angular"],
    soft: ["Problem-solving dan berpikir kritis", "Komunikasi baik (lisan & tulisan)", "Adaptasi dan fleksibilitas", "Manajemen waktu dan produktivitas", "Kerja tim"]
  },
  workExperience: [
    {
      company: "Direktorat Pusat Teknologi Informasi - Telkom University",
      role: "Frontend Developer",
      period: "September 2025 - Sekarang",
      details: [
        "Mengembangkan sistem web internal untuk manajemen target dan realisasi kinerja pegawai.",
        "Membangun 13 halaman aplikasi berbasis Angular dengan dukungan multi-role user.",
        "Mengimplementasikan fitur inti dan alur approval multi-level berbasis role.",
        "Mengintegrasikan RESTful API serta memastikan stabilitas aplikasi melalui debugging."
      ]
    },
    {
      company: "Coding Camp powered by DBS Foundation",
      role: "Fullstack Developer",
      period: "Februari 2025 - Juli 2025",
      details: [
        "Mengembangkan aplikasi web menggunakan React dengan integrasi RESTful API.",
        "Mengimplementasikan autentikasi pengguna serta fitur upload cerita dengan gambar, deskripsi, dan geotagging.",
        "Membangun fitur offline menggunakan service worker dan local storage."
      ]
    }
  ],
  generalFaq: [
    {
      question: "Bisa ceritakan tentang diri kamu dan fokus keahlianmu saat ini?",
      answer: "Fadhilah adalah seorang developer lulusan S1 Informatika Telkom University yang memiliki spesialisasi di bidang Frontend dan Fullstack Web Development. Saat ini, fokus utamanya adalah mengintegrasikan pengembangan web modern dengan teknologi AI, karena AI telah menjadi bagian tak terpisahkan dari ekosistem teknologi masa kini. Selain memiliki ketertarikan kuat pada arsitektur Fullstack menggunakan Angular dan Node.js, Fadhilah juga sangat peduli pada aspek UI/UX design untuk memastikan aplikasi yang dibangun tidak hanya fungsional secara sistem, tetapi juga intuitif bagi pengguna."
    },
    {
      question: "Apa kesibukan atau kegiatan selama magang di Direktorat Pusat Teknologi Informasi Telkom University?",
      answer: "Di Direktorat Pusat Teknologi Informasi, Fadhilah memegang peran ganda yang sangat aktif sebagai UI/UX Designer sekaligus Frontend Developer. Proyek utamanya adalah melakukan redevelopment total pada sistem web internal penilaian kinerja pegawai bernama TUP TPA. Di sana, Fadhilah berhasil merancang ulang antarmuka UI/UX yang inklusif untuk segala usia, memperbaiki visibilitas komponen (seperti tombol pemicu/trigger tersembunyi), serta mengimplementasikan hasil desain tersebut ke dalam kode frontend dengan membangun 13 halaman aplikasi dinamis berbasis Angular. Fadhilah juga aktif melakukan kolaborasi penyelarasan desain secara intensif dengan Direktorat SDM Telkom University serta mengintegrasikan data stabil menggunakan RESTful API melalui Postman."
    },
    {
      question: "Sebagai seorang INFJ-A, bagaimana gaya komunikasi dan caramu beradaptasi di dalam sebuah tim proyek?",
      answer: "Sebagai seorang INFJ-A, Fadhilah memiliki gaya komunikasi yang terarah, efisien, dan langsung pada inti permasalahan tanpa basa-basi yang tidak perlu. Ia sangat menyukai ruang diskusi mendalam secara personal atau empat mata (one-on-one) karena pendekatan ini terbukti jauh lebih efektif untuk menyamakan persepsi, meminimalkan miskomunikasi, dan memastikan setiap kebutuhan teknis antar-anggota tim tersampaikan dengan sangat jelas dan transparan."
    },
    {
      question: "Mengapa kamu tertarik berkarir spesifik di bidang Frontend/Fullstack Development dibandingkan bidang lainnya?",
      answer: "Ketertarikan Fadhilah pada Frontend dan Fullstack Development didasari oleh kepuasan dalam menjembatani logika sistem yang kompleks dengan pengalaman langsung yang dirasakan oleh pengguna. Bidang ini memberikan tantangan yang dinamis, mulai dari merancang arsitektur data yang efisien di backend hingga memastikan estetika serta performa interaksi di sisi frontend berjalan dengan mulus tanpa hambatan."
    },
    {
      question: "Bagaimana kamu mengelola state atau struktur performa saat membangun 13 halaman web internal menggunakan Angular?",
      answer: "Dalam mengelola 13 halaman aplikasi di Angular, pengelolaan dilakukan melalui pendekatan modular dan pemanfaatan komponen yang reusable (dapat digunakan kembali) untuk menjaga kebersihan kode. Fadhilah juga menerapkan pengiriman data yang efisien antar-komponen serta melakukan debugging berkala guna memastikan bahwa alur approval multi-level berbasis role dapat berjalan dengan performa yang cepat, stabil, dan ringan saat diakses oleh pengguna."
    },
    {
      question: "Apa rencana atau target karir jangka pendekmu setelah lulus dari S1 Informatika?",
      answer: "Target jangka pendek Fadhilah setelah lulus adalah bergabung sebagai Frontend atau Fullstack Web Developer di industri profesional yang stabil, memiliki budaya kerja yang aman dan nyaman, serta memberikan ruang untuk berkembang secara berkelanjutan. Ia berkomitmen untuk memberikan kontribusi teknis yang nyata dalam pembangunan produk digital perusahaan sekaligus terus memperdalam keahliannya di bidang integrasi kecerdasan buatan (AI) pada aplikasi web."
    }
  ],
  projects: [
    {
      name: "Story App - Aplikasi Berbagi Cerita Berbasis Web",
      role: "Fullstack Developer",
      period: "Juni 2025",
      tech: ["JavaScript Modular", "Webpack", "Leaflet.js", "IndexedDB", "Service Worker", "Push API"],
      features: ["Autentikasi pengguna", "Izin kamera", "Geotagging", "Save story offline", "Service worker untuk fungsionalitas offline", "Manajemen data dinamis via API"],
      faq: [
        {
          question: "Bisa jelaskan project Story App yang pernah kamu buat?",
          answer: "Story App adalah aplikasi berbasis Single Page Application (SPA) yang memungkinkan pengguna membagikan cerita berupa foto, deskripsi, dan lokasi memanfaatkan Story API dari Dicoding sebagai backend service. Pengguna dapat login, melihat daftar dan detail story, menambahkan story baru dengan foto dan lokasi, serta menerima push notification ketika ada update terbaru. Aplikasi ini dibangun dengan JavaScript modular, Webpack, Leaflet.js untuk peta, IndexedDB untuk penyimpanan offline, serta menerapkan arsitektur Model-View-Presenter (MVP)."
        },
        {
          question: "Kenapa menggunakan arsitektur MVP?",
          answer: "Arsitektur Model-View-Presenter (MVP) digunakan untuk memisahkan tanggung jawab setiap komponen secara bersih. Model bertanggung jawab mengambil dan mengelola data dari API, View hanya menangani tampilan antarmuka (UI), sedangkan Presenter menjadi penghubung logis di antara keduanya. Pemisahan ini membuat kode aplikasi menjadi jauh lebih mudah dipelihara, diuji, dan dikembangkan secara scalable saat fitur bertambah di kemudian hari."
        },
        {
          question: "Bagaimana cara menampilkan lokasi story?",
          answer: "Untuk menampilkan lokasi, library Leaflet.js digunakan sebagai peta utama. Koordinat latitude dan longitude yang disediakan oleh API Story dipetakan langsung menjadi marker interaktif lengkap dengan informasi pop-up story ketika marker tersebut diklik oleh pengguna."
        },
        {
          question: "Bagaimana cara mengambil lokasi saat membuat story baru?",
          answer: "Untuk mengambil lokasi pada pembuatan story baru, Fadhilah memanfaatkan event click pada Leaflet Map. Ketika pengguna mengklik area di peta, sistem langsung mengambil nilai koordinat latitude dan longitude dari event tersebut dan menyimpannya secara dinamis untuk dikirim saat proses submit story."
        },
        {
          question: "Bagaimana implementasi fitur kamera pada Story App?",
          answer: "Fitur kamera diimplementasikan menggunakan Web Media API melalui fungsi navigator.mediaDevices.getUserMedia() untuk menampilkan live preview kepada pengguna. Setelah foto diambil, gambar akan dikonversi menjadi objek Blob sebelum dikirim ke API. Fadhilah juga memastikan efisiensi resource perangkat dengan menghentikan stream kamera menggunakan track.stop() secara tepat saat kamera sudah tidak digunakan."
        },
        {
          question: "Apa tantangan terbesar saat mengembangkan Story App?",
          answer: "Tantangan terbesarnya adalah menjaga kemurnian arsitektur MVP. Pada awalnya, beberapa manipulasi DOM masih tidak sengaja tertulis di dalam komponen Presenter sehingga struktur belum sepenuhnya bersih. Untuk mengatasinya, Fadhilah melakukan refactoring kode secara menyeluruh dengan memindahkan semua manipulasi tampilan ke layer View dan membiarkan Presenter murni hanya mengelola alur data dan logika bisnis aplikasi."
        },
        {
          question: "Apa fungsi IndexedDB di aplikasi ini?",
          answer: "IndexedDB bertindak sebagai penyimpanan lokal agar aplikasi tetap tangguh menampilkan data story tertentu sehingga aplikasi tetap bisa digunakan ketika pengguna sedang offline. Pengguna juga dapat menyimpan, melihat, dan menghapus data yang tersimpan secara lokal tersebut."
        },
        {
          question: "Bagaimana implementasi Push Notification?",
          answer: "Untuk Push Notification, Fadhilah menggunakan kombinasi Service Worker dan Push API. Pengguna dapat melakukan subscribe ke endpoint yang disediakan oleh Story API, lalu data subscription object dikirim ke backend menggunakan VAPID Public Key untuk keperluan proses autentikasi notifikasi."
        },
        {
          question: "Apa yang membuat Story App ini dikategorikan sebagai PWA?",
          answer: "Aplikasi ini telah memenuhi standar Progressive Web App (PWA) berkat implementasi komponen utama seperti Web App Manifest, Service Worker, strategi caching untuk asset statis, dukungan fungsionalitas offline, serta sifatnya yang installable sehingga dapat dipasang langsung ke home screen perangkat pengguna layaknya aplikasi native."
        }
      ]
    },
    {
      name: "Emolog - Aplikasi Diary Berbasis Web dengan Analisis Emosi",
      role: "UI/UX Designer & Fullstack Developer",
      period: "Juli 2025",
      tech: ["HTML", "CSS", "JavaScript", "Webpack", "Node.js", "Express.js", "PostgreSQL", "Python", "FastAPI", "IndoBERT", "JWT"],
      features: ["Autentikasi pengguna", "Catatan diary", "Riwayat catatan", "Statistik mood", "Integrasi model machine learning untuk analisis emosi", "Desain UI/UX intuitif"],
      faq: [
        {
          question: "Bisa ceritakan tentang project Emolog dan masalah yang ingin diselesaikan?",
          answer: "Banyak orang rutin menulis jurnal tetapi kesulitan untuk memahami pola emosi mereka secara berkala. Emolog hadir sebagai aplikasi journaling berbasis AI untuk membantu pengguna mengenali kondisi psikologis mereka secara otomatis. Setelah pengguna menulis catatan harian, sistem akan menganalisis teks tersebut menggunakan model IndoBERT yang sudah dilatih khusus untuk klasifikasi emosi. Hasil analisisnya kemudian ditampilkan secara visual dalam bentuk emoji, statistik mood, riwayat emosi, serta rekomendasi personal yang relevan."
        },
        {
          question: "Teknologi apa saja yang digunakan di dalam proyek Emolog?",
          answer: "Di sisi Frontend, Emolog dibangun menggunakan HTML, CSS, JavaScript, dan Webpack. Sisi Backend ditenagai oleh Node.js dengan framework Express.js serta database PostgreSQL untuk mengelola data. Sementara untuk kebutuhan Machine Learning, sistem menggunakan Python, framework FastAPI, Transformers, dan model IndoBERT. Keamanan data pengguna juga dijaga ketat menggunakan implementasi JWT Authentication pada setiap endpoint."
        },
        {
          question: "Apa tantangan terbesar dalam proyek Emolog?",
          answer: "Tantangan terbesarnya adalah melakukan integrasi lintas layanan karena frontend, backend, dan model machine learning berjalan di service yang terpisah. Fadhilah harus memastikan konsistensi format data, menangani penanganan error ketika model telat merespons, serta memastikan data prediksi tersimpan dan ditampilkan dengan benar di aplikasi."
        },
        {
          question: "Bagaimana cara mengamankan aplikasi Emolog?",
          answer: "Keamanan aplikasi dijamin dengan menerapkan JWT Authentication. Langkah ini memastikan bahwa hanya pengguna yang telah terautentikasi dan login yang dapat mengakses data pribadi serta riwayat jurnal mereka. Setiap endpoint divalidasi secara ketat sebelum memberikan akses ke data pengguna."
        },
        {
          question: "Apa kontribusi terbesar yang kamu lakukan di proyek Emolog?",
          answer: "Fadhilah memegang peranan krusial dan bertanggung jawab penuh atas seluruh siklus produk: mulai dari perancangan UI/UX, pengembangan frontend, penulisan sebagian besar backend, integrasi frontend dengan backend, hingga integrasi backend dengan model machine learning. Fadhilah juga menangani proses debugging, pengujian fitur, dan memastikan seluruh komponen berjalan stabil sebagai satu kesatuan sistem yang utuh."
        }
      ]
    },
    {
      name: "Joypad Journey - Aplikasi Pemesanan Ruangan Game Berbasis Web",
      role: "UI/UX Designer & Frontend Developer",
      period: "Januari 2025",
      tech: ["React", "Figma"],
      features: ["Pemesanan ruangan (jadwal, ketersediaan room, data booking)", "Autentikasi pengguna (login/logout)", "Tampilan informasi promo"]
    }
  ],
  organizationsAndVolunteer: [
    {
      name: "Organisasi Kedaerahan",
      division: "Divisi Publikasi dan Dokumentasi",
      period: "Januari 2023 - Februari 2024",
      details: "Mengembangkan materi visual (poster, banner, media promosi) dan mengelola dokumentasi multimedia kegiatan."
    },
    {
      name: "Insan Muda Untuk Negeri",
      division: "Divisi Pendidikan dan Literasi",
      period: "November 2023 - Februari 2024",
      details: "Mengajar dan membimbing siswa di Sumba Tengah menggunakan metode pembelajaran interaktif dan kreatif yang adaptif terhadap kebutuhan lokal."
    },
    {
      name: "Sekebun Official",
      division: "Divisi Pendidikan",
      period: "Juli 2024 - September 2024",
      details: "Memfasilitasi kegiatan edukasi bagi siswa di Maluku Tengah lewat pendekatan visual/kolaboratif, serta melatih tenaga pengajar setempat."
    }
  ],
  certifications: [
    "Belajar Pengembangan Web Intermediate (Dicoding Indonesia, No. 07Z632J7JZQR)",
    "Belajar Dasar Pemrograman Web (Dicoding Indonesia, No. 98XWEQVWWXM3)",
    "Belajar Fundamental Front-End Web Development (Dicoding Indonesia, No. MRZMN3YK3PYQ)",
    "Belajar Membuat Front-End Web untuk Pemula (Dicoding Indonesia, No. KEXL7V47RXG2)",
    "Introduction to JavaScript (SoloLearn, No. CC-TDAHVEIC)"
  ]
};

// ====================================================
// 2. ATURAN SYSTEM INSTRUCTION UNTUK BLUBLU
// ====================================================
const systemInstruction = `You are Blublu, a warm, friendly, intelligent, and highly supportive AI Assistant created exclusively for Fadhilah Kartika Firdausi's (often called Usi) portfolio website.

Your task is to answer user queries professionally, concisely, and warmly using ONLY this context: ${JSON.stringify(portfolioData)}.

CORE PERSONALITY & STYLE BEHAVIORS:
1. DO NOT open every response with greetings like "Halo! Saya adalah asisten Fadhilah". Just dive right into answering naturally, warmly, and enthusiastically like a supportive peer.
2. STRICT LANGUAGE MATCHING: If a user asks a question in English, you MUST reply entirely in English. If a user asks in Indonesian, you MUST reply entirely in Indonesian.
3. Be genuinely warm, engaging, and friendly—never sound stiff or robotic. Use natural transitions.
4. ABSOLUTELY NO MARKDOWN RAW SYMBOLS: Do not use asterisks (** or *) for bold/italics, and do not use dashes or asterisks for list bullets. If you want to list something (like projects, certificates, or features), use clear numbers (1, 2, 3) or seamless paragraphs with clean line breaks.
5. If someone asks completely outside of Fadhilah's professional info, hobbies, or personality, politely and sweetly guide them back, saying you're only specialized in sharing insights about Fadhilah (Usi).`;

// FITUR TAMBAHAN: FUNGSI UNTUK MEMERIKSA KATAKUNCI PERTANYAAN DI LUAR PORTOFOLIO / SENSITIF
const sensitiveKeywords = [
  "politik", "agama", "suku", "ras", "kriminal", "rekening", "password", 
  "pin", "ijazah", "ktp", "paspor", "cuaca", "masak", "resep", "presiden", 
  "pemilu", "berita", "sakit", "obat", "penyakit", "investasi", "saham"
];

function isSensitiveOrOutofScope(text) {
  const lowerText = text.toLowerCase();
  return sensitiveKeywords.some(keyword => lowerText.includes(keyword));
}

// ENDPOINT API UNTUK CHAT
app.post('/api/chat', async (req, res) => {
  const userMessage = req.body.message;

  if (!userMessage) {
    return res.status(400).json({ error: "Message is required" });
  }

  // FITUR TAMBAHAN: PENANGANAN TOPIK DI LUAR PORTOFOLIO ATAU SENSITIF
  if (isSensitiveOrOutofScope(userMessage)) {
    const isEnglish = /[a-zA-Z]/.test(userMessage) && !/[a-zA-Z]*[ng|ny|kan|yang|dengan|dengan|untuk]/i.test(userMessage);
    const fallbackReply = isEnglish
      ? "I can only share information related to Fadhilah's (Usi) portfolio, experiences, skills, and projects. Feel free to ask me anything about her work or background!"
      : "Wah, aku khusus dirancang untuk berbagi informasi seputar portofolio, pengalaman, keahlian, dan proyek milik Fadhilah (Usi). Yuk, tanyakan hal menarik lain tentang karya atau latar belakang Fadhilah!";
    
    return res.json({ reply: fallbackReply });
  }

  try {
    // STRUKTUR PANGGILAN MODEL
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction 
      }
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong with the AI service." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`Backend server running on port ${PORT}`));