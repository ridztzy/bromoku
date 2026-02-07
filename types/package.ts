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
