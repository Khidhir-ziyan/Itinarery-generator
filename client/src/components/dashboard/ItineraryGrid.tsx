import type { ItineraryFormData } from "@/types/itinerary";
import { ItineraryCard } from "./ItineraryCard";

interface ItineraryGridProps {
  itineraries: ItineraryFormData[];
  onDownloadPDF: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ItineraryGrid = ({ itineraries, onDownloadPDF, onDelete }: ItineraryGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {itineraries.map((itinerary) => (
        <ItineraryCard
          key={itinerary.id}
          itinerary={itinerary}
          onDownloadPDF={onDownloadPDF}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
