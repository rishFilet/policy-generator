import { FormData } from '../../types';

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export default function Step3BusinessInfo({ formData, setFormData }: StepProps) {
  const handleChange = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const showAppStoreFields = formData.platforms.includes('ios-app') || formData.platforms.includes('android-app');

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">Business Information</h3>
      <p className="text-gray-600 mb-6">
        Provide your business details. This information will appear in your policies.
      </p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company/App Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            placeholder="e.g., Acme Inc."
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Website URL <span className="text-red-500">*</span>
          </label>
          <input
            type="url"
            value={formData.websiteUrl}
            onChange={(e) => handleChange('websiteUrl', e.target.value)}
            placeholder="e.g., https://www.example.com"
            className="input-field"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Include https:// or http://</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Contact Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={formData.contactEmail}
            onChange={(e) => handleChange('contactEmail', e.target.value)}
            placeholder="e.g., privacy@example.com"
            className="input-field"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Email address for privacy inquiries and user rights requests
          </p>
        </div>

        {showAppStoreFields && (
          <>
            {formData.platforms.includes('ios-app') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  App Store URL (Optional)
                </label>
                <input
                  type="url"
                  value={formData.appStoreUrl || ''}
                  onChange={(e) => handleChange('appStoreUrl', e.target.value)}
                  placeholder="e.g., https://apps.apple.com/app/..."
                  className="input-field"
                />
              </div>
            )}

            {formData.platforms.includes('android-app') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Google Play Store URL (Optional)
                </label>
                <input
                  type="url"
                  value={formData.playStoreUrl || ''}
                  onChange={(e) => handleChange('playStoreUrl', e.target.value)}
                  placeholder="e.g., https://play.google.com/store/apps/..."
                  className="input-field"
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}


