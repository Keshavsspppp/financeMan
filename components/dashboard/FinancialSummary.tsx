interface FinancialSummaryProps {
  data: {
    net_worth: number
    total_income: number
    total_expenses: number
    savings_rate: number
  }
}

export default function FinancialSummary({ data }: FinancialSummaryProps) {
  const cards = [
    {
      title: 'Net Worth',
      value: `₹${data.net_worth.toLocaleString()}`,
      description: 'Total assets minus liabilities',
      trend: data.net_worth > 0 ? 'positive' : 'negative',
      icon: '💼'
    },
    {
      title: 'Monthly Income',
      value: `₹${data.total_income.toLocaleString()}`,
      description: 'Last 30 days',
      trend: 'positive',
      icon: '💸'
    },
    {
      title: 'Monthly Expenses',
      value: `₹${data.total_expenses.toLocaleString()}`,
      description: 'Last 30 days',
      trend: 'negative',
      icon: '📉'
    },
    {
      title: 'Savings Rate',
      value: `${data.savings_rate}%`,
      description: 'Of total income',
      trend: data.savings_rate > 20 ? 'positive' : 'neutral',
      icon: '🔄'
    }
  ]

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'positive': return 'text-green-600 dark:text-green-400'
      case 'negative': return 'text-red-600 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getTrendBg = (trend: string) => {
    switch (trend) {
      case 'positive': return 'bg-green-50 dark:bg-green-900/20'
      case 'negative': return 'bg-red-50 dark:bg-red-900/20'
      default: return 'bg-gray-50 dark:bg-gray-800'
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div 
          key={index} 
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700 overflow-hidden"
        >
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 ${getTrendBg(card.trend)} rounded-xl flex items-center justify-center`}>
                <span className="text-2xl">{card.icon}</span>
              </div>
              <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                card.trend === 'positive' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : 
                card.trend === 'negative' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' : 
                'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
              }`}>
                {card.trend === 'positive' ? '↑' : card.trend === 'negative' ? '↓' : '→'} 
                {card.trend === 'positive' ? '+2.5%' : card.trend === 'negative' ? '-1.8%' : '0%'}
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{card.title}</h3>
            <p className={`text-2xl font-bold ${getTrendColor(card.trend)} mb-1`}>
              {card.value}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}