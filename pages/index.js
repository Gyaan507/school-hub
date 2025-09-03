import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>School Management System</title>
        <meta name="description" content="A simple school management application" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 text-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              School Management System
            </h1>
            <p className="text-gray-600 mb-8">
              Manage school information efficiently with our simple and intuitive system.
            </p>
          </div>

          <div className="space-y-4">
            <Link href="/addSchool">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors focus:ring-4 focus:ring-blue-200">
                Add New School
              </button>
            </Link>
            
            <Link href="/showSchools">
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors focus:ring-4 focus:ring-green-200">
                View All Schools
              </button>
            </Link>
          </div>

          <div className="mt-8 text-sm text-gray-500">
            <p>Built with Next.js, React Hook Form, and MySQL</p>
          </div>
        </div>
      </div>
    </>
  )
}