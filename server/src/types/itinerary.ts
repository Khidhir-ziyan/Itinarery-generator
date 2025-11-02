// Type definitions for the itinerary data structure

export interface DayActivity {
  day_number: number;
  date: string;
  meals: string; // e.g., (B/L/D) or (-/L/D)
  title_location: string; // Judul Hari / Tujuan Utama
  description: string; // Deskripsi acara/event hari itu
  photos: string[]; // Array of Supabase Storage URLs (min 1, max 3)
}

export interface ItineraryData {
  id?: string;
  product_name?: string;
  city_trip?: string;
  price_usd?: number;
  period_text?: string;
  start_date?: string;
  cover_highlights?: string[];
  brand_info?: {
    logo_url?: string;
    instagram?: string;
    tiktok?: string;
    address?: string;
  };
  pricing_details?: any; // Detailed pricing information
  daily_activities?: DayActivity[];
  inclusions?: string[];
  exclusions?: any; // Exclusions with items and prices
  terms?: any; // Terms and conditions
  mandatory_shops?: any; // Mandatory shops information
}