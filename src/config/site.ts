export interface GraphSubNode {
  id: string;
  label: string;
  shortDesc: string;
  reflection: string;
  keywords: string[];
}

export interface GraphNode {
  id: string;
  label: string;
  category: "inti" | "logika" | "batin" | "penyembuhan" | "ekspresi";
  angleDeg?: number;
  shortDesc: string;
  reflection: string;
  keywords: string[];
  children: GraphSubNode[];
}

export interface GraphEdge {
  from: string;
  to: string;
  relation: string;
}

export const siteConfig = {
  name: "Teras Makna",
  fullName: "Teras Makna Indonesia",
  subtitle: "Ruang Merenung & Berkarya Bersama",
  domain: "terasmakna.id",
  url: "https://terasmakna.id",
  tagline:
    "Ruang untuk Mengenal Diri, Bertumbuh, Berkarya, dan Menghidupi Makna.",
  shortQuote:
    "Tidak harus menjadi siapa-siapa untuk bisa hadir. Tidak harus mengetahui segalanya untuk bisa berbagi. Kita hanya perlu bersedia saling mendengarkan dan bertumbuh bersama.",
  description:
    "Teras Makna adalah rumah tumbuh dan tempat kerja bersama—ruang hangat yang mempertemukan ilmu, pengalaman hidup, daya cipta, kesehatan batin, keluhuran budi, dan penghayatan iman.",

  /**
   * Tautan Resmi Teras Makna
   */
  links: {
    telegramCommunity: "https://t.me/terasmakna",
    instagram: "https://instagram.com/terasmakna.id",
    email: "halo@terasmakna.id",
    github: "https://github.com/Teras-Makna",
  },

  nav: [
    { href: "/", label: "Beranda" },
    { href: "/tentang", label: "Tentang" },
    { href: "/ekosistem", label: "Ruang Tumbuh" },
    { href: "/komunitas", label: "Paguyuban" },
    { href: "/program", label: "Kegiatan" },
    { href: "/nilai", label: "Nilai" },
    { href: "/perjalanan", label: "Perjalanan" },
  ],

  memberEmailBenefit: {
    badge: "Tanda Pengenal Sahabat",
    title: "Dapatkan Alamat Surel Pribadi",
    example: "namamu@terasmakna.id",
    description:
      "Setiap sahabat yang bergabung bersama Teras Makna berkesempatan memiliki alamat surat elektronik berakhiran @terasmakna.id — sebagai tanda pengenal pribadi untuk berkirim kabar, menitipkan tulisan, dan merangkai karya bersama di rumah ini.",
  },

  ecosystemComingSoon: [
    {
      id: "ruang-tulis",
      status: "Segera Hadir",
      category: "Wadah Berbagi Tulisan",
      title: "Ruang Tulis",
      analogy: "Rumah menulis dan membaca yang tenang, serupa Medium & Substack",
      description:
        "Wadah menulis yang bebas dan tenang bagi warga serta siapa saja yang suka merenung — untuk menuangkan catatan hidup, buah pikiran, renungan batin, hingga kisah tentang masyarakat sekitar, jauh dari hiruk-pikuk kejaran angka.",
      pillars: [
        "Tulisan Panjang Pilihan",
        "Surat Berkala Penuh Renung",
        "Bincang Pembaca",
      ],
    },
    {
      id: "ruang-pulih",
      status: "Segera Hadir",
      category: "Teman Pemulihan Diri & Kesehatan Jiwa",
      title: "Ruang Pulih",
      analogy:
        "Teman berlatih menenangkan batin sehari-hari, serupa Headspace & Fabulous",
      description:
        "Kawan genggam yang memadukan pengetahuan tentang kerja otak dan tubuh, olah tubuh pelepas tegang (TRE), seni merengkuh rasa (letting-in), serta kearifan batin untuk menemani langkah pulih dan menjaga ketenteraman hati sehari-hari.",
      pillars: [
        "Catatan Harian & Renungan Terpandu",
        "Laku Harian Sadar",
        "Menenangkan Napas & Hati",
      ],
    },
    {
      id: "ruang-karya",
      status: "Segera Hadir",
      category: "Wadah Berkarya & Gotong Royong",
      title: "Ruang Karya",
      analogy: "Balai hidup bagi pelukis, penulis, pemusik & perajin",
      description:
        "Wadah menuangkan rasa dan bekerja bersama lintas bidang yang menghubungkan bakat anak muda dengan kedalaman makna — mengubah karya dari sekadar kegemaran menjadi kebaikan nyata bagi kerukunan sekitar.",
      pillars: [
        "Pameran & Simpanan Karya",
        "Kerja Bersama Lintas Bidang",
        "Gema Bersama Warga",
      ],
    },
  ],

  graph: {
    nodes: [
      {
        id: "kesadaran",
        label: "Kesadaran",
        category: "inti",
        shortDesc: "Memahami diri dan kehidupan sebagai poros utama Teras Makna.",
        reflection:
          "Kesadaran bukan sekadar bahan bahasan, melainkan ruang hening tempat akal jernih, pemulihan batin, rasa rohani, dan karya saling bertemu secara utuh.",
        keywords: ["Kesadaran Utuh", "Hadir Sepenuh Hati", "Jati Diri"],
        children: [
          {
            id: "kehadiran-utuh",
            label: "Kehadiran Utuh",
            shortDesc: "Hadir penuh di saat ini dengan kejernihan rasa dan nalar.",
            reflection:
              "Latihan berhenti sejenak dari kebiasaan pikiran yang jalan sendiri, untuk kembali menyadari napas, raga, dan kenyataan yang sedang berlangsung.",
            keywords: ["Sadar Penuh", "Hadir Saat Ini", "Keheningan"],
          },
          {
            id: "jati-diri",
            label: "Jati Diri",
            shortDesc: "Mengubah wawasan dan keresahan menjadi keutuhan pribadi.",
            reflection:
              "Bukan sekadar peran di mata orang atau gelar, melainkan keselarasan antara nilai batin, bakat unik, dan laku hidup sehari-hari.",
            keywords: ["Keaslian Diri", "Makna Hidup", "Tumbuh"],
          },
          {
            id: "dialog-setara",
            label: "Obrolan Setara",
            shortDesc: "Ruang aman tua-muda tanpa jarak rasa paling senior.",
            reflection:
              "Mendengarkan dengan rendah hati — tempat anak muda dan para sesepuh saling memperkaya cara pandang hidup.",
            keywords: ["Tua-Muda", "Peka Rasa", "Ruang Aman"],
          },
        ],
      },
      {
        id: "filsafat",
        label: "Filsafat",
        category: "batin",
        angleDeg: -90,
        shortDesc: "Menggali makna, nilai, dan pertanyaan kehidupan.",
        reflection:
          "Olah pikir di Teras Makna bukan ajang pamer istilah, melainkan cara jernih untuk mengurai keresahan hidup sehari-hari.",
        keywords: ["Nalar Jernih", "Arti Keberadaan", "Tata Krama"],
        children: [
          {
            id: "eksistensialisme",
            label: "Memaknai Hidup",
            shortDesc: "Merawat kebebasan dan tanggung jawab atas arti hidup.",
            reflection:
              "Menghadapi cemas, keanehan hidup, dan pilihan sehari-hari dengan jujur agar tumbuh keberanian menjadi diri sendiri.",
            keywords: ["Makna", "Kebebasan", "Keberanian"],
          },
          {
            id: "fenomenologi",
            label: "Melihat Apa Adanya",
            shortDesc: "Mengamati pengalaman langsung tanpa prasangka.",
            reflection:
              "Berlatih merasakan hidup sebagaimana sungguh dialami raga dan batin saat itu juga, sebelum terburu-buru memberi cap atau julukan.",
            keywords: ["Pengalaman Langsung", "Pencerapan", "Kejernihan"],
          },
          {
            id: "etika-kebijaksanaan",
            label: "Laku Baik & Bijak",
            shortDesc: "Menerjemahkan kejernihan berpikir menjadi sikap yang adil.",
            reflection:
              "Kebijaksanaan sehari-hari yang menuntun cara kita bersikap kepada diri sendiri, sesama, dan persoalan zaman.",
            keywords: ["Kebijaksanaan", "Satu Kata Satu Laku", "Welas Asih"],
          },
        ],
      },
      {
        id: "spiritualitas",
        label: "Laku Batin & Tasawuf",
        category: "batin",
        angleDeg: -30,
        shortDesc: "Memahami hubungan manusia dengan Tuhan & kedalaman hati.",
        reflection:
          "Menghadirkan kedalaman rasa, kerendahan hati, dan pengalaman batin yang membumi dalam laku hidup sehari-hari.",
        keywords: ["Tasawuf", "Perenungan", "Keluhuran Rasa"],
        children: [
          {
            id: "sufisme-tazkiyah",
            label: "Jalan Hati (Tazkiyah)",
            shortDesc: "Pembersihan hati dan cinta yang melampaui keakuan.",
            reflection:
              "Jalan mengenali diri untuk mengenali Sang Hakiki — melepas rasa paling pintar menuju kelembutan hati.",
            keywords: ["Pembersihan Hati", "Rendah Hati", "Cinta Kasih"],
          },
          {
            id: "kontemplasi-hening",
            label: "Perenungan & Hening",
            shortDesc: "Merawat ruang hening di tengah bisingnya keseharian.",
            reflection:
              "Laku tafakur, zikir, dan keheningan sadar yang menambatkan hati pada ketenangan yang dalam.",
            keywords: ["Tafakur", "Keheningan", "Ketenangan"],
          },
          {
            id: "kearifan-membumi",
            label: "Kearifan Membumi",
            shortDesc: "Iman yang hadir dalam perilaku nyata sehari-hari.",
            reflection:
              "Penghayatan batin bukanlah pelarian dari dunia, melainkan daya untuk hadir lebih tulus, sabar, dan berguna bagi sekitar.",
            keywords: ["Laku Hidup", "Kearifan Lokal", "Kerukunan"],
          },
        ],
      },
      {
        id: "psikologi",
        label: "Ilmu Jiwa & Pemulihan",
        category: "penyembuhan",
        angleDeg: 30,
        shortDesc: "Memahami perasaan, luka lama, dan jalan pulih diri.",
        reflection:
          "Memadukan ilmu jiwa masa kini dan cara memulihkan diri — dari olah tubuh pelepas ketegangan (TRE) hingga seni merengkuh rasa (letting-in) secara sadar.",
        keywords: ["TRE", "Letting-In", "Pemulihan Diri", "Olah Tubuh"],
        children: [
          {
            id: "tre-somatik",
            label: "Olah Tubuh (TRE)",
            shortDesc: "Melepas ketegangan & luka lewat getar alami tubuh.",
            reflection:
              "Latihan getar alami tubuh (sering dikenal sebagai TRE) membantu saraf kita melepaskan ketegangan dan beban luka lama yang menumpuk di otot secara aman dan wajar.",
            keywords: ["TRE", "Lepas Tegang Tubuh", "Olah Tubuh"],
          },
          {
            id: "letting-in",
            label: "Merengkuh Rasa (Letting-In)",
            shortDesc: "Mengizinkan perasaan & luka hadir tanpa penolakan.",
            reflection:
              "Ketimbang memaksa diri buru-buru melupakan luka, belajar merengkuh rasa (letting-in) mengajak kita duduk tenang dan memberi ruang hangat bagi perasaan yang terpendam agar bisa bernapas lega dan pulih.",
            keywords: ["Letting-In", "Penerimaan", "Merawat Perasaan"],
          },
          {
            id: "shadow-inner-child",
            label: "Sisi Gelap & Masa Kecil",
            shortDesc: "Mengenali jejak luka lama dan berdamai dengan diri.",
            reflection:
              "Menyapa kembali bagian diri yang lama terpendam — lewat perenungan, catatan harian, dan kasih sayang pada diri sendiri — agar tumbuh menjadi pribadi yang lapang dan merdeka hatinya.",
            keywords: ["Sisi Tersembunyi", "Luka Masa Kecil", "Kasih Diri"],
          },
        ],
      },
      {
        id: "seni",
        label: "Seni & Karya",
        category: "ekspresi",
        angleDeg: 90,
        shortDesc: "Menuangkan gagasan, rasa, dan bakat mencipta.",
        reflection:
          "Ketika bakat terhubung dengan kesadaran, karya tidak berhenti sebagai kegemaran — ia menjadi jembatan makna bagi sesama.",
        keywords: ["Musik & Rupa", "Sastra", "Ungkapan Diri"],
        children: [
          {
            id: "sastra-esai",
            label: "Sastra & Tulisan",
            shortDesc: "Merangkai renungan dan kegelisahan menjadi tulisan bernyawa.",
            reflection:
              "Menulis sebagai jalan menjernihkan pikiran sekaligus meninggalkan jejak perbincangan bermakna lintas usia.",
            keywords: ["Tulisan", "Puisi", "Ruang Tulis"],
          },
          {
            id: "musik-resonansi",
            label: "Musik & Getar Rasa",
            shortDesc: "Nada dan irama sebagai bahasa batin melampaui kata.",
            reflection:
              "Menjadikan bunyi dan gubahan lagu sebagai sarana pelegaan hati, perenungan, dan pertemuan rasa.",
            keywords: ["Musik", "Pelegaan Hati", "Keselarasan"],
          },
          {
            id: "seni-visual",
            label: "Seni Rupa & Gambar",
            shortDesc: "Lukisan, gambar, dan lambang sebagai cermin perjalanan batin.",
            reflection:
              "Mewadahi pelukis dan perupa agar karya mereka bertaut dengan kedalaman makna dan kesadaran.",
            keywords: ["Lukisan", "Gambar Cerita", "Keindahan"],
          },
        ],
      },
      {
        id: "sospol",
        label: "Ekonomi & Warga",
        category: "logika",
        angleDeg: 150,
        shortDesc: "Memahami kehidupan masyarakat, tatanan, dan sumbangsih nyata.",
        reflection:
          "Kesadaran yang matang tidak lari dari kenyataan; ia mau turun tangan membaca keadaan masyarakat dan ikut membawa kebaikan yang nyata.",
        keywords: ["Keadaan Sekitar", "Kerukunan", "Kebaikan Nyata"],
        children: [
          {
            id: "ekonomi-bermakna",
            label: "Ekonomi Bermakna",
            shortDesc: "Menyelaraskan kerja, nilai, dan manfaat bersama.",
            reflection:
              "Memandang usaha bukan sekadar angka dan penumpukan harta, melainkan cara merawat martabat dan kesejahteraan bersama.",
            keywords: ["Lestari", "Tata Krama Kerja", "Kesejahteraan"],
          },
          {
            id: "ekologi-sosial",
            label: "Pergaulan yang Sehat",
            shortDesc: "Merawat hubungan baik antara warga dan lingkungan sekitar.",
            reflection:
              "Menerjemahkan kerja bersama lintas bidang menjadi tindakan kecil yang nyata bagi kerukunan lingkungan.",
            keywords: ["Warga", "Gotong Royong", "Kebaikan Nyata"],
          },
          {
            id: "kesadaran-kolektif",
            label: "Kesadaran Bersama",
            shortDesc: "Membaca gerak zaman secara cermat dan jernih.",
            reflection:
              "Mengurai persoalan warga dan urusan bersama dengan kepala dingin serta hati terbuka, tanpa terseret kubu-kubuan yang memecah belah.",
            keywords: ["Urusan Bersama", "Akal Sehat", "Kejernihan"],
          },
        ],
      },
      {
        id: "neurosains",
        label: "Ilmu Otak & Saraf",
        category: "logika",
        angleDeg: 210,
        shortDesc: "Memahami kerja otak, pikiran, dan perilaku manusia.",
        reflection:
          "Membantu kita memahami cara kerja alami tubuh di balik pikiran, luka batin, kebiasaan, dan pengalaman hening secara jernih.",
        keywords: ["Otak & Saraf", "Kelenturan Otak", "Cara Berpikir"],
        children: [
          {
            id: "neuroplastisitas",
            label: "Kelenturan Otak",
            shortDesc: "Kemampuan otak membentuk pola baru lewat latihan sadar.",
            reflection:
              "Ilmu membuktikan pikiran dan kebiasaan kita dapat terus bertumbuh serta pulih sepanjang hayat.",
            keywords: ["Kebiasaan Sadar", "Belajar Pola Baru", "Tumbuh"],
          },
          {
            id: "sistem-saraf",
            label: "Saraf & Jalur Tenang",
            shortDesc: "Memahami tanggapan tubuh atas tekanan menuju rasa aman.",
            reflection:
              "Menjelaskan dari cara kerja tubuh mengapa napas tenang, keheningan, dan olah tubuh mampu menenangkan saraf.",
            keywords: ["Saraf Penenang", "Tenang", "Rasa Aman"],
          },
          {
            id: "sains-kesadaran",
            label: "Ilmu Kesadaran",
            shortDesc: "Menjembatani pengamatan nyata otak dengan pengalaman batin.",
            reflection:
              "Perbincangan terbuka antara ilmu terbaru soal otak dan pertanyaan lama tentang inti kesadaran manusia.",
            keywords: ["Berpikir", "Pencerapan", "Penelaahan"],
          },
        ],
      },
    ] as GraphNode[],
    edges: [
      { from: "kesadaran", to: "filsafat", relation: "Perenungan makna hidup" },
      { from: "kesadaran", to: "spiritualitas", relation: "Kedalaman batin" },
      { from: "kesadaran", to: "psikologi", relation: "Pemulihan & merengkuh rasa" },
      { from: "kesadaran", to: "seni", relation: "Wujud karya nyata" },
      { from: "kesadaran", to: "sospol", relation: "Kesadaran bersama" },
      { from: "kesadaran", to: "neurosains", relation: "Ilmu otak memahami sadar" },
      { from: "neurosains", to: "filsafat", relation: "Filsafat pikiran" },
      { from: "filsafat", to: "spiritualitas", relation: "Kebijaksanaan & rasa" },
      { from: "spiritualitas", to: "psikologi", relation: "Hening & merengkuh rasa" },
      { from: "psikologi", to: "seni", relation: "Pelegaan hati & karya" },
      { from: "seni", to: "sospol", relation: "Karya bermanfaat" },
      { from: "sospol", to: "neurosains", relation: "Kebiasaan orang banyak" },
      { from: "neurosains", to: "psikologi", relation: "Menenangkan saraf & TRE" },
    ] as GraphEdge[],
  },
} as const;
