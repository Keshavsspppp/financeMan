'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/dashboard/cashflow', label: 'Cash Flow', icon: '💰' },
  { href: '/dashboard/investments', label: 'Investments', icon: '📈' },
  { href: '/dashboard/loans', label: 'Loans', icon: '🏠' },
  { href: '/dashboard/advisor', label: 'AI Advisor', icon: '🤖' },
]

export default function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-white dark:bg-gray-900 shadow-lg h-full flex flex-col">
      <div className="p-6 border-b border-gray-200 dark:border-gray-800">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">ArthSahay</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Financial Dashboard</p>
      </div>
      
      <nav className="p-4 flex-1">
        <ul className="space-y-3">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600 dark:border-blue-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className={`font-medium ${isActive ? 'font-semibold' : ''}`}>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center space-x-3 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20">
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center">
            <span className="text-blue-600 dark:text-blue-300 font-medium">US</span>
          </div>
          <div>
            <p className="font-medium text-gray-800 dark:text-gray-200">User</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Premium Plan</p>
          </div>
        </div>
      </div>
    </div>
  )
}