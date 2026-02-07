export interface Slide {
  id: number;
  image: string;
  title: {
    en: string;
    id: string;
  };
  location: {
    en: string;
    id: string;
  };
  heading: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
}

export const slides: Slide[] = [
  {
    id: 1,
    image: "/images/slide/image1.png", // Red Jeep & Bromo
    title: {
      en: "Mount Bromo",
      id: "Gunung Bromo",
    },
    location: {
      en: "East Java, Indonesia",
      id: "Jawa Timur, Indonesia",
    },
    heading: {
      en: "Discover the Magic of Mount Bromo",
      id: "Temukan Keajaiban Gunung Bromo",
    },
    description: {
      en: "Experience an unforgettable adventure with tour packages designed just for you.",
      id: "Rasakan petualangan tak terlupakan dengan paket wisata yang dirancang khusus untuk Anda.",
    },
  },
  {
    id: 2,
    image: "/images/slide/image2.png", // Sunrise Silhouette
    title: {
      en: "Golden Sunrise",
      id: "Golden Sunrise",
    },
    location: {
      en: "Penanjakan Point",
      id: "Titik Penanjakan",
    },
    heading: {
      en: "Witness the Best Golden Sunrise",
      id: "Saksikan Golden Sunrise Terbaik",
    },
    description: {
      en: "Enjoy the magical moment when the sun rises over the Bromo caldera from the highest viewpoint.",
      id: "Nikmati momen magis saat matahari terbit menyinari kaldera Bromo dari titik pandang tertinggi.",
    },
  },
  {
    id: 3,
    image: "/images/slide/image3.png", // Jeep Adventure
    title: {
      en: "Jeep Adventure",
      id: "Petualangan Jeep",
    },
    location: {
      en: "Sea of Sand",
      id: "Lautan Pasir",
    },
    heading: {
      en: "Challenging Jeep Adventure",
      id: "Petualangan Jeep Menantang",
    },
    description: {
      en: "Explore the whispering sands and extreme terrain with our legendary Hardtop 4x4 fleet.",
      id: "Jelajahi lautan pasir berbisik dan medan ekstrem dengan armada Hardtop 4x4 kami yang legendaris.",
    },
  },
  {
    id: 4,
    image: "/images/slide/image4.png", // Kawah Ijen
    title: {
      en: "Kawah Ijen",
      id: "Kawah Ijen",
    },
    location: {
      en: "Blue Fire Crater",
      id: "Kawah Api Biru",
    },
    heading: {
      en: "Rare Blue Fire Phenomenon",
      id: "Fenomena Blue Fire Langka",
    },
    description: {
      en: "Witness the eternal blue fire miracle at Kawah Ijen, a natural phenomenon found in only two places on earth.",
      id: "Saksikan keajaiban api biru abadi di Kawah Ijen, fenomena alam yang hanya ada dua di dunia.",
    },
  },
  {
    id: 5,
    image: "/images/slide/image5.png", // Tumpak Sewu
    title: {
      en: "Tumpak Sewu",
      id: "Tumpak Sewu",
    },
    location: {
      en: "Thousand Waterfalls",
      id: "Air Terjun Sewu",
    },
    heading: {
      en: "A Slice of Heaven at Tumpak Sewu",
      id: "Serpihan Surga Tumpak Sewu",
    },
    description: {
      en: 'Feel the magnificence of "Thousand Waterfalls", the exotic Niagara of East Java.',
      id: 'Rasakan kemegahan "Air Terjun Sewu" yang memukau, Niagara-nya Jawa Timur yang eksotis.',
    },
  },
  {
    id: 6,
    image: "/images/slide/image6.png", // Savana Hill
    title: {
      en: "Savana Hill",
      id: "Bukit Savana",
    },
    location: {
      en: "Teletubbies Hill",
      id: "Bukit Teletubbies",
    },
    heading: {
      en: "The Charm of Green Savanna",
      id: "Pesona Padang Savana Hijau",
    },
    description: {
      en: "Take photos in the soothing expanse of Teletubbies Hill's green hills.",
      id: "Berfoto di hamparan bukit hijau Teletubbies yang menenangkan mata dan jiwa.",
    },
  },
  {
    id: 7,
    image: "/images/slide/image7.png", // Milky Way
    title: {
      en: "Milky Way",
      id: "Milky Way",
    },
    location: {
      en: "Night Sky Bromo",
      id: "Langit Malam Bromo",
    },
    heading: {
      en: "Galaxy in the Bromo Sky",
      id: "Galaksi di Langit Bromo",
    },
    description: {
      en: "Spend the night under a roof of thousands of stars, capturing the mesmerizing beauty of the Milky Way.",
      id: "Bermalam di bawah atap ribuan bintang, abadikan keindahan Milky Way yang mempesona.",
    },
  },
];
