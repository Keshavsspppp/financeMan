import { NextResponse } from 'next/server';

export async function GET() {
  // Mock data for market overview
  const marketData = {
    indices: [
      { name: "NIFTY 50", value: 22345.20, change: 1.2 },
      { name: "SENSEX", value: 73456.80, change: 0.9 },
      { name: "NIFTY BANK", value: 48765.30, change: -0.5 }
    ],
    market_summary: {
      gainers: 1250,
      losers: 980,
      unchanged: 120
    },
    sectors: [
      { name: "IT", change: 1.5 },
      { name: "Banking", change: -0.8 },
      { name: "Pharma", change: 2.1 },
      { name: "Auto", change: 0.3 }
    ],
    top_gainers: [
      { symbol: "INFY", name: "Infosys Ltd", change: 3.2, price: 1450.75 },
      { symbol: "TCS", name: "Tata Consultancy Services", change: 2.8, price: 3560.25 },
      { symbol: "RELIANCE", name: "Reliance Industries", change: 2.5, price: 2780.50 }
    ],
    top_losers: [
      { symbol: "HDFCBANK", name: "HDFC Bank Ltd", change: -1.8, price: 1650.30 },
      { symbol: "ICICIBANK", name: "ICICI Bank Ltd", change: -1.5, price: 950.75 },
      { symbol: "SBIN", name: "State Bank of India", change: -1.2, price: 620.40 }
    ]
  };

  return NextResponse.json(marketData);
}