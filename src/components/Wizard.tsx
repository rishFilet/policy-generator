import { FormData } from '../types';
import Step1DocumentType from './steps/Step1DocumentType';
import Step2Platform from './steps/Step2Platform';
import Step3BusinessInfo from './steps/Step3BusinessInfo';
import Step4Geographic from './steps/Step4Geographic';
import Step5DataCollection from './steps/Step5DataCollection';
import Step6ThirdParty from './steps/Step6ThirdParty';
import Step7DataUsage from './steps/Step7DataUsage';
import Step8Review from './steps/Step8Review';

interface WizardProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  onComplete: () => void;
}

const STEPS = [
  { title: 'Document Type', component: Step1DocumentType },
  { title: 'Platform', component: Step2Platform },
  { title: 'Business Info', component: Step3BusinessInfo },
  { title: 'Geographic', component: Step4Geographic },
  { title: 'Data Collection', component: Step5DataCollection },
  { title: 'Third-Party Services', component: Step6ThirdParty },
  { title: 'Data Usage', component: Step7DataUsage },
  { title: 'Review', component: Step8Review },
];

export default function Wizard({ formData, setFormData, currentStep, setCurrentStep, onComplete }: WizardProps) {
  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentStepComponent = STEPS[currentStep].component;

  return (
    <div>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {STEPS.map((step, index) => (
            <div key={index} className="flex-1">
              <div className="text-xs text-center mb-1 hidden md:block">
                {step.title}
              </div>
            </div>
          ))}
        </div>
        <div className="flex space-x-2">
          {STEPS.map((_, index) => (
            <div
              key={index}
              className={`flex-1 h-2 rounded-full transition-colors ${
                index <= currentStep ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        <div className="text-center mt-3 text-sm text-gray-600">
          Step {currentStep + 1} of {STEPS.length}: {STEPS[currentStep].title}
        </div>
      </div>

      {/* Current Step */}
      <div className="min-h-[400px]">
        <CurrentStepComponent
          formData={formData}
          setFormData={setFormData}
        />
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className="btn-secondary"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="btn-primary"
        >
          {currentStep === STEPS.length - 1 ? 'Generate Documents' : 'Next'}
        </button>
      </div>
    </div>
  );
}


