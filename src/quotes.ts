/**
 * Quote interface definition
 */
export interface Quote {
  id: string;
  text: string;
  author?: string;
  category: 'motivation' | 'productivity' | 'inspiration';
  language: 'id' | 'en';
}

/**
 * Collection of motivational quotes for developers
 */
export const quotes: Quote[] = [
  // Motivasi - Bahasa Indonesia
  {
    id: "1",
    text: "Jangan berhenti ketika lelah, berhentilah ketika selesai.",
    category: "motivation",
    language: "id"
  },
  {
    id: "2",
    text: "Setiap bug adalah kesempatan untuk belajar sesuatu yang baru.",
    category: "motivation",
    language: "id"
  },
  {
    id: "3",
    text: "Kode yang kamu tulis hari ini adalah warisan untuk masa depan.",
    category: "motivation",
    language: "id"
  },
  {
    id: "4",
    text: "Kesuksesan adalah hasil dari konsistensi kecil yang dilakukan setiap hari.",
    category: "motivation",
    language: "id"
  },
  {
    id: "5",
    text: "Jangan takut untuk memulai dari nol, semua expert pernah menjadi pemula.",
    category: "motivation",
    language: "id"
  },

  // Produktivitas - Bahasa Indonesia
  {
    id: "6",
    text: "Kode yang baik adalah dokumentasi terbaiknya sendiri.",
    author: "Steve McConnell",
    category: "productivity",
    language: "id"
  },
  {
    id: "7",
    text: "Refactoring adalah investasi untuk masa depan kode yang lebih baik.",
    category: "productivity",
    language: "id"
  },
  {
    id: "8",
    text: "Debugging adalah seni menemukan jarum di tumpukan jerami.",
    category: "productivity",
    language: "id"
  },
  {
    id: "9",
    text: "Test dulu, baru code. Kualitas adalah prioritas, bukan opsi.",
    category: "productivity",
    language: "id"
  },
  {
    id: "10",
    text: "Kode yang simple lebih baik daripada kode yang kompleks.",
    category: "productivity",
    language: "id"
  },

  // Inspirasi - Bahasa Indonesia
  {
    id: "11",
    text: "Teknologi adalah alat, kreativitas adalah kekuatan.",
    category: "inspiration",
    language: "id"
  },
  {
    id: "12",
    text: "Setiap aplikasi yang hebat dimulai dari satu baris kode.",
    category: "inspiration",
    language: "id"
  },
  {
    id: "13",
    text: "Developer yang baik menulis kode untuk manusia, bukan untuk mesin.",
    category: "inspiration",
    language: "id"
  },
  {
    id: "14",
    text: "Inovasi dimulai ketika kamu berani mencoba hal yang berbeda.",
    category: "inspiration",
    language: "id"
  },
  {
    id: "15",
    text: "Kode adalah puisi modern, tulis dengan indah dan bermakna.",
    category: "inspiration",
    language: "id"
  },

  // Motivasi - English
  {
    id: "16",
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
    category: "productivity",
    language: "en"
  },
  {
    id: "17",
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
    category: "productivity",
    language: "en"
  },
  {
    id: "18",
    text: "The best error message is the one that never shows up.",
    author: "Thomas Fuchs",
    category: "productivity",
    language: "en"
  },
  {
    id: "19",
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
    category: "productivity",
    language: "en"
  },
  {
    id: "20",
    text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler",
    category: "productivity",
    language: "en"
  },

  // Tambahan quotes Indonesia
  {
    id: "21",
    text: "Commit kecil hari ini lebih baik daripada commit besar besok.",
    category: "productivity",
    language: "id"
  },
  {
    id: "22",
    text: "Error adalah guru terbaik dalam perjalanan menjadi developer.",
    category: "motivation",
    language: "id"
  },
  {
    id: "23",
    text: "Kode yang clean adalah kode yang mudah di-maintain.",
    category: "productivity",
    language: "id"
  },
  {
    id: "24",
    text: "Jangan menulis kode untuk hari ini, tulis untuk 6 bulan ke depan.",
    category: "inspiration",
    language: "id"
  },
  {
    id: "25",
    text: "Setiap developer hebat pernah mengalami imposter syndrome.",
    category: "motivation",
    language: "id"
  },
  {
    id: "26",
    text: "Dokumentasi yang baik adalah hadiah untuk diri sendiri di masa depan.",
    category: "productivity",
    language: "id"
  },
  {
    id: "27",
    text: "Belajar dari error orang lain, jangan ulangi kesalahan yang sama.",
    category: "inspiration",
    language: "id"
  },
  {
    id: "28",
    text: "Version control adalah mesin waktu untuk kode kamu.",
    category: "productivity",
    language: "id"
  },
  {
    id: "29",
    text: "Kode yang kamu tulis hari ini adalah legacy code besok.",
    category: "inspiration",
    language: "id"
  },
  {
    id: "30",
    text: "Jangan takut bertanya, semua developer pernah tidak tahu.",
    category: "motivation",
    language: "id"
  }
];

/**
 * Get a random quote from the collection
 * @param language - Filter by language (optional)
 * @param category - Filter by category (optional)
 * @returns Random quote
 */
export function getRandomQuote(
  language?: 'id' | 'en' | 'both',
  category?: 'all' | 'motivation' | 'productivity' | 'inspiration'
): Quote {
  let filteredQuotes = [...quotes];

  // Filter by language
  if (language && language !== 'both') {
    filteredQuotes = filteredQuotes.filter(q => q.language === language);
  }

  // Filter by category
  if (category && category !== 'all') {
    filteredQuotes = filteredQuotes.filter(q => q.category === category);
  }

  // Return random quote
  const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
  return filteredQuotes[randomIndex];
}
