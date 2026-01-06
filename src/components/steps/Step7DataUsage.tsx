import { FormData } from '../../types';

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export default function Step7DataUsage({ formData, setFormData }: StepProps) {
  const handleToggle = (purpose: string) => {
    const purposes = formData.dataUsagePurposes.includes(purpose)
      ? formData.dataUsagePurposes.filter(p => p !== purpose)
      : [...formData.dataUsagePurposes, purpose];
    
    setFormData({ ...formData, dataUsagePurposes: purposes });
  };

  const purposes = [
    { id: 'service-provision', label: 'Providing the Service', description: 'Operating and maintaining your service/app', icon: '⚙️' },
    { id: 'analytics', label: 'Analytics', description: 'Understanding how users interact with your service', icon: '📊' },
    { id: 'marketing', label: 'Marketing', description: 'Promotional emails and advertising', icon: '📢' },
    { id: 'communication', label: 'Communication', description: 'Responding to inquiries and sending updates', icon: '💬' },
    { id: 'personalization', label: 'Personalization', description: 'Customizing user experience', icon: '✨' },
    { id: 'security', label: 'Security', description: 'Protecting against fraud and abuse', icon: '🔒' },
    { id: 'legal-compliance', label: 'Legal Compliance', description: 'Meeting legal obligations', icon: '⚖️' },
    { id: 'payment-processing', label: 'Payment Processing', description: 'Processing transactions and billing', icon: '💳' },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">How do you use collected data?</h3>
      <p className="text-gray-600 mb-6">
        Select all purposes for which you use the personal information you collect.
      </p>

      <div className="space-y-3">
        {purposes.map((purpose) => (
          <label
            key={purpose.id}
            className={`checkbox-label border-2 ${
              formData.dataUsagePurposes.includes(purpose.id)
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200'
            }`}
          >
            <input
              type="checkbox"
              checked={formData.dataUsagePurposes.includes(purpose.id)}
              onChange={() => handleToggle(purpose.id)}
              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex-1">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{purpose.icon}</span>
                <div>
                  <div className="font-medium">{purpose.label}</div>
                  <div className="text-sm text-gray-600">{purpose.description}</div>
                </div>
              </div>
            </div>
          </label>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">User Rights (Automatically Included)</h4>
        <div className="space-y-1 text-sm text-blue-800">
          <div className="flex items-center">
            <span className="mr-2">✓</span>
            <span>Right to access their data</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">✓</span>
            <span>Right to delete their data</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">✓</span>
            <span>Right to correct inaccurate data</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">✓</span>
            <span>Right to opt-out of marketing</span>
          </div>
        </div>
      </div>
    </div>
  );
}


