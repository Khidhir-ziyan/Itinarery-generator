import type { ItineraryFormData } from '@/types/itinerary';

// Filter options interface
interface ItineraryFilters {
    // Basic filters
    product_name?: string;
    city_trip?: string;
    price_min?: number;
    price_max?: number;
    start_date?: string;
    period_text?: string;
    
    // Array filters
    cover_highlights?: string[];
    inclusions?: string[];
    
    // Advanced filters
    start_date_min?: string;
    start_date_max?: string;
    
    // General search
    search?: string;
    
    // Ordering
    orderBy?: string;
    orderDirection?: 'asc' | 'desc';
}

export const itineraryService = {
    // CREATE: Create itinerary with the correct price field
    async createItinerary(data: Omit<ItineraryFormData, 'id'>) {
        try {
            // Validate that price_rp exists and is valid
            if (data.price_rp === undefined || data.price_rp === null) {
                throw new Error('Price is required and must be a number.');
            }

            // Ensure price_rp is properly formatted as a number
            if (typeof data.price_rp !== 'number') {
                data.price_rp = parseFloat(data.price_rp as any);
            }

            const response = await fetch('/api/itineraries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Failed to create itinerary: ${response.statusText} - ${errorText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error creating itinerary:', error);
            throw error;
        }
    },

    // UPDATE: Update itinerary with the correct price field
    async updateItinerary(id: string, data: Partial<ItineraryFormData>) {
        try {
            // If price_rp exists in the update data, process it
            if (data.price_rp !== undefined && data.price_rp !== null) {
                data.price_rp = typeof data.price_rp === 'number' ? data.price_rp : parseFloat(data.price_rp as any);
            }

            const response = await fetch(`/api/itineraries/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Failed to update itinerary: ${response.statusText} - ${errorText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error updating itinerary:', error);
            throw error;
        }
    },

    // GET ALL: Return all itineraries with optional filters (no mapping needed as types match)
    async getAllItineraries(filters?: ItineraryFilters): Promise<ItineraryFormData[]> {
        try {
            // Build query string from filters
            let queryString = '';
            if (filters) {
                const params = new URLSearchParams();
                
                // Basic equality filters
                if (filters.product_name) params.append('product_name', filters.product_name);
                if (filters.city_trip) params.append('city_trip', filters.city_trip);
                if (filters.period_text) params.append('period_text', filters.period_text);
                if (filters.start_date) params.append('start_date', filters.start_date);
                
                // Price range filters
                if (filters.price_min !== undefined) params.append('price_min', filters.price_min.toString());
                if (filters.price_max !== undefined) params.append('price_max', filters.price_max.toString());
                
                // General search
                if (filters.search) params.append('search', filters.search);
                
                queryString = params.toString();
            }
            
            const url = `/api/itineraries${queryString ? `?${queryString}` : ''}`;
            const response = await fetch(url);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Failed to fetch itineraries: ${response.statusText} - ${errorText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching itineraries:', error);
            throw error;
        }
    },

    // GET BY ID: Return itinerary by ID (no mapping needed as types match)
    async getItineraryById(id: string): Promise<ItineraryFormData> {
        try {
            const response = await fetch(`/api/itineraries/${id}`);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Failed to fetch itinerary: ${response.statusText} - ${errorText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching itinerary by ID:', error);
            throw error;
        }
    },

    async deleteItinerary(id: string) {
        try {
            const response = await fetch(`/api/itineraries/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Failed to delete itinerary: ${response.statusText} - ${errorText}`);
            }
        } catch (error) {
            console.error('Error deleting itinerary:', error);
            throw error;
        }
    },

    // Additional filtering methods
    async getItinerariesByPriceRange(minPrice: number, maxPrice: number): Promise<ItineraryFormData[]> {
        try {
            const response = await fetch(`/api/itineraries?price_min=${minPrice}&price_max=${maxPrice}`);

            if (!response.ok) {
                throw new Error(`Failed to fetch itineraries: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching itineraries by price range:', error);
            throw error;
        }
    },

    async getItinerariesByCity(city: string): Promise<ItineraryFormData[]> {
        try {
            const response = await fetch(`/api/itineraries?city_trip=${encodeURIComponent(city)}`);

            if (!response.ok) {
                throw new Error(`Failed to fetch itineraries: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching itineraries by city:', error);
            throw error;
        }
    },

    async getItinerariesByDateRange(startDate: string, endDate: string): Promise<ItineraryFormData[]> {
        try {
            // For simplicity in our in-memory implementation, we'll fetch all and filter client-side
            const allItineraries = await this.getAllItineraries();
            return allItineraries.filter(itinerary => {
                const itineraryDate = new Date(itinerary.start_date);
                const start = new Date(startDate);
                const end = new Date(endDate);
                return itineraryDate >= start && itineraryDate <= end;
            });
        } catch (error) {
            console.error('Error fetching itineraries by date range:', error);
            throw error;
        }
    },

    async getItinerariesWithHighlights(highlights: string[]): Promise<ItineraryFormData[]> {
        try {
            // For simplicity in our in-memory implementation, we'll fetch all and filter client-side
            const allItineraries = await this.getAllItineraries();
            return allItineraries.filter(itinerary => {
                return highlights.every(highlight => 
                    itinerary.cover_highlights.some(h => h.toLowerCase().includes(highlight.toLowerCase()))
                );
            });
        } catch (error) {
            console.error('Error fetching itineraries with highlights:', error);
            throw error;
        }
    },

    // Mock image upload (would connect to a file server in a real app)
    async uploadImage(file: File, bucket: string = 'itinerary-images') {
        // In a real implementation, you would upload to a file server or cloud storage
        // For now, we'll return a placeholder URL
        // This would require a separate file upload endpoint in your Express server
        return URL.createObjectURL(file);
    },

    // Mock image deletion (would connect to a file server in a real app)
    async deleteImage(imageUrl: string, bucket: string = 'itinerary-images') {
        // In a real implementation, you would delete from a file server or cloud storage
        // For now, this would be a no-op
        console.log(`Would delete image: ${imageUrl} from bucket: ${bucket}`);
    }
};