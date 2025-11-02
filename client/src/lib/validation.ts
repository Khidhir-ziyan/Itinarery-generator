import type { ItineraryFormData } from '@/types/itinerary';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateItineraryData = (data: Partial<ItineraryFormData>): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Validate required fields
  if (!data.product_name || data.product_name.trim() === '') {
    errors.push({ field: 'product_name', message: 'Product name is required' });
  }

  if (!data.city_trip || data.city_trip.trim() === '') {
    errors.push({ field: 'city_trip', message: 'Cities to visit are required' });
  }

  if (data.price_rp === undefined || data.price_rp < 0) {
    errors.push({ field: 'price_rp', message: 'Valid price is required' });
  }

  if (!data.period_text || data.period_text.trim() === '') {
    errors.push({ field: 'period_text', message: 'Duration is required' });
  }

  if (!data.start_date || data.start_date.trim() === '') {
    errors.push({ field: 'start_date', message: 'Start date is required' });
  }

  // Validate highlights - at least one is required
  if (!data.cover_highlights || data.cover_highlights.length === 0 || 
      data.cover_highlights.every(h => h.trim() === '')) {
    errors.push({ field: 'cover_highlights', message: 'At least one highlight is required' });
  }

  // Validate brand info
  if (!data.brand_info?.logo_url) {
    errors.push({ field: 'brand_info.logo_url', message: 'Logo URL is required' });
  }

  if (!data.brand_info?.address) {
    errors.push({ field: 'brand_info.address', message: 'Company address is required' });
  }

  // Validate pricing details
  if (data.pricing_details?.twin_share === undefined || data.pricing_details.twin_share < 0) {
    errors.push({ field: 'pricing_details.twin_share', message: 'Valid twin share price is required' });
  }

  if (data.pricing_details?.cnb === undefined || data.pricing_details.cnb < 0) {
    errors.push({ field: 'pricing_details.cnb', message: 'Valid child no bed price is required' });
  }

  if (data.pricing_details?.tax === undefined || data.pricing_details.tax < 0) {
    errors.push({ field: 'pricing_details.tax', message: 'Valid tax amount is required' });
  }

  // Validate daily activities - at least one is required
  if (!data.daily_activities || data.daily_activities.length === 0) {
    errors.push({ field: 'daily_activities', message: 'At least one daily activity is required' });
  } else {
    data.daily_activities.forEach((activity, index) => {
      if (!activity.title_location || activity.title_location.trim() === '') {
        errors.push({ field: `daily_activities[${index}].title_location`, message: `Day ${index + 1}: Location is required` });
      }

      if (!activity.description || activity.description.trim() === '') {
        errors.push({ field: `daily_activities[${index}].description`, message: `Day ${index + 1}: Description is required` });
      }

      if (!activity.date) {
        errors.push({ field: `daily_activities[${index}].date`, message: `Day ${index + 1}: Date is required` });
      }

      // Validate photos - at least one photo is required per day (per requirements)
      if (!activity.photos || activity.photos.length === 0) {
        errors.push({ field: `daily_activities[${index}].photos`, message: `Day ${index + 1}: At least one photo is required` });
      }
    });
  }

  // Validate inclusions - at least one is required
  if (!data.inclusions || data.inclusions.length === 0 || 
      data.inclusions.every(i => i.trim() === '')) {
    errors.push({ field: 'inclusions', message: 'At least one inclusion is required' });
  }

  return errors;
};

export const getFieldError = (fieldName: string, errors: ValidationError[]) => {
  return errors.find(error => error.field === fieldName)?.message;
};