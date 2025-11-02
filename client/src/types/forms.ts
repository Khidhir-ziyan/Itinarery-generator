import type { DayActivity, BrandInfo, PricingDetails, ExclusionItem, TermItem, MandatoryShop } from './itinerary';

export interface CoverFormData {
  product_name: string;
  city_trip: string;
  price_usd: number;
  period_text: string;
  start_date: string;
  cover_highlights: string[];
  brand_info: BrandInfo;
}

export interface PricingFormData {
  pricing_details: PricingDetails;
  inclusions: string[];
  exclusions: ExclusionItem[];
}

export interface ActivitiesFormData {
  daily_activities: DayActivity[];
  terms: TermItem[];
  mandatory_shops: MandatoryShop[];
}



