export interface DayActivity {
  day_number: number;
  date: string;
  meals: string; // e.g., (B/L/D) atau (-/L/D)
  title_location: string; // Judul Hari / Tujuan Utama
  description: string; // Deskripsi acara/event hari itu
  photos: (string | File)[]; // Array of Supabase Storage URLs (min 1, max 3)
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

export interface ItineraryFormData {
  id?: string;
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
}