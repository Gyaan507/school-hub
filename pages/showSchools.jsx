import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';

// School Card Component
const SchoolCard = ({ school }) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-gray-200">
      {/* School Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-purple-50 to-blue-50">
        {school.image && !imageError ? (
          <img
            src={school.image}
            alt={`${school.name} image`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={handleImageError}
            loading="lazy"
          />
        ) : (
          // Placeholder image
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 via-blue-100 to-green-100">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-white shadow-md flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-purple-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <p className="text-sm text-gray-600 font-semibold">School Image</p>
            </div>
          </div>
        )}
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Plus icon for hover effect */}
        <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
          <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </div>

      {/* School Details */}
      <div className="p-6">
        {/* School Name */}
        <h3 className="font-bold text-xl text-gray-800 mb-3 line-clamp-2 group-hover:text-purple-700 transition-colors leading-tight">
          {school.name}
        </h3>

        {/* Address */}
        <div className="flex items-start mb-3">
          <div className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
            {school.address}
          </p>
        </div>

        {/* City & State */}
        <div className="flex items-center mb-4">
          <div className="w-5 h-5 text-gray-400 mr-3">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <span className="text-gray-700 font-medium text-sm bg-gray-50 px-3 py-1 rounded-full">
            {school.city}, {school.state}
          </span>
        </div>

        {/* Action Button */}
        <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
          View Details
        </button>
      </div>
    </div>
  );
};

// Loading Skeleton Component
const SchoolCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse border border-gray-100">
      <div className="h-48 sm:h-56 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200"></div>
      <div className="p-6">
        <div className="h-6 bg-gray-200 rounded-lg mb-3"></div>
        <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded mb-4 w-1/2"></div>
        <div className="h-12 bg-gray-200 rounded-xl"></div>
      </div>
    </div>
  );
};

// Main Component
export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/getSchools');
      const data = await response.json();

      if (data.success) {
        setSchools(data.schools);
      } else {
        setError('Failed to fetch schools');
      }
    } catch (error) {
      console.error('Error fetching schools:', error);
      setError('An error occurred while fetching schools');
    } finally {
      setLoading(false);
    }
  };

  // Filter schools based on search term
  const filteredSchools = schools.filter(school =>
    school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    school.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>School Search - Find the Perfect School</title>
        <meta name="description" content="Find the right school for your child. Browse our comprehensive school directory." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Background with gradient */}
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-green-500">
        
        {/* Header Section with gradient background */}
        <div className="relative">
          {/* Navigation Bar */}
          <nav className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <Link href="/" className="flex items-center">
                  <div className="text-white font-bold text-xl">SchoolHub</div>
                </Link>
                <div className="flex items-center space-x-4">
                  <Link href="/addSchool">
                    <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                      Add School
                    </button>
                  </Link>
                  <Link href="/">
                    <button className="text-white hover:text-green-200 px-4 py-2 rounded-full font-medium transition-colors">
                      Home
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* Hero Section */}
          <div className="relative py-16 sm:py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                School Search
              </h1>
              <p className="text-xl sm:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
                Find the right school for your child.
              </p>

              {/* Search Section */}
              <div className="max-w-4xl mx-auto">
                {/* Main Search Bar */}
                <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <input
                        type="text"
                        placeholder="School Name..."
                        className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-100 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                      Search
                    </button>
                  </div>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105">
                    Choose City ▾
                  </button>
                  <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105">
                    Choose Board ▾
                  </button>
                  <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105">
                    Choose Type ▾
                  </button>
                  <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105">
                    Hostel Facility ▾
                  </button>
                </div>

                {/* Results Count */}
                <div className="text-white/90 text-lg">
                  {loading ? 'Loading schools...' : `${filteredSchools.length} school${filteredSchools.length !== 1 ? 's' : ''} found`}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
            {/* Error State */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-8">
                <div className="flex items-center">
                  <svg className="h-6 w-6 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-red-800">Oops! Something went wrong</h3>
                    <p className="text-red-700 mt-1">{error}</p>
                    <button onClick={fetchSchools} className="text-red-800 underline mt-2 hover:text-red-900 font-medium">
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {[...Array(8)].map((_, index) => (
                  <SchoolCardSkeleton key={index} />
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredSchools.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No schools found</h3>
                <p className="text-gray-600 mb-8 text-lg">
                  {searchTerm ? 'Try adjusting your search terms or explore different areas.' : 'Be the first to add a school to our directory!'}
                </p>
                <Link href="/addSchool">
                  <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Add New School
                  </button>
                </Link>
              </div>
            )}

            {/* Schools Grid */}
            {!loading && !error && filteredSchools.length > 0 && (
              <>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Available Schools</h2>
                  <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {filteredSchools.map((school) => (
                    <SchoolCard key={school.id} school={school} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                SchoolHub
              </div>
              <p className="text-gray-400 mb-6">
                Connecting families with the perfect educational opportunities.
              </p>
              <div className="flex justify-center space-x-6 text-gray-400">
                <span>© 2024 School Management System</span>
                <span>•</span>
                <span>Built with Next.js & MySQL</span>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .bg-clip-text {
          -webkit-background-clip: text;
          background-clip: text;
        }
      `}</style>
    </>
  );
}