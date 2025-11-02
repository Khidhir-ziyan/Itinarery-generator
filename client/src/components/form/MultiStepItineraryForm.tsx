import { useState } from 'react';
import { Check, ChevronRight, ChevronLeft, Download, Sparkles } from 'lucide-react';

import { CoverStep } from './CoverStep';
import { PricingStep } from './PricingStep';
import { ActivitiesStep } from './ActivitiesStep';

import type { ItineraryFormData } from '@/types/itinerary';

interface MultiStepItineraryFormProps {
  formData: Partial<ItineraryFormData>;
  setFormData: React.Dispatch<React.SetStateAction<Partial<ItineraryFormData>>>;
  onSubmit: (formData: Partial<ItineraryFormData>) => Promise<void>;
}

export const MultiStepItineraryForm = ({ formData, setFormData, onSubmit }: MultiStepItineraryFormProps) => {
  const [step, setStep] = useState(1);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const steps = [
    { number: 1, title: 'Cover & Details', description: 'Basic information' },
    { number: 2, title: 'Pricing', description: 'Set your prices' },
    { number: 3, title: 'Activities & Terms', description: 'Add details' }
  ];

  const nextStep = () => setStep(Math.min(step + 1, 3));
  const prevStep = () => setStep(Math.max(step - 1, 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setSubmitSuccess(true);
    } catch (error) {
      console.error("Error submitting itinerary:", error);
      // Optionally, show an error message to the user
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <CoverStep formData={formData} setFormData={setFormData} />;
      case 2:
        return <PricingStep formData={formData} setFormData={setFormData} />;
      case 3:
        return <ActivitiesStep formData={formData} setFormData={setFormData} />;
      default:
        return <CoverStep formData={formData} setFormData={setFormData} />;
    }
  };

  if (submitSuccess) {
    return (
      <div className="rounded-md shadow-sm overflow-hidden max-w-2xl mx-auto">
        {/* MODIFIKASI: Menambahkan padding di atas h-3 bg-primary */}
        <div className="p">
          <div className="h-3 bg-primary"></div>
        </div>

        <div className="p-12 text-center space-y-6">
          <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-full p-6 w-24 h-24 mx-auto flex items-center justify-center">
            <Check className="h-12 w-12 text-green-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Success!</h2>
            <p className="text-gray-600">
              Your itinerary has been created and saved successfully.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="bg-primary hover:bg-accent text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
              <Download className="h-5 w-5" />
              Download PDF
            </button>
            <button
              onClick={() => window.location.reload()}
              className="border-2 border-gray-300 hover:border-primary/50 hover:bg-blue-50 text-gray-700 hover:text-gray-800 font-semibold px-8 py-3 rounded-xl transition-all"
            >
              Create Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border-2 border-gray-100 overflow-hidden">
      {/* MODIFIKASI: Menambahkan padding di atas h-3 bg-primary */}
      <div>
        <div className="h-3 bg-primary"></div>
      </div>

      {/* Header */}
      <div className="px-8 pt-8 pb-6 border-b border-gray-100">
        <div className="text-center mb-2">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600">Create New Itinerary</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-600 mb-2">Build Your Perfect Trip</h2>
          <p className="text-gray-600">
            Fill in the details step by step to create an amazing itinerary
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="px-8 py-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="flex justify-between items-center max-w-3xl mx-auto">
          {steps.map((s, index) => (
            <div key={s.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div className={`relative flex items-center justify-center w-12 h-12 rounded-full border-3 font-bold transition-all duration-300 ${
                  step > s.number
                    ? 'bg-gradient-to-br from-green-500 to-blue-500 border-green-500 text-white shadow-lg'
                    : step === s.number
                    ? 'bg-accent border-primary text-gray-600 shadow-lg scale-110'
                    : 'bg-white border-gray-300 text-gray-600'
                }`}>
                  {step > s.number ? (
                    <Check className="h-6 w-6" />
                  ) : (
                    <span className="text-lg">{s.number}</span>
                  )}
                </div>
                <div className="mt-3 text-center">
                  <p className={`text-sm font-bold ${
                    step >= s.number ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                    {s.title}
                  </p>
                  <p className={`text-xs ${
                    step >= s.number ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {s.description}
                  </p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-4 rounded-full transition-all duration-300 ${
                  step > s.number ? 'bg-gradient-to-r from-green-500 to-blue-500' : 'bg-gray-200'
                }`} style={{ maxWidth: '120px', marginTop: '-40px' }}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="p-8">
        <div className="max-w-3xl mx-auto">
          {renderStep()}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="px-8 py-6 bg-gray-50 border-t border-gray-100">
        <div className="flex justify-between max-w-3xl mx-auto">
          {step > 1 ? (
            <button
              onClick={prevStep}
              className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold rounded-xl transition-all hover:shadow-md"
            >
              <ChevronLeft className="h-5 w-5" />
              Previous
            </button>
          ) : (
            <div></div>
          )}
          {step < 3 ? (
            <button
              onClick={nextStep}
              className="flex items-center gap-2 px-6 py-3 bg-primary  hover:bg-accent text-gray-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Next Step
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-primary hover:bg-accent text-gary-600'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Check className="h-5 w-5" />
                  Submit Itinerary
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
