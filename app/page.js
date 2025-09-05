import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Hightouch CDP Prototype
        </h1>
        
        <div className="space-y-4">
          <Link 
            href="/old"
            className="block w-full bg-blue-600 text-white text-center py-3 px-4 rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            View Old Version
          </Link>
          
          <Link 
            href="/new"
            className="block w-full bg-green-600 text-white text-center py-3 px-4 rounded-md font-medium hover:bg-green-700 transition-colors"
          >
            View New Version
          </Link>
        </div>
        
        <p className="text-sm text-gray-600 text-center mt-6">
          The old version shows the current governance implementation.<br/>
          The new version will show upcoming changes and features.
        </p>
      </div>
    </div>
  );
}
