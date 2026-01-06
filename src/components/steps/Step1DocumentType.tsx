import { FormData, DocumentType } from '../../types';

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export default function Step1DocumentType({ formData, setFormData }: StepProps) {
  const handleSelect = (type: DocumentType) => {
    setFormData({ ...formData, documentType: type });
  };

  const options = [
    {
      value: 'privacy-policy' as DocumentType,
      title: 'Privacy Policy Only',
      description: 'Discloses how you collect, use, and protect personal information',
      icon: '🔒',
    },
    {
      value: 'terms-conditions' as DocumentType,
      title: 'Terms & Conditions Only',
      description: 'Legal agreement governing use of your website/app and user conduct',
      icon: '📋',
    },
    {
      value: 'both' as DocumentType,
      title: 'Both Documents',
      description: 'Generate both Privacy Policy and Terms & Conditions (Recommended)',
      icon: '📄',
      recommended: true,
    },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">What documents do you need?</h3>
      <p className="text-gray-600 mb-6">
        Select the legal documents you want to generate for your business.
      </p>

      <div className="space-y-4">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              formData.documentType === option.value
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start">
              <span className="text-3xl mr-4">{option.icon}</span>
              <div className="flex-1">
                <div className="flex items-center">
                  <h4 className="font-semibold text-lg">{option.title}</h4>
                  {option.recommended && (
                    <span className="ml-2 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full font-medium">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">{option.description}</p>
              </div>
              {formData.documentType === option.value && (
                <div className="ml-4">
                  <span className="text-blue-600 text-2xl">✓</span>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}


