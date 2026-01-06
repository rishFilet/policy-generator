import { useState } from 'react';
import Header from './components/Header';
import Wizard from './components/Wizard';
import DocumentPreview from './components/DocumentPreview';
import { FormData, INITIAL_FORM_DATA } from './types';
import { generateDocuments } from './utils/documentGenerator';

type View = 'wizard' | 'preview';

export default function App() {
  const [view, setView] = useState<View>('wizard');
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [currentStep, setCurrentStep] = useState(0);
  const [generatedDocuments, setGeneratedDocuments] = useState<{
    privacyPolicy: string | null;
    termsAndConditions: string | null;
  }>({ privacyPolicy: null, termsAndConditions: null });

  const handleComplete = () => {
    // Generate the documents based on form data
    const documents = generateDocuments(formData);
    setGeneratedDocuments(documents);
    setView('preview');
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setCurrentStep(0);
    setGeneratedDocuments({ privacyPolicy: null, termsAndConditions: null });
    setView('wizard');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {view === 'wizard' ? (
            <div className="card">
              <Wizard
                formData={formData}
                setFormData={setFormData}
                currentStep={currentStep}
                setCurrentStep={setCurrentStep}
                onComplete={handleComplete}
              />
            </div>
          ) : (
            <DocumentPreview
              formData={formData}
              documents={generatedDocuments}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-gray-600 text-sm">
            <p className="mb-2">
              <strong>100% Free Forever</strong> - No Hidden Fees, No Credit Card Required
            </p>
            <p>
              Made with care for businesses of all sizes. Always consult with a legal professional for your specific needs.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}



