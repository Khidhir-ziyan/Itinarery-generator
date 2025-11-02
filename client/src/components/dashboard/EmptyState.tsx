import { Button } from "@/components/ui/button";
import { FileText, PlusCircle } from "lucide-react";

interface EmptyStateProps {
  hasFilters: boolean;
  onCreateClick: () => void;
}

export const EmptyState = ({ hasFilters, onCreateClick }: EmptyStateProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12">
      <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto">
        <div className="bg-primary rounded-full p-6 mb-4">
          <FileText className="h-16 w-16 text-white" />
        </div>
        <h3 className="text-2xl font-bold mb-3 text-gray-800">No Itineraries Found</h3>
        <p className="text-gray-600 mb-8">
          {hasFilters
            ? "No itineraries match your current filters. Try adjusting your search criteria."
            : "Start planning your next adventure by creating your first travel itinerary"
          }
        </p>
        {!hasFilters && (
          <Button
            onClick={onCreateClick}
            className="bg-primary hover:bg-accent shadow-md hover:shadow-lg transition-all text-gray-600"
            size="lg"
          >
            <PlusCircle className="mr-2 h-5 w-5" />
            Create Your First Itinerary
          </Button>
        )}
      </div>
    </div>
  );
};
