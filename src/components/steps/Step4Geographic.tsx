import { FormData, ComplianceFramework } from '../../types';
import { REGIONS, COUNTRIES } from '../../data/countries';

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export default function Step4Geographic({ formData, setFormData }: StepProps) {
  const handleRegionToggle = (regionId: string) => {
    const region = REGIONS.find(r => r.id === regionId);
    if (!region) return;

    const allRegionCountriesSelected = region.countries.every(c => formData.countries.includes(c));
    
    let newCountries: string[];
    if (allRegionCountriesSelected) {
      // Deselect all countries in this region
      newCountries = formData.countries.filter(c => !region.countries.includes(c));
    } else {
      // Select all countries in this region
      const uniqueCountries = new Set([...formData.countries, ...region.countries]);
      newCountries = Array.from(uniqueCountries);
    }

    // Auto-detect compliance frameworks based on selected countries
    const frameworks = detectComplianceFrameworks(newCountries);
    
    setFormData({ ...formData, countries: newCountries, complianceFrameworks: frameworks });
  };

  const detectComplianceFrameworks = (countries: string[]): ComplianceFramework[] => {
    const frameworks: ComplianceFramework[] = [];
    
    // GDPR - EU countries
    const euCountries = ['GB', 'DE', 'FR', 'IT', 'ES', 'NL', 'SE', 'NO', 'DK', 'FI', 'PL', 'IE', 'AT', 'BE', 'CH'];
    if (countries.some(c => euCountries.includes(c))) {
      frameworks.push('gdpr');
    }
    
    // CCPA/CalOPPA - US (specifically California, but we'll include for all US)
    if (countries.includes('US')) {
      frameworks.push('ccpa');
      frameworks.push('caloppa');
    }
    
    return frameworks;
  };

  const isRegionSelected = (regionId: string) => {
    const region = REGIONS.find(r => r.id === regionId);
    if (!region) return false;
    return region.countries.every(c => formData.countries.includes(c));
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">Geographic Coverage</h3>
      <p className="text-gray-600 mb-6">
        Select regions where you have users. We'll automatically include relevant compliance requirements.
      </p>

      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Select by Region (Quick Select)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {REGIONS.map((region) => (
              <button
                key={region.id}
                onClick={() => handleRegionToggle(region.id)}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  isRegionSelected(region.id)
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{region.name}</span>
                  {isRegionSelected(region.id) && (
                    <span className="text-blue-600">✓</span>
                  )}
                </div>
                <span className="text-xs text-gray-500">
                  {region.countries.length} countries
                </span>
              </button>
            ))}
          </div>
        </div>

        {formData.countries.length > 0 && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">
              Auto-detected Compliance Requirements:
            </h4>
            <div className="flex flex-wrap gap-2">
              {formData.complianceFrameworks.map((framework) => (
                <span
                  key={framework}
                  className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                >
                  {framework.toUpperCase()}
                </span>
              ))}
              {formData.complianceFrameworks.length === 0 && (
                <span className="text-green-700 text-sm">
                  Standard privacy policy (no specific regional requirements detected)
                </span>
              )}
            </div>
          </div>
        )}

        {formData.countries.length > 0 && (
          <div className="mt-4">
            <h4 className="font-medium text-gray-700 text-sm mb-2">
              Selected Countries ({formData.countries.length}):
            </h4>
            <div className="flex flex-wrap gap-2">
              {formData.countries.map((code) => {
                const country = COUNTRIES.find(c => c.code === code);
                return country ? (
                  <span key={code} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                    {country.name}
                  </span>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


