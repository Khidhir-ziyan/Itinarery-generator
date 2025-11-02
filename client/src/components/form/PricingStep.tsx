import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';
import type { ItineraryFormData } from '@/types/itinerary';

interface PricingStepProps {
  formData: Partial<ItineraryFormData>;
  setFormData: React.Dispatch<React.SetStateAction<Partial<ItineraryFormData>>>;
}

export const PricingStep = ({ formData, setFormData }: PricingStepProps) => {
  const handlePricingChange = (field: keyof ItineraryFormData['pricing_details'], value: string) => {
    setFormData(prev => ({
      ...prev,
      pricing_details: {
        ...prev.pricing_details!,
        [field]: parseFloat(value) || 0
      }
    }));
  };

  const handleInclusionChange = (index: number, value: string) => {
    const newInclusions = [...(formData.inclusions || [])];
    newInclusions[index] = value;
    setFormData(prev => ({ ...prev, inclusions: newInclusions }));
  };

  const addInclusion = () => {
    setFormData(prev => ({ ...prev, inclusions: [...(prev.inclusions || []), ''] }));
  };

  const removeInclusion = (index: number) => {
    const newInclusions = [...(formData.inclusions || [])];
    newInclusions.splice(index, 1);
    setFormData(prev => ({ ...prev, inclusions: newInclusions }));
  };

  const handleExclusionChange = (index: number, field: 'item' | 'price', value: string) => {
    const newExclusions = [...(formData.exclusions || [])];
    if (field === 'price') {
      newExclusions[index][field] = parseFloat(value) || 0;
    } else {
      newExclusions[index][field] = value;
    }
    setFormData(prev => ({ ...prev, exclusions: newExclusions }));
  };

  const addExclusion = () => {
    setFormData(prev => ({ ...prev, exclusions: [...(prev.exclusions || []), { item: '', price: 0 }] }));
  };

  const removeExclusion = (index: number) => {
    const newExclusions = [...(formData.exclusions || [])];
    newExclusions.splice(index, 1);
    setFormData(prev => ({ ...prev, exclusions: newExclusions }));
  };

  return (
    <div className="space-y-6">
      <Card className='bg-white'>
        <CardHeader>
          <CardTitle>Pricing Details</CardTitle>
          <CardDescription>Set the pricing for different room types</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="twin_share">Twin Share</Label>
              <Input
              className='bg-white'
                id="twin_share"
                type="number"
                value={formData.pricing_details?.twin_share || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handlePricingChange('twin_share', e.target.value)}
                placeholder="0.00"
              />
            </div>

            <div>
              <Label htmlFor="cnb">Child No Bed (CNB)</Label>
              <Input
              className='bg-white'
                id="cnb"
                type="number"
                value={formData.pricing_details?.cnb || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handlePricingChange('cnb', e.target.value)}
                placeholder="0.00"
              />
            </div>

            <div>
              <Label htmlFor="tax">Tax</Label>
              <Input
              className='bg-white'
                id="tax"
                type="number"
                value={formData.pricing_details?.tax || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handlePricingChange('tax', e.target.value)}
                placeholder="0.00"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='bg-white'>
        <CardHeader>
          <CardTitle>What's Included</CardTitle>
          <CardDescription>List the inclusions for this tour</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {(formData.inclusions || []).map((inclusion, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  value={inclusion}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInclusionChange(index, e.target.value)}
                  placeholder={`Inclusion ${index + 1}`}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeInclusion(index)}
                  disabled={(formData.inclusions || []).length <= 1}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button
            className='bg-white'
              type="button"
              variant="outline"
              onClick={addInclusion}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Inclusion
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className='bg-white'>
        <CardHeader>
          <CardTitle>What's Not Included</CardTitle>
          <CardDescription>List the exclusions for this tour (with optional prices)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {(formData.exclusions || []).map((exclusion, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-2 items-end">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div>
                    <Label>Item</Label>
                    <Input
                      value={exclusion.item}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleExclusionChange(index, 'item', e.target.value)}
                      placeholder="Excluded item"
                    />
                  </div>
                  <div>
                    <Label>Price (IDR)</Label>
                    <Input
                      type="number"
                      value={exclusion.price || ''}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleExclusionChange(index, 'price', e.target.value)}
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeExclusion(index)}
                  disabled={(formData.exclusions || []).length <= 1}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button
            className='bg-white'
              type="button"
              variant="outline"
              onClick={addExclusion}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Exclusion
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
