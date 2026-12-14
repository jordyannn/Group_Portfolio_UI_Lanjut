export const safiraProfile = {
  id: 'safira',
  name: 'Shaffira Indana Zulfa',
  role: 'Fullstack Web Developer, UI/UX Designer & QA/Testing',
  location: 'Jakarta, ID',
  isPending: false,
  tilt: 3,
  avatar: '/foto/safira.jpg',
  avatarPosition: '50% 20%',
  skills: ['Fullstack Web Development', 'UI/UX Design', 'QA & Testing'],
  tools: [
    'React',
    'Express',
    'MySQL',
    'Laravel 8',
    'SvelteKit',
    'TypeScript',
    'SQLite',
    'PHP',
    'JavaScript',
    'CSS',
    'Figma'
  ],
  bio: 'Berpengalaman dalam pengembangan aplikasi web fullstack, perancangan antarmuka & pengalaman pengguna (UI/UX), serta pengujian kualitas perangkat lunak (QA/Testing) pada proyek akademik, kelompok, maupun tugas capstone.',
  github: 'https://github.com/shaffiraindanazulfa',
  linkedin: 'https://www.linkedin.com/in/shaffira-zulfa',
  email: ''
};

export const safiraProjects = [
  {
    id: 'web-lapor-kota',
    title: 'Web Lapor Kota',
    category: 'Web App / Civic Tech / QA',
    year: '2025',
    isPending: false,
    techStack: ['React', 'Express', 'MySQL'],
    summary:
      'Aplikasi web pelaporan fasilitas/masalah kota untuk warga pada tugas Proyek Perangkat Lunak.',
    background:
      'Warga membutuhkan kanal pelaporan terstruktur untuk melaporkan kerusakan fasilitas publik beserta transparansi status tindak lanjut dan riwayat laporan pribadi.',
    objectives: [
      'Menyediakan halaman Laporanku agar warga dapat memantau seluruh laporan yang pernah dikirim.',
      'Memastikan fitur edit dan pembatalan laporan berjalan akurat sesuai status verifikasi.'
    ],
    features: [
      'Pengeditan laporan oleh warga selama status laporan masih belum terverifikasi.',
      'Tampilan riwayat laporan milik sendiri yang terintegrasi dengan basis data MySQL.',
      'Pembatalan laporan mandiri apabila fasilitas kota sudah diperbaiki secara swadaya.'
    ],
    repoUrl: 'https://github.com/pplKelompokA/laporkota.git',
    demoUrl: '',
    designUrl: '',
    thumbnail: '',
    contributions: [
      {
        memberId: 'safira',
        memberName: 'Shaffira Indana Zulfa',
        role: 'Fullstack Web Developer & QA/Testing',
        task: 'Mengembangkan/mengimplementasikan fitur warga di halaman Laporanku: mengedit laporan selama status masih belum terverifikasi, melihat riwayat laporan milik sendiri, dan membatalkan laporan jika fasilitas sudah diperbaiki sendiri.'
      }
    ]
  },
  {
    id: 'web-rental-mobil-paw',
    title: 'Web Rental Mobil (PAW)',
    category: 'Web App / Fullstack',
    year: '2024',
    isPending: false,
    techStack: ['Laravel 8', 'PHP', 'JavaScript', 'CSS', 'MySQL'],
    summary:
      'Aplikasi web penuh (fullstack) penyewaan mobil untuk tugas Pengembangan Aplikasi Web (PAW).',
    background:
      'Proses pemesanan dan pengelolaan armada rental mobil memerlukan sistem web terpadu agar pencatatan ketersediaan unit, durasi sewa, dan transaksi berjalan rapi.',
    objectives: [
      'Membangun aplikasi web fullstack dengan arsitektur MVC menggunakan Laravel 8 dan MySQL.',
      'Menyajikan antarmuka katalog kendaraan dan alur penyewaan yang responsif.'
    ],
    features: [
      'Katalog kendaraan dengan detail spesifikasi, tarif sewa, dan status ketersediaan.',
      'Alur pemesanan dan pengelolaan data sewa berbasis Laravel 8, PHP, dan MySQL.',
      'Tata letak antarmuka kustom menggunakan CSS dan interaktivitas JavaScript.'
    ],
    repoUrl: 'https://github.com/shaffiraindanazulfa/rental---mobil_git',
    demoUrl: '',
    designUrl: '',
    thumbnail: '',
    contributions: [
      {
        memberId: 'safira',
        memberName: 'Shaffira Indana Zulfa',
        role: 'Fullstack Web Developer',
        task: 'Membangun aplikasi web rental mobil fullstack menggunakan Laravel 8, PHP, JavaScript, dan CSS.'
      }
    ]
  },
  {
    id: 'uiux-web-design-satker',
    title: 'UI/UX Web Design Satker',
    category: 'UI/UX Design',
    year: '2025',
    isPending: false,
    techStack: ['Figma'],
    summary:
      'Perancangan antarmuka dan pengalaman pengguna (UI/UX) untuk desain web satuan kerja (satker).',
    background:
      'Website satuan kerja memerlukan struktur informasi yang jelas, mudah dipahami pengunjung, serta konsisten secara visual agar layanan publik tersampaikan dengan efektif.',
    objectives: [
      'Menyusun hierarki informasi dan navigasi halaman web satuan kerja yang intuitif.',
      'Merancang desain antarmuka modern dan terstandarisasi di Figma.'
    ],
    features: [
      'Perancangan wireframe hingga desain antarmuka high-fidelity untuk halaman utama dan layanan satker.',
      'Konsistensi komponen UI, tipografi, dan tata letak responsif di Figma.',
      'Alur pengalaman pengguna yang mempermudah pencarian informasi publik satuan kerja.'
    ],
    repoUrl: '',
    demoUrl: '',
    designUrl: '',
    thumbnail: '',
    contributions: [
      {
        memberId: 'safira',
        memberName: 'Shaffira Indana Zulfa',
        role: 'UI/UX Designer',
        task: 'Merancang desain antarmuka dan pengalaman pengguna (UI/UX) website satker menggunakan Figma.'
      }
    ]
  },
  {
    id: 'web-laporan-rw-digital',
    title: 'Web Laporan RW Digital',
    category: 'Web App / Capstone',
    year: '2025',
    isPending: false,
    techStack: ['SvelteKit', 'TypeScript', 'SQLite'],
    summary:
      'Sistem informasi/laporan RW digital untuk tugas capstone yang mencakup pengelolaan iuran dan kas warga.',
    background:
      'Pengelolaan administrasi keuangan tingkat RW sering dilakukan secara manual sehingga menyulitkan pelacakan iuran bulanan dan rekapitulasi kas warga.',
    objectives: [
      'Mendigitalisasi pencatatan iuran dan arus kas warga tingkat RW secara terstruktur.',
      'Membangun sistem web berbasis SvelteKit, TypeScript, dan SQLite yang ringan dan andal.'
    ],
    features: [
      'Modul pengelolaan iuran warga dengan status pembayaran yang terdata rapi.',
      'Pencatatan dan laporan kas masuk/keluar RW untuk transparansi warga.',
      'Validasi tipe data yang aman menggunakan TypeScript dan penyimpanan lokal SQLite.'
    ],
    repoUrl: 'https://github.com/miralarni/rwdigital.git',
    demoUrl: '',
    designUrl: '',
    thumbnail: '',
    contributions: [
      {
        memberId: 'safira',
        memberName: 'Shaffira Indana Zulfa',
        role: 'Fullstack Web Developer',
        task: 'Terlibat pada pengembangan web laporan RW digital dengan fitur iuran dan kas.'
      }
    ]
  }
];
