import React from 'react';
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useMarketData } from '@/hooks/use-market-data';
import { cn } from '@/lib/utils';

export function MarketCard({ pair }: { pair: string }) {
  const { currentPrice, change } = useMarketData(pair);
  const isPositive = change >= 0;

  return (
    <Card className="relative overflow-hidden group hover:border-primary/50 transition-all duration-300 backdrop-blur-sm bg-card/50">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{pair}</span>
            <span className="text-2xl font-bold font-mono">
              {currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
            </span>
          </div>
          <div className={cn(
            "p-2 rounded-lg",
            isPositive ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
          )}>
            {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className={cn(
            "text-sm font-medium",
            isPositive ? "text-emerald-500" : "text-rose-500"
          )}>
            {isPositive ? '+' : ''}{change.toFixed(4)}%
          </span>
          <div className="h-1 flex-1 bg-muted rounded-full overflow-hidden">
            <div 
              className={cn(
                "h-full transition-all duration-1000",
                isPositive ? "bg-emerald-500" : "bg-rose-500"
              )} 
              style={{ width: `${Math.min(Math.abs(change) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Decorative sparkline background (simplified) */}
        <div className="absolute bottom-0 left-0 right-0 h-8 opacity-10 pointer-events-none">
           <svg viewBox="0 0 100 20" className="w-full h-full preserve-3d">
             <path 
               d="M0,20 Q25,5 50,15 T100,10" 
               fill="none" 
               stroke="currentColor" 
               strokeWidth="2"
               className={isPositive ? "text-emerald-500" : "text-rose-500"}
             />
           </svg>
        </div>
      </CardContent>
    </Card>
  );
}

export function MarketOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <MarketCard pair="XAU/USD" />
      <MarketCard pair="JPY/USD" />
      <MarketCard pair="GBP/USD" />
      <MarketCard pair="EUR/USD" />
    </div>
  );
}