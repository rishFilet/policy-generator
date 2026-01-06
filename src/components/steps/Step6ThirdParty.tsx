import { useState } from 'react';
import { FormData } from '../../types';
import { THIRD_PARTY_SERVICES, SERVICE_CATEGORIES } from '../../data/services';

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export default function Step6ThirdParty({ formData, setFormData }: StepProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleToggle = (serviceId: string) => {
    const services = formData.thirdPartyServices.includes(serviceId)
      ? formData.thirdPartyServices.filter(s => s !== serviceId)
      : [...formData.thirdPartyServices, serviceId];
    
    setFormData({ ...formData, thirdPartyServices: services });
  };

  const filteredServices = THIRD_PARTY_SERVICES.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const servicesByCategory = SERVICE_CATEGORIES.map(category => ({
    ...category,
    services: filteredServices.filter(s => s.category === category.id),
  })).filter(cat => cat.services.length > 0);

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">Third-Party Services</h3>
      <p className="text-gray-600 mb-6">
        Select any third-party services you use. <span className="font-semibold text-blue-600">All services are free to include.</span>
      </p>

      {/* Search and Filter */}
      <div className="mb-4 space-y-3">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search services (e.g., Google Analytics, Stripe)..."
          className="input-field"
        />

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          {SERVICE_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Count */}
      {formData.thirdPartyServices.length > 0 && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
          <span className="font-medium text-blue-900">
            {formData.thirdPartyServices.length} service{formData.thirdPartyServices.length !== 1 ? 's' : ''} selected
          </span>
        </div>
      )}

      {/* Services List */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
        {servicesByCategory.map((category) => (
          <div key={category.id}>
            <h4 className="font-semibold text-gray-900 mb-2">{category.name}</h4>
            <div className="space-y-2">
              {category.services.map((service) => (
                <label
                  key={service.id}
                  className={`checkbox-label border ${
                    formData.thirdPartyServices.includes(service.id)
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.thirdPartyServices.includes(service.id)}
                    onChange={() => handleToggle(service.id)}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="font-medium">{service.name}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        {filteredServices.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No services found matching your search.
          </div>
        )}
      </div>

      <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-600">
        <strong>Note:</strong> If you don't see a service you use, you can still generate your policy. 
        You can manually add service-specific clauses later.
      </div>
    </div>
  );
}


