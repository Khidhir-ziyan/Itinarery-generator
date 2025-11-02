import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { MultiStepItineraryForm } from "@/components/form/MultiStepItineraryForm";
import { itineraryService } from "@/lib/itineraryService";
import type { ItineraryFormData } from "@/types/itinerary";
import { pdfService } from "@/lib/pdfService";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardTabs } from "@/components/dashboard/DashboardTabs";
import { ItineraryFilters } from "@/components/dashboard/ItineraryFilters";
import { LoadingState } from "@/components/dashboard/LoadingState";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { ItineraryGrid } from "@/components/dashboard/ItineraryGrid";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Check if user is authenticated
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const [activeTab, setActiveTab] = useState<'create' | 'view'>('create');
  const [itineraries, setItineraries] = useState<ItineraryFormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({ start: '', end: '' });
  const [cityFilter, setCityFilter] = useState('');
  const [formData, setFormData] = useState<Partial<ItineraryFormData>>({
    product_name: '',
    city_trip: '',
    price_rp: 0,
    period_text: '',
    start_date: '',
    cover_highlights: [],
    brand_info: {
      logo_url: '',
      instagram: '',
      tiktok: '',
      address: ''
    },
    pricing_details: { twin_share: 0, cnb: 0, tax: 0 },
    daily_activities: [],
    inclusions: [],
    exclusions: [],
    terms: [],
    mandatory_shops: []
  });

  const handleFormSubmit = async (formData: Partial<ItineraryFormData>) => {
    toast.loading("Creating itinerary...", { id: "create-itinerary" });
    
    const completeFormData: Omit<ItineraryFormData, 'id'> = {
      product_name: formData.product_name || '',
      city_trip: formData.city_trip || '',
      price_rp: formData.price_rp || 0,
      period_text: formData.period_text || '',
      start_date: formData.start_date || '',
      cover_highlights: formData.cover_highlights || [],
      brand_info: formData.brand_info || {
        logo_url: '',
        instagram: '',
        tiktok: '',
        address: ''
      },
      pricing_details: formData.pricing_details || { twin_share: 0, cnb: 0, tax: 0 },
      daily_activities: formData.daily_activities || [],
      inclusions: formData.inclusions || [],
      exclusions: formData.exclusions || [],
      terms: formData.terms || [],
      mandatory_shops: formData.mandatory_shops || []
    };

    if (completeFormData.start_date === '') {
      delete (completeFormData as any).start_date;
    }

    try {
      for (const day of completeFormData.daily_activities) {
        const photoPromises = day.photos.map(photo => {
          if (photo instanceof File) {
            return itineraryService.uploadImage(photo);
          } else {
            return Promise.resolve(photo as string);
          }
        });
        day.photos = await Promise.all(photoPromises);
      }

      await itineraryService.createItinerary(completeFormData);
      toast.success("Itinerary created successfully!", { id: "create-itinerary" });
      setActiveTab('view');
      loadItineraries();
    } catch (error) {
      console.error("Error creating itinerary:", error);
      toast.error("Failed to create itinerary. Please try again.", { id: "create-itinerary" });
    }
  };

  const loadItineraries = async () => {
    setLoading(true);

    const filters: any = {};

    if (searchQuery) {
      filters.search = searchQuery;
    }

    if (priceRange[0] > 0 || priceRange[1] < 10000) {
      filters.price_min = priceRange[0];
      filters.price_max = priceRange[1];
    }

    if (dateRange.start && dateRange.end) {
      filters.start_date_min = dateRange.start;
      filters.start_date_max = dateRange.end;
    }

    if (cityFilter) {
      filters.city_trip = cityFilter;
    }

    filters.orderBy = 'created_at';
    filters.orderDirection = 'desc';

    try {
      const savedItineraries = await itineraryService.getAllItineraries(filters);
      setItineraries(savedItineraries);
    } catch (error) {
      console.error("Error loading itineraries:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setPriceRange([0, 10000]);
    setDateRange({ start: '', end: '' });
    setCityFilter('');
  };

  useEffect(() => {
    if (activeTab === 'view') {
      loadItineraries();
    }
  }, [activeTab, searchQuery, priceRange, dateRange, cityFilter]);

  const downloadPDF = async (id: string) => {
    toast.loading("Generating PDF...", { id: "download-pdf" });
    try {
      await pdfService.downloadItineraryPDF(id);
      toast.success("PDF downloaded successfully!", { id: "download-pdf" });
    } catch (error) {
      console.error("Error downloading PDF:", error);
      toast.error("Failed to download PDF. Please try again.", { id: "download-pdf" });
    }
  };

  const deleteItinerary = async (id: string) => {
    if (confirm("Are you sure you want to delete this itinerary?")) {
      toast.loading("Deleting itinerary...", { id: "delete-itinerary" });
      try {
        await itineraryService.deleteItinerary(id);
        toast.success("Itinerary deleted successfully!", { id: "delete-itinerary" });
        loadItineraries();
      } catch (error) {
        console.error("Error deleting itinerary:", error);
        toast.error("Failed to delete itinerary. Please try again.", { id: "delete-itinerary" });
      }
    }
  };

  const hasFilters = searchQuery || priceRange[0] > 0 || priceRange[1] < 10000 || dateRange.start || cityFilter;

  return (
    <DashboardLayout>
      <div className="min-h-screen p-4 md:p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header Section */}
          <DashboardHeader onCreateClick={() => setActiveTab('create')} />

          {/* Tab Navigation */}
          <DashboardTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            itinerariesCount={itineraries.length}
          />

          {/* Content Area */}
          {activeTab === 'create' ? (
            <div className="rounded-2xl shadow-sm">
              <MultiStepItineraryForm
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleFormSubmit}
              />
            </div>
          ) : (
            <div>
              {/* Filter Section */}
              <ItineraryFilters
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                cityFilter={cityFilter}
                onCityFilterChange={setCityFilter}
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
                onResetFilters={resetFilters}
              />

              {/* Loading, Empty, or Grid State */}
              {loading ? (
                <LoadingState />
              ) : itineraries.length === 0 ? (
                <EmptyState
                  hasFilters={!!hasFilters}
                  onCreateClick={() => setActiveTab('create')}
                />
              ) : (
                <ItineraryGrid
                  itineraries={itineraries}
                  onDownloadPDF={downloadPDF}
                  onDelete={deleteItinerary}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
