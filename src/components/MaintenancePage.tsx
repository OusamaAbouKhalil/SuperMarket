import { Construction } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-yellow-500 rounded-full mb-8">
          <Construction className="w-12 h-12 text-white" />
        </div>

        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Under Maintenance
        </h1>

        <p className="text-xl text-gray-600 mb-8">
          We're currently performing scheduled maintenance to improve your shopping experience.
        </p>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            SuperMart VIP Access
          </h2>
          <p className="text-gray-700 leading-relaxed">
            This premium shopping platform is exclusively available to our VIP members.
            If you believe you should have access, please contact our customer support team.
          </p>
        </div>

        <p className="text-gray-500">
          Thank you for your patience and understanding.
        </p>
      </div>
    </div>
  );
}
