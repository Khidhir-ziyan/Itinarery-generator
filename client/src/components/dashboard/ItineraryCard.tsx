import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Calendar,
  MapPin,
  Download,
  Edit,
  Eye,
  Trash2,
  Clock,
  DollarSign
} from "lucide-react";
import type { ItineraryFormData } from "@/types/itinerary";

interface ItineraryCardProps {
  itinerary: ItineraryFormData;
  onDownloadPDF: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ItineraryCard = ({ itinerary, onDownloadPDF, onDelete }: ItineraryCardProps) => {
  return (
    <Card className="overflow-hidden border-2 border-gray-100 hover:border-primary hover:shadow-sm transition-all duration-300 group">
      <div className="h-2 bg-card"></div>
      <CardHeader className="pb-4">
        <div className="space-y-3">
          <div>
            <CardTitle className="text-xl font-bold text-primary group-hover:text-primary transition-colors">
              {itinerary.product_name}
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-gray-600">{itinerary.city_trip}</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              <span className="text-2xl font-bold text-gray-600">
                {itinerary.price_rp?.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500 bg-accent px-3 py-1 rounded-full">
              <Clock className="h-3 w-3" />
              {itinerary.period_text}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-gray-600 bg-accent px-3 py-2 rounded-lg">
          <Calendar className="h-4 w-4 text-primary-foreground" />
          <span className="font-medium">
            {new Date(itinerary.start_date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </span>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 hover:bg-primary/50 hover:text-primary-foreground hover:border-primary transition-colors"
            onClick={() => onDownloadPDF(itinerary.id!)}
          >
            <Download className="h-4 w-4 mr-1" />
            PDF
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 hover:bg-primary/50 hover:text-primary-foreground hover:border-primary transition-colors"
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
        </div>

        <div className="flex gap-2 pt-2 border-t border-gray-100">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 hover:bg-primary/50 hover:text-primary-foreground hover:border-primary transition-colors"
          >
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-colors"
            onClick={() => onDelete(itinerary.id!)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
