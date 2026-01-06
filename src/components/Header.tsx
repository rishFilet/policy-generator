export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Free Policy Generator
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Privacy Policies & Terms & Conditions - 100% Free Forever
            </p>
          </div>
          
          <div className="hidden md:flex items-center space-x-2 text-sm">
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full font-medium">
              ✓ GDPR Compliant
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full font-medium">
              ✓ CCPA Compliant
            </span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
              ✓ No Paywall
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}


