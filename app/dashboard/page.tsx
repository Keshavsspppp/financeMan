'use client'
import { useState, useEffect } from 'react'
import FinancialSummary from '@/components/dashboard/FinancialSummary'
import CashFlowChart from '@/components/dashboard/CashFlowChart'
import RecentTransactions from '@/components/dashboard/RecentTransactions'
import InvestmentPerformance from '@/components/dashboard/InvestmentPerformance'
import FinancialHealth from '@/components/dashboard/FinancialHealth'

export default function DashboardPage() {
  const [financialData, setFinancialData] = useState(null)
  const [healthData, setHealthData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState('')

  useEffect(() => {
    // Set the last updated date on client-side to avoid hydration mismatch
    setLastUpdated(new Date().toLocaleDateString())
    
    const fetchData = async () => {
      try {
        console.log('Starting to fetch data...')
        
        // Test if backend is reachable
        const testResponse = await fetch('http://localhost:8000/')
        if (!testResponse.ok) {
          throw new Error('Backend server is not running')
        }
        
        // Fetch financial summary with absolute URL to avoid rewrite issues
        const financialResponse = await fetch('http://localhost:8000/api/financial/summary/1')
        console.log('Financial response status:', financialResponse.status)
        
        if (!financialResponse.ok) {
          throw new Error(`Backend returned ${financialResponse.status}: ${financialResponse.statusText}`)
        }
        
        const financialData = await financialResponse.json()
        console.log('Financial data received:', financialData)
        setFinancialData(financialData)

        // Fetch financial health
        const healthResponse = await fetch('http://localhost:8000/api/financial/health/1')
        if (healthResponse.ok) {
          const healthData = await healthResponse.json()
          setHealthData(healthData)
        }

        setError('')
      } catch (error) {
        console.error('Error details:', error)
        setError(error.message || 'An unknown error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
            ))}
          </div>
        </div>
        <div className="text-center text-gray-600 dark:text-gray-400">Loading your financial data...</div>
      </div>
    )
  }

  if (error || !financialData) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-red-600 text-xl mb-4">❌ Failed to load financial data</div>
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
            <p className="text-red-800 dark:text-red-300 mb-2">Error: {error || 'Could not load data'}</p>
            <p className="text-sm text-red-600 dark:text-red-400">
              Make sure your backend server is running on port 8000
            </p>
          </div>
          <div className="space-y-4 text-left bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold">To fix this:</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Open terminal in the <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">backend</code> folder</li>
              <li>Run: <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">python main.py</code></li>
              <li>Wait for "🚀 Starting ArthSahay Backend on http://localhost:8000" message</li>
              <li>Refresh this page</li>
            </ol>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  // Ensure we have the required data structure to prevent errors
  const summary = financialData.summary || {
    net_worth: 0,
    total_income: 0,
    total_expenses: 0,
    savings_rate: 0,
    monthly_trend: 'stable'
  }
  
  // Fix for CashFlowChart - it expects a CashFlowData object with monthly_data array
  const cash_flow = {
    monthly_data: financialData.cash_flow?.monthly_data || [],
    categories: financialData.cash_flow?.categories || []
  }
  
  // Ensure investments has the correct structure
  const investments = {
    total_value: financialData.investments?.total_value || 0,
    total_return: financialData.investments?.total_return || 0,
    return_percentage: financialData.investments?.return_percentage || 0,
    holdings: financialData.investments?.holdings || []
  }
  
  const recent_transactions = financialData.recent_transactions || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">Financial Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Welcome back, {financialData?.user_profile?.name || 'User'}! 
              <span className="ml-2 text-sm bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-0.5 rounded-full">
                {financialData?.user_profile?.risk_profile || 'Moderate'} risk profile
              </span>
            </p>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 px-3 py-1 rounded-full">
            Last updated: {lastUpdated}
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <FinancialSummary data={summary} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          <CashFlowChart data={cash_flow} />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          <InvestmentPerformance data={investments} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          <RecentTransactions transactions={recent_transactions} />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          {healthData && <FinancialHealth {...healthData} />}
        </div>
      </div>
    </div>
  )
}