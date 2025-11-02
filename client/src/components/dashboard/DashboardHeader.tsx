import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

interface DashboardHeaderProps {
  onCreateClick: () => void;
}

export const DashboardHeader = ({ onCreateClick }: DashboardHeaderProps) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-primary">
          Travel Itinerary Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Create, manage, and download your travel itineraries with ease
        </p>
      </div>
      <Button
        onClick={onCreateClick}
        className="whitespace-nowrap bg-primary hover:bg-accent shadow-md hover:shadow-lg transition-all text-gray-600"
        size="lg"
      >
        <PlusCircle className="mr-2 h-5 w-5 text-gray-600" />
        Create New Itinerary
      </Button>
    </div>
  );
};
