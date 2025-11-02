import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';
import type { ItineraryFormData } from '@/types/itinerary';

interface CoverStepProps {
  formData: Partial<ItineraryFormData>;
  setFormData: React.Dispatch<React.SetStateAction<Partial<ItineraryFormData>>>;
}

export const CoverStep = ({ formData, setFormData }: CoverStepProps) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleHighlightChange = (index: number, value: string) => {
    const newHighlights = [...(formData.cover_highlights || [])];
    newHighlights[index] = value;
    setFormData(prev => ({ ...prev, cover_highlights: newHighlights }));
  };

  const addHighlight = () => {
    setFormData(prev => ({ ...prev, cover_highlights: [...(prev.cover_highlights || []), ''] }));
  };

  const removeHighlight = (index: number) => {
    const newHighlights = [...(formData.cover_highlights || [])];
    newHighlights.splice(index, 1);
    setFormData(prev => ({ ...prev, cover_highlights: newHighlights }));
  };

  const handleBrandInfoChange = (field: keyof ItineraryFormData['brand_info'], value: string) => {
    setFormData(prev => ({
      ...prev,
      brand_info: {
        ...prev.brand_info!,
        [field]: value
      }
    }));
  };

  return (
    <div className="space-y-6 ">
      <Card className='bg-white'>
        <CardHeader >
          <CardTitle>Product Details</CardTitle>
          <CardDescription>Enter the basic information for your tour package</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className='bg-white'>
            <Label
            htmlFor="product_name">Product Name</Label>
            <Input
            className='bg-white'
              id="product_name"
              name="product_name"
              value={formData.product_name || ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e)}
              placeholder="e.g., TURKEY WINTER WONDERLAND"
            />
          </div>

          <div>
            <Label htmlFor="city_trip">Cities to Visit</Label>
            <Input
            className='bg-white'
              id="city_trip"
              name="city_trip"
              value={formData.city_trip || ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e)}
              placeholder="e.g., ISTANBUL - BURSA - CAPPADOCIA"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="price_rp">Price (Rp)</Label>
              <Input
              className='bg-white'
                id="price_rp"
                name="price_rp"
                type="number"
                value={formData.price_rp || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e)}
                placeholder="0.00"
              />
            </div>

            <div>
              <Label htmlFor="period_text">Duration</Label>
              <Input
              className='bg-white'
                id="period_text"
                name="period_text"
                value={formData.period_text || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e)}
                placeholder="e.g., 10D7N"
              />
            </div>

            <div>
              <Label htmlFor="start_date">Start Date</Label>
              <Input
              className='bg-white'
                id="start_date"
                name="start_date"
                type="date"
                value={formData.start_date || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='bg-white'>
        <CardHeader>
          <CardTitle>Highlights</CardTitle>
          <CardDescription>List the highlights of your tour</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {(formData.cover_highlights || []).map((highlight, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                className='bg-white'
                  value={highlight}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleHighlightChange(index, e.target.value)}
                  placeholder={`Highlight ${index + 1}`}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeHighlight(index)}
                  disabled={(formData.cover_highlights || []).length <= 1}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button
            className='bg-white'
              type="button"
              variant="outline"
              onClick={addHighlight}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Highlight
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className='bg-white'>
        <CardHeader>
          <CardTitle>Brand Information</CardTitle>
          <CardDescription>Enter your company's branding details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="logo_url">Logo URL</Label>
            <Input
            className='bg-white'
              id="logo_url"
              value={formData.brand_info?.logo_url || ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleBrandInfoChange('logo_url', e.target.value)}
              placeholder="https://your-logo-url.com/logo.png"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="instagram">Instagram link</Label>
              <Input
              className='bg-white'
                id="instagram"
                value={formData.brand_info?.instagram || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleBrandInfoChange('instagram', e.target.value)}
                placeholder="@your_instagram"
              />
            </div>

            <div>
              <Label htmlFor="tiktok">TikTok link</Label>
              <Input
              className='bg-white'
                id="tiktok"
                value={formData.brand_info?.tiktok || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleBrandInfoChange('tiktok', e.target.value)}
                placeholder="@your_tiktok"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="address">Office Address</Label>
            <Textarea
            className='bg-white'
              id="address"
              value={formData.brand_info?.address || ''}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleBrandInfoChange('address', e.target.value)}
              placeholder="Your company address"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
