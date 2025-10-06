'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleGetStarted = () => {
    setIsLoading(true)
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center">
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">ArthSahay</span>
          </div>
          <nav>
            <button 
              className="px-5 py-2 rounded-full bg-white text-blue-600 font-medium shadow-sm hover:shadow-md transition-all"
              onClick={() => router.push('/dashboard')}
            >
              Login
            </button>
          </nav>
        </header>

        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-24">
          <div className="md:w-1/2">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Smart Finance <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">Management</span> Made Simple
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Your intelligent financial companion. Track expenses, analyze investments, 
              get personalized advice, and achieve your financial goals.
            </p>
            <button
              onClick={handleGetStarted}
              disabled={isLoading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all disabled:opacity-50 text-lg"
            >
              {isLoading ? 'Loading...' : 'Get Started Now →'}
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="absolute -bottom-8 left-20 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
              <div className="relative">
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg">Financial Summary</h3>
                    <span className="text-sm text-gray-500">Today</span>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-xl">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">Total Balance</span>
                        <span className="text-sm font-medium text-blue-600">+2.5%</span>
                      </div>
                      <div className="text-2xl font-bold">₹1,245,000</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 rounded-xl">
                        <div className="text-sm text-gray-600 mb-1">Income</div>
                        <div className="text-xl font-bold">₹85,000</div>
                      </div>
                      <div className="p-4 bg-red-50 rounded-xl">
                        <div className="text-sm text-gray-600 mb-1">Expenses</div>
                        <div className="text-xl font-bold">₹32,500</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}