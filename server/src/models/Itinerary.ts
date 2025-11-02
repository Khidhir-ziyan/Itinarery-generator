import { v4 as uuidv4 } from 'uuid';

export interface DayActivity {
  day_number: number;
  date: string;
  meals: string; // e.g., (B/L/D) atau (-/L/D)
  title_location: string; // Judul Hari / Tujuan Utama
  description: string; // Deskripsi acara/event hari itu
  photos: string[]; // Array of photo URLs
}

export interface BrandInfo {
  logo_url: string;
  instagram: string;
  tiktok: string;
  address: string;
}

export interface PricingDetails {
  twin_share: number;
  cnb: number; // Child No Bed
  tax: number;
}

export interface ExclusionItem {
  item: string;
  price?: number;
}

export interface TermItem {
  title: string;
  description: string;
}

export interface MandatoryShop {
  name: string;
  penalty: string;
}

export interface Itinerary {
  id: string;
  product_name: string;
  city_trip: string;
  price_rp: number;
  period_text: string;
  start_date: string;
  cover_highlights: string[];
  brand_info: BrandInfo;
  pricing_details: PricingDetails;
  daily_activities: DayActivity[];
  inclusions: string[];
  exclusions: ExclusionItem[];
  terms: TermItem[];
  mandatory_shops: MandatoryShop[];
  created_at: Date;
  updated_at: Date;
}

// In-memory storage for itineraries (in a real app, you'd use a database)
let itineraries: Itinerary[] = [];

export const getAllItineraries = (): Itinerary[] => {
  return itineraries;
};

export const getItineraryById = (id: string): Itinerary | undefined => {
  return itineraries.find(itinerary => itinerary.id === id);
};

export const createItinerary = (itineraryData: Omit<Itinerary, 'id' | 'created_at' | 'updated_at'>): Itinerary => {
  const newItinerary: Itinerary = {
    id: uuidv4(),
    ...itineraryData,
    created_at: new Date(),
    updated_at: new Date()
  };
  itineraries.push(newItinerary);
  return newItinerary;
};

export const updateItinerary = (id: string, itineraryData: Partial<Omit<Itinerary, 'id' | 'created_at' | 'updated_at'>>): Itinerary | undefined => {
  const index = itineraries.findIndex(itinerary => itinerary.id === id);
  if (index === -1) return undefined;
  
  const updatedItinerary: Itinerary = {
    ...itineraries[index],
    ...itineraryData,
    updated_at: new Date()
  };
  
  itineraries[index] = updatedItinerary;
  return updatedItinerary;
};

export const deleteItinerary = (id: string): boolean => {
  const initialLength = itineraries.length;
  itineraries = itineraries.filter(itinerary => itinerary.id !== id);
  return itineraries.length < initialLength;
};

// Search and filter functions
export const searchItineraries = (filters: Partial<Itinerary> = {}): Itinerary[] => {
  return itineraries.filter(itinerary => {
    // Apply filters
    if (filters.product_name && !itinerary.product_name.toLowerCase().includes(filters.product_name.toLowerCase())) {
      return false;
    }
    
    if (filters.city_trip && !itinerary.city_trip.toLowerCase().includes(filters.city_trip.toLowerCase())) {
      return false;
    }
    
    if (filters.price_rp !== undefined) {
      if (filters.price_rp > 0 && itinerary.price_rp < filters.price_rp) {
        return false;
      }
    }
    
    if (filters.period_text && !itinerary.period_text.toLowerCase().includes(filters.period_text.toLowerCase())) {
      return false;
    }
    
    if (filters.start_date && itinerary.start_date !== filters.start_date) {
      return false;
    }
    
    return true;
  });
};