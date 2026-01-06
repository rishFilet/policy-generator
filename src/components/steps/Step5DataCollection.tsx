import { FormData, DataType } from '../../types';

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export default function Step5DataCollection({ formData, setFormData }: StepProps) {
  const handleToggle = (dataType: DataType) => {
    const dataCollected = formData.dataCollected.includes(dataType)
      ? formData.dataCollected.filter(d => d !== dataType)
      : [...formData.dataCollected, dataType];
    
    setFormData({ ...formData, dataCollected });
  };

  const dataTypes = [
    { value: 'name' as DataType, label: 'Name', description: 'First name, last name, username', icon: '👤' },
    { value: 'email' as DataType, label: 'Email Address', description: 'Email for communication and accounts', icon: '📧' },
    { value: 'phone' as DataType, label: 'Phone Number', description: 'Mobile or landline phone numbers', icon: '📱' },
    { value: 'address' as DataType, label: 'Physical Address', description: 'Street address, city, state, zip code', icon: '📍' },
    { value: 'payment' as DataType, label: 'Payment Information', description: 'Credit card, billing details', icon: '💳' },
    { value: 'location' as DataType, label: 'Location Data', description: 'GPS coordinates, IP-based location', icon: '🌍' },
    { value: 'device-info' as DataType, label: 'Device Information', description: 'Device type, OS, browser, screen size', icon: '📲' },
    { value: 'usage-data' as DataType, label: 'Usage Data', description: 'Pages viewed, features used, interactions', icon: '📊' },
    { value: 'cookies' as DataType, label: 'Cookies & Tracking', description: 'Browser cookies and similar technologies', icon: '🍪' },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">What data do you collect?</h3>
      <p className="text-gray-600 mb-6">
        Select all types of personal information you collect from users.
      </p>

      <div className="space-y-3">
        {dataTypes.map((dataType) => (
          <label
            key={dataType.value}
            className={`checkbox-label border-2 ${
              formData.dataCollected.includes(dataType.value)
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200'
            }`}
          >
            <input
              type="checkbox"
              checked={formData.dataCollected.includes(dataType.value)}
              onChange={() => handleToggle(dataType.value)}
              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex-1">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{dataType.icon}</span>
                <div>
                  <div className="font-medium">{dataType.label}</div>
                  <div className="text-sm text-gray-600">{dataType.description}</div>
                </div>
              </div>
            </div>
          </label>
        ))}
      </div>

      {formData.dataCollected.length === 0 && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
          Select at least one type of data you collect. If you don't collect any personal information, 
          you may not need a privacy policy (though it's still recommended).
        </div>
      )}
    </div>
  );
}


