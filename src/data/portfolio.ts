export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  images?: string[];
  githubLink?: string;
  liveLink?: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  company: string;
  descriptions: string[];
  tags?: string[];
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    fullName: string;
    role: string;
    subRole: string;
    bio: string;
    email: string;
    location: string;
    github: string;
    linkedin: string;
    instagram?: string;
    splineEmbedUrl: string;
  };
  skillCategories: SkillCategory[];
  projects: Project[];
  timeline: TimelineItem[];
}

export const portfolioData: Record<"id" | "en", PortfolioData> = {
  id: {
    personalInfo: {
      name: "Ikhsan",
      fullName: "Ikhsan Wahyu Utomo",
      role: "Fullstack Web Developer",
      subRole: "Sebagai alumni Web Fullstack Programmer MagangHub, saya memiliki ketertarikan besar pada problem-solving",
      bio: "Saya fokus pada pembuatan aplikasi web berkualitas, interaktif, dengan performa terbaik, serta pengalaman pengguna yang mulus. Saat ini, saya juga tengah berfokus memperluas keahlian pada manajemen dan konfigurasi server menggunakan Ubuntu dan Docker.",
      email: "ikhsanwahyu04@gmail.com",
      location: "Indonesia",
      github: "https://github.com/Ichiniu",
      linkedin: "https://www.linkedin.com/in/ikhsan-wahyu-utomo-3586701b9/",
      instagram: "https://instagram.com/iich.in",
      splineEmbedUrl: "https://my.spline.design/desksetup-7855e8face4844719546578a4feb0649/"
    },
    skillCategories: [
      {
        category: "Frontend",
        skills: [
          { name: "HTML5 & CSS3" },
          { name: "Vue" },
          { name: "TypeScript" },
          { name: "React.js" },
          { name: "Next.js" },
          { name: "Tailwind CSS" }
        ]
      },
      {
        category: "Backend",
        skills: [
          { name: "Go" },
          { name: "CodeIgniter 3" },
          { name: "Laravel" },
          { name: "Node.js" },
          { name: "Next.js" },
          { name: "Express" },
          { name: "Prisma ORM" },
          { name: "Webhook" }
        ]
      },
      {
        category: "Database",
        skills: [
          { name: "PostgreSQL" },
          { name: "MySQL" },
          { name: "SQLite" }
        ]
      },
      {
        category: "Tools & Lainnya",
        skills: [
          { name: "Git & GitHub" },
          { name: "Docker" },
          { name: "Playwright" },
          { name: "Postman" },
          { name: "Cypress" },
          { name: "FlyEnv" },
          { name: "Cloudflare" },
          { name: "Easypanel" },
          { name: "N8N" },
          { name: "CWP (CentOS Web Panel)" }
        ]
      }
    ],
    projects: [
      {
        id: "kasir",
        title: "Kasir App - Modern POS",
        description: "Aplikasi Point of Sale (POS) / Kasir modern yang dibangun dengan Next.js 15, Prisma ORM, MySQL, dan shadcn/ui. Dilengkapi manajemen produk, dashboard penjualan interaktif, riwayat transaksi lengkap, laporan keuangan, multi-role (Admin/Kasir).",
        techStack: ["Next.js 15", "Prisma ORM", "MySQL", "NextAuth.js", "Tailwind CSS", "shadcn/ui", "Midtrans"],
        image: "/assets/projects/project/kasir.png",
        images: ["/assets/projects/project/kasir.png", "/assets/projects/project/kasir2.png"],
        githubLink: "https://github.com/Ichiniu/kasir-app",
        liveLink: "https://casirplus.my.id"
      },
      {
        id: "wbot",
        title: "Personal WhatsApp Assistant",
        description: "Asisten pribadi berbasis AI yang diorkestrasi menggunakan workflow n8n dan terintegrasi dengan WhatsApp melalui Webhook. Didukung AI Agent dengan memori percakapan jangka panjang berbasis PostgreSQL, pencatatan dan rekap keuangan otomatis, sistem pengingat (reminder), serta notifikasi otomatis.",
        techStack: ["n8n", "AI Agent", "PostgreSQL", "Webhook", "WhatsApp API"],
        image: "/assets/projects/project/chatbot-n8n.png",
        images: ["/assets/projects/project/chatbot-n8n.png", "/assets/projects/project/chatbot.png"],
        githubLink: "https://github.com/Ichiniu/wbot",
        liveLink: "https://wa.me/6285111045721"
      },
      {
        id: "photobox",
        title: "Chzan Photobox",
        description: "Aplikasi Photobooth berbasis web. Mendukung live filter real-time, crop & position adjustment, serta Live Photo generator (WebM Video Strip).",
        techStack: ["CodeIgniter 4", "Vanilla CSS", "JavaScript", "PostgreSQL"],
        image: "/assets/projects/photobox.png",
        images: ["/assets/projects/photobox.png", "/assets/projects/photobox2.png"],
        githubLink: "https://github.com/Ichiniu/photobox"
      },
      {
        id: "reservasi",
        title: "Reservasi TSSO",
        description: "Website Reservasi ruangan yang digunakan untuk perekapan kegiatan PT. Tiga Serangkai maupun pihak eksternal.",
        techStack: ["Codeigniter", "Tailwind CSS", "Integrasi Gmail", "Oauth"],
        image: "/assets/projects/reservasi.png",
        images: ["/assets/projects/reservasi.png", "/assets/projects/reservasi2.png"],
        githubLink: "https://github.com/Ichiniu",
        liveLink: "https://reservasi.tigaserangkai.com"
      },
      {
        id: "userguide-fingerspot",
        title: "Userguide Fingerspot.io",
        description: "Website panduan pengguna (user guide) resmi untuk fingerspot.io yang dibangun dengan Laravel 5.5 dan database MySQL. Dilengkapi fitur otomatisasi alih bahasa konten secara multibahasa menggunakan integrasi API Qwen 3.5, sistem manajemen artikel bantuan terstruktur, dan navigasi dokumentasi yang cepat dan responsif. Mengembangkan panel admin yang mendukung penambahan tag HTML sehingga pengelola bebas mengatur format teks",
        techStack: ["Laravel 5.5", "PHP", "MySQL", "Qwen 3.5 API", "REST API", "Bootstrap"],
        image: "/assets/projects/userguide-1.jpg",
        images: ["/assets/projects/userguide-1.jpg", "/assets/projects/userguide-2.jpg"],
        githubLink: "https://github.com/Ichiniu"
      },
      {
        id: "pptks-aqnesia",
        title: "Aqnesia Recruitment - Company Profile",
        description: "Website company profile resmi untuk layanan rekrutmen dan solusi talenta profesional PT Aqnesia Multi Usaha (pptks.aqnesia.com) yang dibangun menggunakan Next.js. Menampilkan informasi layanan, sektor industri, alur proses rekrutmen, FAQ, serta alur terpisah untuk perusahaan pencari kandidat dan calon tenaga kerja.",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
        image: "/assets/projects/project/aqnesia-pptks.jpg",
        images: ["/assets/projects/project/aqnesia-pptks.jpg"],
        liveLink: "https://pptks.aqnesia.com"
      },
      {
        id: "p3mi-aqnesia",
        title: "PT. Aqnesia Multi Usaha - P3MI Company Profile",
        description: "Website company profile resmi untuk layanan penempatan pekerja migran Indonesia berizin resmi (P3MI) ke Taiwan pada PT. Aqnesia Multi Usaha (p3mi.aqnesia.com). Dibangun menggunakan Next.js dengan dukungan dwibahasa (English & 繁體中文), profil perusahaan, serta informasi keberangkatan.",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
        image: "/assets/projects/project/aqnesia-p3mi.png",
        images: ["/assets/projects/project/aqnesia-p3mi.png"],
        liveLink: "https://p3mi.aqnesia.com/en"
      }
    ],
    timeline: [
      {
        id: "exp-aqnesia",
        period: "Sekarang",
        role: "Software Engineer",
        company: "PT Aqnesia Multi Usaha",
        descriptions: [
          "Memantau dan memastikan kelancaran workflow otomasi yang berjalan di n8n.",
          "Pemeliharaan beberapa website diantaranya dengan WordPress dan easypanel dengan stack Go + Next.Js",
          "Konfigurasi email forwarding menggunakan Cloudflare Email Routing.",
          "Membuat dan mengelola akun email staf melalui cPanel.",
          "Memantau log server menggunakan Easypanel untuk menelusuri dan menangani kendala.",
          "Merancang, membangun, dan mengembangkan website internal yang disesuaikan dengan kebutuhan dan kondisi operasional",
          "Mengelola domain, Subdomain, production, dan infrastruktur server"
        ],
        tags: ["n8n", "Next.js", "Go", "WordPress", "Cloudflare", "cPanel", "","Easypanel"]
      },
      {
        id: "exp-fingerspot",
        period: "Agustus - September 2026",
        role: "Quality Assurance",
        company: "Fingerspot.io",
        descriptions: [
          "Pembuatan website userguide untuk penggunaan website fingerspot.io.",
          "QA analyst pada beberapa macam perangkat absensi.",
          "Testing website dan desktop app secara manual dan automation dengan menggunakan Playwright.",
          "Pengecekan source code lama memastikan dapat terhubung ke perangkat spesifik."
        ],
        tags: ["Laravel", "Playwright", "Postman", "Webhook", "MySQL"]
      },
      {
        id: "exp-1",
        period: "November 2025 - Mei 2026",
        role: "Web Fullstack Programmer PHP (MagangHub)",
        company: "PT. Tiga Serangkai",
        descriptions: [
          "Mengembangkan website reservasi ruangan berbasis web menggunakan PHP, Framework CodeIgniter, dan database MySQL.",
          "Membangun fitur utama sistem, meliputi reservasi ruangan, manajemen catering, manajemen profil pengguna, dashboard admin, rekap data, serta export laporan dalam format PDF.",
          "Merancang dan mengelola struktur database relasional MySQL untuk mendukung penyimpanan data reservasi, pengguna, transaksi catering, dan laporan secara terstruktur.",
          "Menyusun skenario pengujian, melakukan manual testing, serta mengimplementasikan automated testing menggunakan Cypress untuk memvalidasi alur reservasi secara End-to-End (E2E).",
          "Mengintegrasikan fitur notifikasi transaksi otomatis melalui email Gmail/SMTP agar pengguna mendapatkan informasi terkait status reservasi dan transaksi secara real-time."
        ],
        tags: ["PHP", "CodeIgniter", "MySQL", "Cypress", "Gmail SMTP"]
      },
      {
        id: "exp-2",
        period: "Jan 2025 - Sep 2025",
        role: "Supervisor Outlet",
        company: "PT. DRR Sejahtera Bersama",
        descriptions: [
          "Memastikan operasional restoran berjalan lancar sesuai standar operasional prosedur (SOP).",
          "Mengelola jadwal karyawan, rotasi shift, dan pencatatan kehadiran.",
          "Menangani keluhan pelanggan dan permintaan khusus secara profesional.",
          "Mengajukan permintaan inventaris dan pengadaan barang.",
          "Mendampingi tim audit saat inspeksi bulanan."
        ],
        tags: ["Operasional", "SOP", "Manajemen Tim"]
      },
      {
        id: "exp-3",
        period: "Jul 2024",
        role: "Staff Service",
        company: "Event ASEAN U-16 Boys Championship 2024",
        descriptions: [
          "Mengelola tata letak (layout) area layanan konsumsi secara efisien dan bersiaga untuk kebutuhan mendadak.",
          "Melakukan manajemen stok makanan secara real-time untuk memastikan ketersediaan logistik selama jam pelayanan operasional.",
          "Menangani berbagai permintaan khusus dari tamu dan delegasi internasional."
        ],
        tags: ["Event Management", "Logistik", "Internasional"]
      },
      {
        id: "exp-4",
        period: "Mar 2024 - Jul 2024",
        role: "IT Support",
        company: "PT. Ayo Menebar Kebaikan",
        descriptions: [
          "Mengembangkan website company profile perusahaan menggunakan CMS WordPress.",
          "Melakukan verifikasi dan pengecekan silang terhadap data invoice untuk mencegah terjadinya duplikasi.",
          "Membantu operasional logistik pada proses pemeriksaan fisik dan validasi paket di area Gudang."
        ],
        tags: ["WordPress", "IT Support", "Logistik"]
      }
    ]
  },
  en: {
    personalInfo: {
      name: "Ikhsan",
      fullName: "Ikhsan Wahyu Utomo",
      role: "Fullstack Web Developer",
      subRole: "Certified Web Fullstack Programmer (MagangHub) with a passion for problem-solving",
      bio: "I specialize in building high-performance, interactive web applications with clean architecture and seamless user experiences.",
      email: "ikhsanwahyu04@gmail.com",
      location: "Indonesia",
      github: "https://github.com/Ichiniu",
      linkedin: "https://www.linkedin.com/in/ikhsan-wahyu-utomo-3586701b9/",
      instagram: "https://instagram.com/iich.in",
      splineEmbedUrl: "https://my.spline.design/desksetup-7855e8face4844719546578a4feb0649/"
    },
    skillCategories: [
      {
        category: "Frontend",
        skills: [
          { name: "HTML5 & CSS3" },
          { name: "JavaScript" },
          { name: "TypeScript" },
          { name: "React.js" },
          { name: "Next.js" },
          { name: "Tailwind CSS" }
        ]
      },
      {
        category: "Backend",
        skills: [
          { name: "PHP" },
          { name: "CodeIgniter 4" },
          { name: "Laravel" },
          { name: "Node.js" },
          { name: "Prisma ORM" },
          { name: "Webhook" }
        ]
      },
      {
        category: "Database",
        skills: [
          { name: "PostgreSQL" },
          { name: "MySQL" },
          { name: "SQLite" }
        ]
      },
      {
        category: "Tools & Others",
        skills: [
          { name: "Git & GitHub" },
          { name: "Docker" },
          { name: "Playwright" },
          { name: "Postman" },
          { name: "Cypress" },
          { name: "N8N" },
          { name: "FlyEnv" },
          { name: "Easypanel" },
          { name: "CWP (CentOS Web Panel)" }
        ]
      }
    ],
    projects: [
      {
        id: "kasir",
        title: "Kasir App - Modern POS",
        description: "A modern Point of Sale (POS) / Cashier application built with Next.js 15, Prisma ORM, MySQL, and shadcn/ui. Features product management, interactive sales dashboards, comprehensive transaction history, financial reporting, and role-based access control (Admin/Cashier).",
        techStack: ["Next.js 15", "Prisma ORM", "MySQL", "NextAuth.js", "Tailwind CSS", "shadcn/ui", "Midtrans"],
        image: "/assets/projects/project/kasir.png",
        images: ["/assets/projects/project/kasir.png", "/assets/projects/project/kasir2.png"],
        githubLink: "https://github.com/Ichiniu/kasir-app",
        liveLink: "https://casirplus.my.id"
      },
      {
        id: "wbot",
        title: "Personal WhatsApp Assistant",
        description: "An AI-powered personal assistant orchestrated with n8n workflows and integrated with WhatsApp via Webhook. Powered by an AI Agent with persistent PostgreSQL chat memory, automated financial tracking and summaries, reminder scheduling, and owner notifications.",
        techStack: ["n8n", "AI Agent", "PostgreSQL", "Webhook", "WhatsApp API"],
        image: "/assets/projects/project/chatbot-n8n.png",
        images: ["/assets/projects/project/chatbot-n8n.png", "/assets/projects/project/chatbot.png"],
        githubLink: "https://github.com/Ichiniu/wbot",
        liveLink: "https://wa.me/6285111045721"
      },
      {
        id: "photobox",
        title: "Chzan Photobox",
        description: "A web-based photobooth application featuring real-time image filters, layout adjustments, and automated live photo generation (WebM video strip).",
        techStack: ["CodeIgniter 4", "Vanilla CSS", "JavaScript", "PostgreSQL"],
        image: "/assets/projects/photobox.png",
        images: ["/assets/projects/photobox.png", "/assets/projects/photobox2.png"],
        githubLink: "https://github.com/Ichiniu/photobox"
      },
      {
        id: "reservasi",
        title: "Reservasi TSSO",
        description: "An enterprise room reservation and event scheduling platform built for PT. Tiga Serangkai, managing corporate booking workflows, automated notifications, and calendar coordination.",
        techStack: ["CodeIgniter 4", "Tailwind CSS", "Gmail SMTP", "OAuth 2.0"],
        image: "/assets/projects/reservasi.png",
        images: ["/assets/projects/reservasi.png", "/assets/projects/reservasi2.png"],
        githubLink: "https://github.com/Ichiniu",
        liveLink: "https://reservasi.tigaserangkai.com"
      },
      {
        id: "userguide-fingerspot",
        title: "Userguide Fingerspot.io",
        description: "Official user guide documentation website for fingerspot.io developed with Laravel 5.5 and MySQL. Features automated multi-language content translation powered by the Qwen 3.5 API, structured help article management, and fast responsive documentation navigation.",
        techStack: ["Laravel 5.5", "PHP", "MySQL", "Qwen 3.5 API", "REST API", "Bootstrap"],
        image: "/assets/projects/userguide-1.jpg",
        images: ["/assets/projects/userguide-1.jpg", "/assets/projects/userguide-2.jpg"],
        githubLink: "https://github.com/Ichiniu"
      },
      {
        id: "pptks-aqnesia",
        title: "Aqnesia Recruitment - Company Profile",
        description: "Official company profile website for PT Aqnesia Multi Usaha's professional recruitment and talent solutions (pptks.aqnesia.com), built with Next.js. Features service overviews, industry sectors, recruitment process workflow, FAQs, and dedicated pathways for employers and candidates.",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
        image: "/assets/projects/project/aqnesia-pptks.jpg",
        images: ["/assets/projects/project/aqnesia-pptks.jpg"],
        liveLink: "https://pptks.aqnesia.com"
      },
      {
        id: "p3mi-aqnesia",
        title: "PT. Aqnesia Multi Usaha - P3MI Company Profile",
        description: "Official company profile website for PT. Aqnesia Multi Usaha, a licensed Indonesian migrant worker placement company (P3MI) for Taiwan (p3mi.aqnesia.com). Built with Next.js featuring bilingual support (English & 繁體中文), company overview, and departures information.",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
        image: "/assets/projects/project/aqnesia-p3mi.png",
        images: ["/assets/projects/project/aqnesia-p3mi.png"],
        liveLink: "https://p3mi.aqnesia.com/en"
      }
    ],
    timeline: [
      {
        id: "exp-aqnesia",
        period: "Now",
        role: "Software Engineer",
        company: "PT Aqnesia Multi Usaha",
        descriptions: [
          "Monitored and ensured smooth execution of automation workflows running in n8n.",
          "Maintained multiple websites including WordPress and Easypanel with a Go + Next.js stack.",
          "Configured email forwarding using Cloudflare Email Routing.",
          "Created and managed staff email accounts through cPanel.",
          "Monitored server logs using Easypanel to troubleshoot and resolve issues.",
          "Designed, built, and developed internal websites tailored to operational needs and conditions.",
          "Managed domains, subdomains, production, and server infrastructure."
        ],
        tags: ["n8n", "WordPress", "Cloudflare", "cPanel", "Easypanel"]
      },
      {
        id: "exp-fingerspot",
        period: "August - September 2026",
        role: "Quality Assurance",
        company: "Fingerspot.io",
        descriptions: [
          "Developed the user guide documentation website for fingerspot.io.",
          "QA analyst on various types of attendance devices.",
          "Manual and automated testing of web and desktop applications using Playwright.",
          "Checked legacy source code to ensure proper connectivity with specific devices."
        ],
        tags: ["Laravel", "Playwright", "Postman", "Webhook", "MySQL"]
      },
      {
        id: "exp-1",
        period: "November 2025 - May 2026",
        role: "PHP Web Fullstack Programmer (MagangHub)",
        company: "PT. Tiga Serangkai",
        descriptions: [
          "Developed a web-based room reservation platform using PHP, the CodeIgniter framework, and a MySQL database.",
          "Built core system functionalities, including room booking, catering management, user profile administration, an admin dashboard, data aggregation, and PDF report exporting.",
          "Designed and managed the relational MySQL database schema to ensure structured storage for reservations, users, catering transactions, and reports.",
          "Authored test scenarios, conducted manual testing, and implemented automated End-to-End (E2E) testing with Cypress to validate the reservation workflow.",
          "Integrated automated transaction notifications via Gmail/SMTP to provide users with real-time updates regarding reservation and transaction statuses."
        ],
        tags: ["PHP", "CodeIgniter", "MySQL", "Cypress", "Gmail SMTP"]
      },
      {
        id: "exp-2",
        period: "Jan 2025 - Sep 2025",
        role: "Outlet Supervisor",
        company: "PT. DRR Sejahtera Bersama",
        descriptions: [
          "Ensured restaurant operations ran smoothly in accordance with Standard Operating Procedures (SOP).",
          "Managed employee scheduling, shift rotations, and attendance tracking.",
          "Resolved customer complaints and handled special requests in a professional manner.",
          "Managed inventory requests and the procurement of supplies.",
          "Assisted the audit team during monthly compliance inspections."
        ],
        tags: ["Operations", "SOP", "Team Management"]
      },
      {
        id: "exp-3",
        period: "Jul 2024",
        role: "Service Staff",
        company: "Event ASEAN U-16 Boys Championship 2024",
        descriptions: [
          "Efficiently managed the layout of the catering service area and remained on standby for urgent requirements.",
          "Performed real-time food stock management to guarantee logistics availability during operational service hours.",
          "Handled various special requests from international guests and delegates."
        ],
        tags: ["Event Management", "Logistics", "International"]
      },
      {
        id: "exp-4",
        period: "Mar 2024 - Jul 2024",
        role: "IT Support",
        company: "PT. Ayo Menebar Kebaikan",
        descriptions: [
          "Developed the company profile website using WordPress CMS.",
          "Verified and cross-checked invoice data to prevent duplication and billing errors.",
          "Supported logistics operations in physical inspection and package validation within the warehouse."
        ],
        tags: ["WordPress", "IT Support", "Logistics"]
      }
    ]
  }
};
