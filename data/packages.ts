export interface TourPackage {
  id: string;
  slug: string;
  title: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
  duration: {
    days: number;
    nights: number;
  };
  priceRange: string;
  image: string;
  gallery: string[];
  itinerary: {
    en: Array<{
      day: number;
      title: string;
      activities: string[];
    }>;
    id: Array<{
      day: number;
      title: string;
      activities: string[];
    }>;
  };
  highlights: {
    en: string[];
    id: string[];
  };
  included: {
    en: string[];
    id: string[];
  };
  notIncluded: {
    en: string[];
    id: string[];
  };
  category: string;
}

export const packages: TourPackage[] = [
  {
    id: '1',
    slug: 'open-trip-bromo',
    title: {
      en: 'Open Trip Bromo: A Budget-Friendly Way to Enjoy the Sunrise',
      id: 'Open Trip Bromo: Cara Hemat Menikmati Matahari Terbit'
    },
    description: {
      en: 'Join other travelers in this shared tour to Mount Bromo. Perfect for solo travelers and small groups looking for a budget-friendly adventure.',
      id: 'Bergabunglah dengan wisatawan lain dalam tur gabungan ke Gunung Bromo. Sempurna untuk solo traveler dan grup kecil yang mencari petualangan hemat.'
    },
    duration: { days: 1, nights: 0 },
    priceRange: 'IDR 350.000 - 550.000 / pax',
    image: 'https://wonderfulbromo.com/wp-content/uploads/2025/12/923d0f11c5df8fecdd113fd4351b2fa0-360x240.jpg', // Using a generic Bromo image
    gallery: ['https://wonderfulbromo.com/wp-content/uploads/2025/12/923d0f11c5df8fecdd113fd4351b2fa0-360x240.jpg'],
    itinerary: {
      en: [
        {
          day: 1,
          title: 'Bromo Sunrise Tour',
          activities: [
            'Pick-up from meeting point (Malang/Surabaya)',
            'Transfer to Bromo by 4WD Jeep',
            'Sunrise at Penanjakan/King Kong Hill',
            'Hike to Bromo Crater',
            'Visit Whispering Sands & Teletubbies Hill',
            'Return to meeting point'
          ]
        }
      ],
      id: [
        {
          day: 1,
          title: 'Tur Sunrise Bromo',
          activities: [
            'Penjemputan dari meeting point (Malang/Surabaya)',
            'Perjalanan ke Bromo dengan Jeep 4WD',
            'Sunrise di Penanjakan/Bukit King Kong',
            'Mendaki Kawah Bromo',
            'Kunjungi Pasir Berbisik & Bukit Teletubbies',
            'Kembali ke meeting point'
          ]
        }
      ]
    },
    highlights: {
      en: ['Budget friendly', 'Meet new friends', 'Full Bromo experience', 'shared Jeep'],
      id: ['Hemat biaya', 'Bertemu teman baru', 'Pengalaman Bromo lengkap', 'Jeep gabungan']
    },
    included: {
      en: ['Shared transportation', 'Jeep rental', 'Entrance tickets', 'Driver/Guide'],
      id: ['Transportasi gabungan', 'Sewa Jeep', 'Tiket masuk', 'Supir/Pemandu']
    },
    notIncluded: {
      en: ['Meals', 'Personal expenses', 'Horse riding'],
      id: ['Makanan', 'Pengeluaran pribadi', 'Sewa kuda']
    },
    category: 'volcano'
  },
  {
    id: '2',
    slug: 'private-trip-bromo',
    title: {
      en: 'Private Trip Bromo: Exclusive Holiday with Extra Comfort',
      id: 'Private Trip Bromo: Liburan Eksklusif dengan Kenyamanan Ekstra'
    },
    description: {
      en: 'Enjoy a private Mount Bromo adventure without joining a big group. Experience quiet atmosphere, flexible schedule, and exclusive service.',
      id: 'Nikmati petualangan Gunung Bromo pribadi tanpa bergabung dengan grup besar. Rasakan atmosfer tenang, jadwal fleksibel, dan layanan eksklusif.'
    },
    duration: { days: 1, nights: 0 },
    priceRange: 'IDR 1.500.000 - 2.500.000',
    image: 'https://wonderfulbromo.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-20-at-17.22.49-360x240.jpeg',
    gallery: ['https://wonderfulbromo.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-20-at-17.22.49-360x240.jpeg'],
    itinerary: {
      en: [
        {
          day: 1,
          title: 'Private Bromo Sunrise Tour',
          activities: [
            'Private pick-up from your hotel',
            '4WD Jeep tour to sunrise viewpoint',
            'Witness stunning Bromo sunrise',
            'Visit Bromo crater',
            'Explore Whispering Sand (Pasir Berbisik)',
            'Visit Savanna hill',
            'Return to hotel'
          ]
        }
      ],
      id: [
        {
          day: 1,
          title: 'Tur Sunrise Bromo Pribadi',
          activities: [
            'Penjemputan pribadi dari hotel',
            'Tur Jeep 4WD ke titik sunrise',
            'Saksikan sunrise Bromo yang menakjubkan',
            'Kunjungi kawah Bromo',
            'Jelajahi Pasir Berbisik',
            'Kunjungi bukit Savanna',
            'Kembali ke hotel'
          ]
        }
      ]
    },
    highlights: {
      en: ['Private experience', 'Flexible schedule', 'Exclusive service', 'Stunning sunrise'],
      id: ['Pengalaman pribadi', 'Jadwal fleksibel', 'Layanan eksklusif', 'Sunrise menakjubkan']
    },
    included: {
      en: ['Private 4WD Jeep', 'Professional guide', 'Entrance fees', 'Hotel pick-up/drop-off'],
      id: ['Jeep 4WD pribadi', 'Pemandu profesional', 'Tiket masuk', 'Antar-jemput hotel']
    },
    notIncluded: {
      en: ['Accommodation', 'Meals', 'Personal expenses'],
      id: ['Akomodasi', 'Makanan', 'Pengeluaran pribadi']
    },
    category: 'volcano'
  },
  {
    id: '3',
    slug: 'surabaya-bromo-ijen-3d2n',
    title: {
      en: 'Surabaya – Bromo – Ijen Itinerary (3 Days 2 Nights)',
      id: 'Itinerary Surabaya – Bromo – Ijen (3 Hari 2 Malam)'
    },
    description: {
      en: 'Perfect for those seeking to explore East Java\'s iconic landmarks in a short time! Experience Bromo sunrise and Ijen blue fire in one comprehensive tour.',
      id: 'Sempurna bagi mereka yang ingin menjelajahi landmark ikonik Jawa Timur dalam waktu singkat! Rasakan sunrise Bromo dan api biru Ijen dalam satu tur lengkap.'
    },
    duration: { days: 3, nights: 2 },
    priceRange: 'IDR 2.800.000 - 4.500.000',
    image: 'https://wonderfulbromo.com/wp-content/uploads/2024/12/WhatsApp-Image-2025-07-17-at-16.41.32-360x240.jpeg',
    gallery: ['https://wonderfulbromo.com/wp-content/uploads/2024/12/WhatsApp-Image-2025-07-17-at-16.41.32-360x240.jpeg'],
    itinerary: {
      en: [
        {
          day: 1,
          title: 'Surabaya – Mount Bromo',
          activities: [
            'Pick-up at Juanda Airport or Surabaya hotel',
            'Drive to Cemoro Lawang village',
            'Check-in at guesthouse near Bromo',
            'Free time to explore village',
            'Rest and prepare for early morning tour'
          ]
        },
        {
          day: 2,
          title: 'Bromo Sunrise – Transfer to Ijen Area',
          activities: [
            'Early morning 4WD Jeep tour',
            'Sunrise at viewpoint',
            'Visit Bromo crater',
            'Breakfast at guesthouse',
            'Drive to Ijen area (5-6 hours)',
            'Check-in at hotel near Ijen'
          ]
        },
        {
          day: 3,
          title: 'Ijen Blue Fire – Banyuwangi',
          activities: [
            'Midnight departure for Ijen',
            'Hike to see blue fire',
            'Sunrise at crater rim',
            'Return to hotel for breakfast',
            'Transfer to Banyuwangi station/airport or Surabaya'
          ]
        }
      ],
      id: [
        {
          day: 1,
          title: 'Surabaya – Gunung Bromo',
          activities: [
            'Penjemputan di Bandara Juanda atau hotel Surabaya',
            'Perjalanan ke desa Cemoro Lawang',
            'Check-in di penginapan dekat Bromo',
            'Waktu bebas untuk menjelajahi desa',
            'Istirahat dan persiapan tur pagi'
          ]
        },
        {
          day: 2,
          title: 'Sunrise Bromo – Transfer ke Area Ijen',
          activities: [
            'Tur Jeep 4WD pagi hari',
            'Sunrise di viewpoint',
            'Kunjungi kawah Bromo',
            'Sarapan di penginapan',
            'Perjalanan ke area Ijen (5-6 jam)',
            'Check-in di hotel dekat Ijen'
          ]
        },
        {
          day: 3,
          title: 'Api Biru Ijen – Banyuwangi',
          activities: [
            'Keberangkatan tengah malam ke Ijen',
            'Pendakian untuk melihat api biru',
            'Sunrise di bibir kawah',
            'Kembali ke hotel untuk sarapan',
            'Transfer ke stasiun/bandara Banyuwangi atau Surabaya'
          ]
        }
      ]
    },
    highlights: {
      en: ['Bromo sunrise', 'Ijen blue fire', 'Two iconic volcanoes', 'Complete East Java experience'],
      id: ['Sunrise Bromo', 'Api biru Ijen', 'Dua gunung berapi ikonik', 'Pengalaman lengkap Jawa Timur']
    },
    included: {
      en: ['Private transportation', 'Professional guide', 'Accommodation (2 nights)', 'Entrance fees', '4WD Jeep'],
      id: ['Transportasi pribadi', 'Pemandu profesional', 'Akomodasi (2 malam)', 'Tiket masuk', 'Jeep 4WD']
    },
    notIncluded: {
      en: ['Meals', 'Personal expenses', 'Tips', 'Travel insurance'],
      id: ['Makanan', 'Pengeluaran pribadi', 'Tips', 'Asuransi perjalanan']
    },
    category: 'volcano'
  },
  {
    id: '4',
    slug: 'surabaya-bromo-tumpak-sewu-ijen-4d3n',
    title: {
      en: 'Surabaya – Tumpak Sewu – Bromo – Ijen Tour (4 Days 3 Nights)',
      id: 'Tur Surabaya – Tumpak Sewu – Bromo – Ijen (4 Hari 3 Malam)'
    },
    description: {
      en: '4D3N East Java Volcano & Waterfall Adventure from Surabaya to Banyuwangi. Experience Tumpak Sewu waterfall, Bromo sunrise, and Ijen blue fire in optimal route.',
      id: 'Petualangan Gunung Berapi & Air Terjun Jawa Timur 4H3M dari Surabaya ke Banyuwangi. Rasakan air terjun Tumpak Sewu, sunrise Bromo, dan api biru Ijen dengan rute optimal.'
    },
    duration: { days: 4, nights: 3 },
    priceRange: 'IDR 3.800.000 - 5.800.000',
    image: 'https://wonderfulbromo.com/wp-content/uploads/2025/03/kawah-ijen-volcano-360x240.jpg',
    gallery: ['https://wonderfulbromo.com/wp-content/uploads/2025/03/kawah-ijen-volcano-360x240.jpg'],
    itinerary: {
      en: [
        {
          day: 1,
          title: 'Arrival in Surabaya – Tumpak Sewu',
          activities: [
            'Pick-up from Surabaya Airport/Hotel',
            'Drive to Tumpak Sewu area (3-4 hours)',
            'Check-in at hotel near waterfall',
            'Light afternoon trek (optional)',
            'Rest and prepare for next day'
          ]
        },
        {
          day: 2,
          title: 'Tumpak Sewu Waterfall – Mount Bromo',
          activities: [
            'Early morning exploration of Tumpak Sewu',
            'Trek down to waterfall base',
            'Photo session at the stunning waterfall',
            'Return and check-out',
            'Drive to Bromo area (2-3 hours)',
            'Check-in at guesthouse near Bromo'
          ]
        },
        {
          day: 3,
          title: 'Bromo Sunrise Tour – Transfer to Ijen',
          activities: [
            'Early morning 4WD Jeep tour (03:00 AM)',
            'Sunrise at Penanjakan viewpoint',
            'Visit Bromo crater',
            'Explore Whispering Sand & Savanna',
            'Return for breakfast and check-out',
            'Drive to Ijen area (4-5 hours)',
            'Check-in and rest at hotel near Ijen'
          ]
        },
        {
          day: 4,
          title: 'Ijen Blue Fire – Banyuwangi Departure',
          activities: [
            'Midnight departure to Ijen (01:00 AM)',
            'Hike to crater for blue fire viewing',
            'Witness the rare blue flames',
            'Sunrise at Ijen crater rim',
            'Return to hotel for breakfast and shower',
            'Transfer to Banyuwangi Airport/Station or return to Surabaya'
          ]
        }
      ],
      id: [
        {
          day: 1,
          title: 'Tiba di Surabaya – Tumpak Sewu',
          activities: [
            'Penjemputan dari Bandara/Hotel Surabaya',
            'Perjalanan ke area Tumpak Sewu (3-4 jam)',
            'Check-in di hotel dekat air terjun',
            'Trek sore ringan (opsional)',
            'Istirahat dan persiapan hari berikutnya'
          ]
        },
        {
          day: 2,
          title: 'Air Terjun Tumpak Sewu – Gunung Bromo',
          activities: [
            'Eksplorasi pagi hari Tumpak Sewu',
            'Trek turun ke dasar air terjun',
            'Sesi foto di air terjun yang menakjubkan',
            'Kembali dan check-out',
            'Perjalanan ke area Bromo (2-3 jam)',
            'Check-in di penginapan dekat Bromo'
          ]
        },
        {
          day: 3,
          title: 'Tur Sunrise Bromo – Transfer ke Ijen',
          activities: [
            'Tur Jeep 4WD pagi hari (03:00 WIB)',
            'Sunrise di viewpoint Penanjakan',
            'Kunjungi kawah Bromo',
            'Jelajahi Pasir Berbisik & Savanna',
            'Kembali untuk sarapan dan check-out',
            'Perjalanan ke area Ijen (4-5 jam)',
            'Check-in dan istirahat di hotel dekat Ijen'
          ]
        },
        {
          day: 4,
          title: 'Api Biru Ijen – Keberangkatan Banyuwangi',
          activities: [
            'Keberangkatan tengah malam ke Ijen (01:00 WIB)',
            'Pendakian ke kawah untuk melihat api biru',
            'Saksikan fenomena api biru langka',
            'Sunrise di bibir kawah Ijen',
            'Kembali ke hotel untuk sarapan dan mandi',
            'Transfer ke Bandara/Stasiun Banyuwangi atau kembali ke Surabaya'
          ]
        }
      ]
    },
    highlights: {
      en: ['Bromo sunrise', 'Tumpak Sewu waterfall', 'Ijen blue fire', 'Complete East Java adventure'],
      id: ['Sunrise Bromo', 'Air terjun Tumpak Sewu', 'Api biru Ijen', 'Petualangan lengkap Jawa Timur']
    },
    included: {
      en: ['Private transportation', 'Professional guide', 'Accommodation (3 nights)', 'Entrance fees', '4WD Jeep'],
      id: ['Transportasi pribadi', 'Pemandu profesional', 'Akomodasi (3 malam)', 'Tiket masuk', 'Jeep 4WD']
    },
    notIncluded: {
      en: ['Meals', 'Personal expenses', 'Tips'],
      id: ['Makanan', 'Pengeluaran pribadi', 'Tips']
    },
    category: 'volcano-waterfall'
  },
  {
    id: '5',
    slug: 'ijen-sulfur-miners',
    title: {
      en: 'Ijen Sulfur Miners: Witnessing the Lives of Sulfur Miners at Kawah Ijen',
      id: 'Penambang Belerang Ijen: Menyaksikan Kehidupan Penambang Belerang di Kawah Ijen'
    },
    description: {
      en: 'Kawah Ijen is widely known for its rare blue fire phenomenon and dramatic volcanic landscape. Experience the extraordinary lives of sulfur miners in this unique tour.',
      id: 'Kawah Ijen terkenal dengan fenomena api biru langka dan lanskap vulkanik yang dramatis. Rasakan kehidupan luar biasa para penambang belerang dalam tur unik ini.'
    },
    duration: { days: 1, nights: 0 },
    priceRange: 'IDR 850.000 - 1.250.000',
    image: 'https://wonderfulbromo.com/wp-content/uploads/2025/12/923d0f11c5df8fecdd113fd4351b2fa0-360x240.jpg',
    gallery: ['https://wonderfulbromo.com/wp-content/uploads/2025/12/923d0f11c5df8fecdd113fd4351b2fa0-360x240.jpg'],
    itinerary: {
      en: [
        {
          day: 1,
          title: 'Ijen Blue Fire & Sulfur Miners',
          activities: [
            'Early morning pick-up from Banyuwangi',
            'Hike to Kawah Ijen crater',
            'Witness the blue fire phenomenon',
            'Meet and observe sulfur miners at work',
            'Enjoy sunrise at the crater rim',
            'Return to Banyuwangi'
          ]
        }
      ],
      id: [
        {
          day: 1,
          title: 'Api Biru Ijen & Penambang Belerang',
          activities: [
            'Penjemputan pagi dari Banyuwangi',
            'Pendakian ke kawah Ijen',
            'Saksikan fenomena api biru',
            'Bertemu dan amati penambang belerang bekerja',
            'Nikmati sunrise di bibir kawah',
            'Kembali ke Banyuwangi'
          ]
        }
      ]
    },
    highlights: {
      en: ['Blue Fire phenomenon', 'Sulfur miners insight', 'Spectacular sunrise', 'Turquoise crater lake'],
      id: ['Fenomena api biru', 'Wawasan penambang belerang', 'Sunrise spektakuler', 'Danau kawah turkuois']
    },
    included: {
      en: ['Private transportation', 'Professional guide', 'Entrance fees', 'Gas mask rental'],
      id: ['Transportasi pribadi', 'Pemandu profesional', 'Tiket masuk', 'Sewa masker gas']
    },
    notIncluded: {
      en: ['Personal expenses', 'Tips', 'Meals'],
      id: ['Pengeluaran pribadi', 'Tips', 'Makanan']
    },
    category: 'volcano'
  }
];
