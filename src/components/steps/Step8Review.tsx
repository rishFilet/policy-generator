import { FormData } from '../../types';
import { THIRD_PARTY_SERVICES } from '../../data/services';

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export default function Step8Review({ formData }: StepProps) {
  const getDocumentTypeLabel = () => {
    switch (formData.documentType) {
      case 'privacy-policy': return 'Privacy Policy Only';
      case 'terms-conditions': return 'Terms & Conditions Only';
      case 'both': return 'Privacy Policy & Terms & Conditions';
    }
  };

  const getPlatformLabels = () => {
    const labels: { [key: string]: string } = {
      'website': 'Website',
      'ios-app': 'iOS App',
      'android-app': 'Android App',
      'desktop-app': 'Desktop App',
      'browser-extension': 'Browser Extension',
    };
    return formData.platforms.map(p => labels[p]).join(', ');
  };

  const getDataTypeLabels = () => {
    const labels: { [key: string]: string } = {
      'name': 'Name',
      'email': 'Email',
      'phone': 'Phone',
      'address': 'Address',
      'payment': 'Payment Info',
      'location': 'Location Data',
      'device-info': 'Device Info',
      'usage-data': 'Usage Data',
      'cookies': 'Cookies',
    };
    return formData.dataCollected.map(d => labels[d]).join(', ');
  };

  const getSelectedServices = () => {
    return formData.thirdPartyServices
      .map(id => THIRD_PARTY_SERVICES.find(s => s.id === id))
      .filter(s => s)
      .map(s => s!.name);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">Review Your Selections</h3>
      <p className="text-gray-600 mb-6">
        Review your information before generating your documents. You can go back to edit any section.
      </p>

      <div className="space-y-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Document Type</h4>
          <p className="text-gray-700">{getDocumentTypeLabel()}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Platforms</h4>
          <p className="text-gray-700">{getPlatformLabels() || 'None selected'}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Business Information</h4>
          <div className="space-y-1 text-gray-700">
            <p><strong>Company:</strong> {formData.companyName || 'Not provided'}</p>
            <p><strong>Website:</strong> {formData.websiteUrl || 'Not provided'}</p>
            <p><strong>Contact Email:</strong> {formData.contactEmail || 'Not provided'}</p>
          </div>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Geographic Coverage</h4>
          <p className="text-gray-700 mb-2">
            {formData.countries.length} {formData.countries.length === 1 ? 'country' : 'countries'} selected
          </p>
          {formData.complianceFrameworks.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.complianceFrameworks.map(framework => (
                <span key={framework} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                  {framework.toUpperCase()}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Data Collection</h4>
          <p className="text-gray-700">{getDataTypeLabels() || 'None selected'}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Third-Party Services</h4>
          <p className="text-gray-700">
            {formData.thirdPartyServices.length} {formData.thirdPartyServices.length === 1 ? 'service' : 'services'} selected
          </p>
          {formData.thirdPartyServices.length > 0 && (
            <div className="mt-2 max-h-32 overflow-y-auto">
              <div className="flex flex-wrap gap-1">
                {getSelectedServices().map((name, index) => (
                  <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Data Usage Purposes</h4>
          <p className="text-gray-700">
            {formData.dataUsagePurposes.length} {formData.dataUsagePurposes.length === 1 ? 'purpose' : 'purposes'} selected
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>✓ Ready to generate!</strong> Click "Generate Documents" below to create your legal documents with 
          {formData.complianceFrameworks.includes('gdpr') && ' GDPR'}
          {formData.complianceFrameworks.includes('ccpa') && ' & CCPA'}
          {formData.complianceFrameworks.includes('caloppa') && ' & CalOPPA'}
          {' '}compliance included - completely free.
        </p>
      </div>
    </div>
  );
}

