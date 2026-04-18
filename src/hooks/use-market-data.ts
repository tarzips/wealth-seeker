import { useState, useEffect } from 'react';

export interface PriceData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

const INITIAL_PRICES: Record<string, number> = {
  'XAU/USD': 2024.50,
  'JPY/USD': 150.25,
  'GBP/USD': 1.2650,
  'EUR/USD': 1.0820,
};

export function useMarketData(pair: string = 'XAU/USD') {
  const [currentPrice, setCurrentPrice] = useState(INITIAL_PRICES[pair]);
  const [history, setHistory] = useState<PriceData[]>([]);
  const [change, setChange] = useState(0);

  useEffect(() => {
    // Generate initial history
    const initialHistory: PriceData[] = [];
    let lastPrice = INITIAL_PRICES[pair];
    const now = new Date();

    for (let i = 50; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60000);
      const open = lastPrice;
      const close = lastPrice + (Math.random() - 0.5) * 2;
      const high = Math.max(open, close) + Math.random();
      const low = Math.min(open, close) - Math.random();
      
      initialHistory.push({
        time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        open,
        high,
        low,
        close,
        volume: Math.floor(Math.random() * 1000),
      });
      lastPrice = close;
    }
    setHistory(initialHistory);
    setCurrentPrice(lastPrice);

    const interval = setInterval(() => {
      setCurrentPrice(prev => {
        const diff = (Math.random() - 0.5) * 0.5;
        setChange(diff);
        const newPrice = prev + diff;
        
        setHistory(prevHistory => {
          const last = prevHistory[prevHistory.length - 1];
          const updatedLast = {
            ...last,
            close: newPrice,
            high: Math.max(last.high, newPrice),
            low: Math.min(last.low, newPrice),
          };
          return [...prevHistory.slice(0, -1), updatedLast];
        });
        
        return newPrice;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [pair]);

  return { currentPrice, history, change };
}