// FRAMEQUIZ - Database pertanyaan
// Dialog dan jawaban mengikuti daftar yang ditentukan kelompok.

const questions = [
    {
        "id": 1,
        "dialogue": "everybody wants to be us",
        "choices": [
            "The Devil Wears Prada",
            "Mean Girls",
            "Legally Blonde",
            "Clueless"
        ],
        "answer": "The Devil Wears Prada",
        "hint": "Film ini berlatar dunia majalah fashion.",
        "category": "Internasional",
        "description": "Kisah seorang jurnalis muda yang memasuki dunia majalah fashion.",
        "year": "2006",
        "director": "David Frankel",
        "genre": "Komedi-drama",
        "country": "Amerika Serikat",
    },
    {
        "id": 2,
        "dialogue": "why are you so obsessed with me",
        "choices": [
            "Clueless",
            "Mean Girls",
            "Legally Blonde",
            "The Devil Wears Prada"
        ],
        "answer": "Mean Girls",
        "hint": "Film komedi tentang kehidupan sosial di sebuah sekolah menengah.",
        "category": "Internasional",
        "description": "Komedi remaja tentang pertemanan, popularitas, dan kehidupan sekolah.",
        "year": "2004",
        "director": "Mark Waters",
        "genre": "Komedi remaja",
        "country": "Amerika Serikat",
    },
    {
        "id": 3,
        "dialogue": "What like it’s hard?",
        "choices": [
            "The Devil Wears Prada",
            "Clueless",
            "Legally Blonde",
            "Mean Girls"
        ],
        "answer": "Legally Blonde",
        "hint": "Tokoh utamanya masuk sekolah hukum.",
        "category": "Internasional",
        "description": "Elle Woods membuktikan kemampuannya di lingkungan sekolah hukum.",
        "year": "2001",
        "director": "Robert Luketic",
        "genre": "Komedi",
        "country": "Amerika Serikat",
    },
    {
        "id": 4,
        "dialogue": "O captain my captain/ Carpe Diem",
        "choices": [
            "Dead Poets Society",
            "Good Will Hunting",
            "The Breakfast Club",
            "Little Women"
        ],
        "answer": "Dead Poets Society",
        "hint": "Film tentang seorang guru sastra yang menginspirasi murid-muridnya.",
        "category": "Internasional",
        "description": "Seorang guru mengajak murid-muridnya melihat sastra dan hidup dari sudut pandang berbeda.",
        "year": "1989",
        "director": "Peter Weir",
        "genre": "Drama",
        "country": "Amerika Serikat",
    },
    {
        "id": 5,
        "dialogue": "Beta Buka Gudang benderanya hilang",
        "choices": [
            "Merah Putih: One for All",
            "Laskar Pelangi",
            "Petualangan Sherina",
            "Ngeri-Ngeri Sedap"
        ],
        "answer": "Merah Putih: One for All",
        "hint": "Judul film ini berkaitan dengan warna bendera Indonesia.",
        "category": "Indonesia",
        "description": "Film Indonesia yang menjadi bagian dari daftar tebak dialog FRAMEQUIZ.",
        "year": "2025",
        "director": "Endiarto",
        "genre": "Animasi keluarga",
        "country": "Indonesia",
    },
    {
        "id": 6,
        "dialogue": "Mau di ulang 1000 kali pun aku tetep milih kamu",
        "choices": [
            "Dilan",
            "Sore",
            "Ada Apa dengan Cinta?",
            "Jatuh Cinta Seperti di Film-Film"
        ],
        "answer": "Sore",
        "hint": "Film ini berkaitan dengan kisah cinta dan perjalanan waktu.",
        "category": "Indonesia",
        "description": "Kisah romansa yang bersinggungan dengan waktu dan pilihan dalam hubungan.",
        "displayTitle": "Sore: Istri dari Masa Depan",
        "year": "2025",
        "director": "Yandy Laurens",
        "genre": "Drama romantis",
        "country": "Indonesia",
    },
    {
        "id": 7,
        "dialogue": "Jangan Rindu, Berat, Kamu ga akan kuat, biar aku aja",
        "choices": [
            "Ada Apa dengan Cinta?",
            "Sore",
            "Dilan",
            "Habibie & Ainun"
        ],
        "answer": "Dilan",
        "hint": "Kisah romansa remaja yang berlatar Bandung.",
        "category": "Indonesia",
        "description": "Kisah romansa remaja yang dikenal melalui karakter Dilan dan Milea.",
        "displayTitle": "Dilan 1990",
        "year": "2018",
        "director": "Fajar Bustomi",
        "genre": "Drama romantis",
        "country": "Indonesia",
    },
    {
        "id": 8,
        "dialogue": "LU PIKIR, DENGAN BIKIN FILM LU BISA NGERASAIN APA YANG ORANG LAIN RASAIN GUS?. SEMUA ROMANSANYA CUMA ADA DI KEPALA LO DOANG GUS!",
        "choices": [
            "Nanti Kita Cerita tentang Hari Ini",
            "Jatuh Cinta Seperti di Film-Film",
            "Sore",
            "Ada Apa dengan Cinta?"
        ],
        "answer": "Jatuh Cinta Seperti di Film-Film",
        "hint": "Film ini bermain dengan batas antara kehidupan nyata dan dunia perfilman.",
        "category": "Indonesia",
        "description": "Cerita tentang cinta, kehidupan, dan cara film membingkai pengalaman manusia.",
        "year": "2023",
        "director": "Yandy Laurens",
        "genre": "Drama romantis",
        "country": "Indonesia",
    },
    {
        "id": 9,
        "dialogue": "Maka di hari kematianku kawan, Pastikan suaraku datang laut, pastikan jiwaku menjadi bagian dari api, pastikan rohku menghidupi sajak ini",
        "choices": [
            "Laskar Pelangi",
            "Jatuh Cinta Seperti di Film-Film",
            "Laut Bercerita",
            "Ada Apa dengan Cinta?"
        ],
        "answer": "Laut Bercerita",
        "hint": "Kisah ini berkaitan dengan aktivisme, kehilangan, dan sejarah.",
        "category": "Indonesia",
        "description": "Kisah yang mengangkat aktivisme, kehilangan, dan ingatan sejarah.",
        "year": "2026",
        "director": "Yosep Anggi Noen",
        "genre": "Drama",
        "country": "Indonesia",
    },
    {
        "id": 10,
        "dialogue": "Salah gw, salah temen temen gw?",
        "choices": [
            "Dilan",
            "Ada Apa dengan Cinta?",
            "Sore",
            "Petualangan Sherina"
        ],
        "answer": "Ada Apa dengan Cinta?",
        "hint": "Film romansa remaja Indonesia yang berpusat pada Cinta dan Rangga.",
        "category": "Indonesia",
        "description": "Film romansa remaja Indonesia yang mengikuti kisah Cinta dan Rangga.",
        "year": "2002",
        "director": "Riri Riza",
        "genre": "Drama romantis",
        "country": "Indonesia",
    }
];

const POINTS_PER_QUESTION = 10;
const TOTAL_QUESTIONS = questions.length;
const MAX_SCORE = TOTAL_QUESTIONS * POINTS_PER_QUESTION;
