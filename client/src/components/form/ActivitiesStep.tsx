import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';
import type { ItineraryFormData, DayActivity } from '@/types/itinerary';
import { PhotoUpload } from './PhotoUpload';

interface ActivitiesStepProps {
  formData: Partial<ItineraryFormData>;
  setFormData: React.Dispatch<React.SetStateAction<Partial<ItineraryFormData>>>;
}

export const ActivitiesStep = ({ formData, setFormData }: ActivitiesStepProps) => {
  const handleActivityChange = (index: number, field: keyof DayActivity, value: string | File[]) => {
    const newActivities = [...(formData.daily_activities || [])] as DayActivity[];
    newActivities[index] = { ...newActivities[index], [field]: value };
    setFormData(prev => ({ ...prev, daily_activities: newActivities }));
  };

  const addActivity = () => {
    const newDayNumber = (formData.daily_activities?.length || 0) + 1;
    setFormData(prev => ({
      ...prev,
      daily_activities: [
        ...(prev.daily_activities || []) as DayActivity[],
        {
          day_number: newDayNumber,
          date: '',
          meals: '(B/L/D)',
          title_location: '',
          description: '',
          photos: []
        }
      ]
    }));
  };

  const removeActivity = (index: number) => {
    const newActivities = [...(formData.daily_activities || [])];
    newActivities.splice(index, 1);
    setFormData(prev => ({ ...prev, daily_activities: newActivities }));
  };

  const handleTermsChange = (index: number, field: 'title' | 'description', value: string) => {
    const newTerms = [...(formData.terms || [])];
    newTerms[index][field] = value;
    setFormData(prev => ({ ...prev, terms: newTerms }));
  };

  const addTerm = () => {
    setFormData(prev => ({ ...prev, terms: [...(prev.terms || []), { title: '', description: '' }] }));
  };

  const removeTerm = (index: number) => {
    const newTerms = [...(formData.terms || [])];
    newTerms.splice(index, 1);
    setFormData(prev => ({ ...prev, terms: newTerms }));
  };

  const handleMandatoryShopChange = (index: number, field: 'name' | 'penalty', value: string) => {
    const newShops = [...(formData.mandatory_shops || [])];
    newShops[index][field] = value;
    setFormData(prev => ({ ...prev, mandatory_shops: newShops }));
  };

  const addMandatoryShop = () => {
    setFormData(prev => ({ ...prev, mandatory_shops: [...(prev.mandatory_shops || []), { name: '', penalty: '' }] }));
  };

  const removeMandatoryShop = (index: number) => {
    const newShops = [...(formData.mandatory_shops || [])];
    newShops.splice(index, 1);
    setFormData(prev => ({ ...prev, mandatory_shops: newShops }));
  };

  return (
    <div className="space-y-6">
      <Card className='bg-white'>
        <CardHeader>
          <CardTitle>Daily Activities</CardTitle>
          <CardDescription>Plan each day of the tour itinerary</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {(formData.daily_activities || []).map((activity, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Day {activity.day_number}</CardTitle>
                    <Button
                      className='bg-white'
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeActivity(index)}
                      disabled={(formData.daily_activities || []).length <= 1}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardDescription>Details for day {activity.day_number}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Date</Label>
                      <Input
                        type="date"
                        value={activity.date}
                        onChange={(e) => handleActivityChange(index, 'date', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Meals (B/L/D)</Label>
                      <Input
                        value={activity.meals}
                        onChange={(e) => handleActivityChange(index, 'meals', e.target.value)}
                        placeholder="(B/L/D)"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Main Location/Tour</Label>
                    <Input
                    className='bg-white'
                      value={activity.title_location}
                      onChange={(e) => handleActivityChange(index, 'title_location', e.target.value)}
                      placeholder="Main attraction or location for the day"
                    />
                  </div>

                  <div>
                    <Label>Activity Description</Label>
                    <Textarea
                      value={activity.description}
                      onChange={(e) => handleActivityChange(index, 'description', e.target.value)}
                      placeholder="Describe the activities for this day"
                    />
                  </div>

                  <div>
                    <Label>Photos</Label>
                    <PhotoUpload
                      photos={activity.photos as File[]}
                      onPhotosChange={(files) => handleActivityChange(index, 'photos', files)}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button
            className='bg-white'
              type="button"
              variant="outline"
              onClick={addActivity}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Day
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className='bg-white'>
        <CardHeader>
          <CardTitle>Terms & Conditions</CardTitle>
          <CardDescription>Specify terms and conditions for the tour</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {(formData.terms || []).map((term, index) => (
            <Card key={index}>
              <CardContent className="pt-6 space-y-4">
                <div className="flex justify-between">
                  <h4 className="font-medium">Term {index + 1}</h4>
                  <Button
                  className='bg-white'
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeTerm(index)}
                    disabled={(formData.terms || []).length <= 1}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div>
                  <Label>Title</Label>
                  <Input
                  className='bg-white'
                    value={term.title}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleTermsChange(index, 'title', e.target.value)}
                  />
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={term.description}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleTermsChange(index, 'description', e.target.value)}
                    placeholder="Detailed term description"
                  />
                </div>
              </CardContent>
            </Card>
          ))}

          <Button
          className='bg-white'
            type="button"
            variant="outline"
            onClick={addTerm}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Term
          </Button>
        </CardContent>
      </Card>

      <Card className='bg-white'>
        <CardHeader>
          <CardTitle>Mandatory Shops</CardTitle>
          <CardDescription>List mandatory shopping stops and penalties</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {(formData.mandatory_shops || []).map((shop, index) => (
            <Card key={index}>
              <CardContent className="pt-6 space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex justify-between md:col-span-2">
                  <h4 className="font-medium">Mandatory Shop {index + 1}</h4>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeMandatoryShop(index)}
                    disabled={(formData.mandatory_shops || []).length <= 1}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div>
                  <Label>Shop Name</Label>
                  <Input
                    value={shop.name}
                    onChange={(e) => handleMandatoryShopChange(index, 'name', e.target.value)}
                    placeholder="Shop name"
                  />
                </div>

                <div>
                  <Label>Penalty</Label>
                  <Input
                  className='bg-white'
                    value={shop.penalty}
                    onChange={(e) => handleMandatoryShopChange(index, 'penalty', e.target.value)}
                    placeholder="Penalty details"
                  />
                </div>
              </CardContent>
            </Card>
          ))}

          <Button
          className='bg-white'
            type="button"
            variant="outline"
            onClick={addMandatoryShop}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Mandatory Shop
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
