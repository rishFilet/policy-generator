import { FormData, Platform } from '../../types';

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export default function Step2Platform({ formData, setFormData }: StepProps) {
  const handleToggle = (platform: Platform) => {
    const platforms = formData.platforms.includes(platform)
      ? formData.platforms.filter(p => p !== platform)
      : [...formData.platforms, platform];
    
    setFormData({ ...formData, platforms });
  };

  const options = [
    { value: 'website' as Platform, label: 'Website', icon: '🌐', description: 'Standard web application or website' },
    { value: 'ios-app' as Platform, label: 'iOS App', icon: '📱', description: 'Apple App Store application' },
    { value: 'android-app' as Platform, label: 'Android App', icon: '🤖', description: 'Google Play Store application' },
    { value: 'desktop-app' as Platform, label: 'Desktop App', icon: '💻', description: 'Windows, Mac, or Linux application' },
    { value: 'browser-extension' as Platform, label: 'Browser Extension', icon: '🧩', description: 'Chrome, Firefox, or other browser extension' },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">Where will your policy be used?</h3>
      <p className="text-gray-600 mb-6">
        Select all platforms that apply. You can choose multiple.
      </p>

      <div className="space-y-3">
        {options.map((option) => (
          <label
            key={option.value}
            className={`checkbox-label border-2 ${
              formData.platforms.includes(option.value)
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200'
            }`}
          >
            <input
              type="checkbox"
              checked={formData.platforms.includes(option.value)}
              onChange={() => handleToggle(option.value)}
              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex-1">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{option.icon}</span>
                <div>
                  <div className="font-medium">{option.label}</div>
                  <div className="text-sm text-gray-600">{option.description}</div>
                </div>
              </div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}


