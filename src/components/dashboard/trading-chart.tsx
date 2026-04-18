import React, { useEffect, useRef, useState, memo, useId } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Maximize2, Zap, TrendingUp, BarChart3 } from 'lucide-react';

// Memoized TradingView Widget Component to prevent unnecessary re-renders
const TradingViewWidget = memo(({ symbol, containerId }: { symbol: string, containerId: string }) => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;

    // Clear previous widget
    container.current.innerHTML = '';

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    
    // Normalize symbol for TradingView
    let tvSymbol = symbol.replace('/', '');
    if (!tvSymbol.includes(':')) {
      // Default to common forex/metal symbols if no exchange is provided
      if (['XAUUSD', 'XAGUSD', 'EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD'].includes(tvSymbol)) {
        tvSymbol = `FX:${tvSymbol}`;
      } else if (['BTCUSD', 'ETHUSD', 'BTCUSDT', 'ETHUSDT'].includes(tvSymbol)) {
        tvSymbol = `BINANCE:${tvSymbol}`;
      }
    }

    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbol": tvSymbol,
      "interval": "H",
      "timezone": "Etc/UTC",
      "theme": "dark",
      "style": "1",
      "locale": "en",
      "toolbar_bg": "#020617",
      "enable_publishing": false,
      "hide_top_toolbar": false,
      "hide_legend": false,
      "save_image": false,
      "container_id": containerId,
      "backgroundColor": "rgba(2, 6, 23, 1)",
      "gridColor": "rgba(30, 41, 59, 0.3)",
      "withdateranges": true,
      "range": "YTD",
      "allow_symbol_change": true,
      "details": true,
      "hotlist": true,
      "calendar": false,
      "show_popup_button": true,
      "popup_width": "1000",
      "popup_height": "650",
      "support_host": "https://www.tradingview.com"
    });

    container.current.appendChild(script);

    return () => {
      if (container.current) {
        container.current.innerHTML = '';
      }
    };
  }, [symbol, containerId]);

  return (
    <div className="tradingview-widget-container h-full w-full" ref={container}>
      <div id={containerId} className="h-full w-full" />
    </div>
  );
});

TradingViewWidget.displayName = 'TradingViewWidget';

const POPULAR_SYMBOLS = [
  { value: 'FX:XAUUSD', label: 'Gold (XAU/USD)' },
  { value: 'FX:EURUSD', label: 'EUR/USD' },
  { value: 'FX:GBPUSD', label: 'GBP/USD' },
  { value: 'FX:USDJPY', label: 'USD/JPY' },
  { value: 'BINANCE:BTCUSDT', label: 'Bitcoin (BTC/USDT)' },
  { value: 'BINANCE:ETHUSDT', label: 'Ethereum (ETH/USDT)' },
  { value: 'OANDA:NAS100USD', label: 'Nasdaq 100' },
  { value: 'OANDA:US30USD', label: 'Dow Jones 30' },
];

export function TradingChart({ pair }: { pair: string }) {
  const [currentSymbol, setCurrentSymbol] = useState(pair);
  const chartId = useId().replace(/:/g, '_'); // Generate unique ID for each chart instance
  const containerId = `tv_chart_${chartId}`;

  // Sync internal state with prop if prop changes
  useEffect(() => {
    // If pair comes from outside (e.g. from App), normalize it if needed
    setCurrentSymbol(pair);
  }, [pair]);

  return (
    <Card className="h-full bg-slate-950/40 backdrop-blur-xl border-slate-800/50 overflow-hidden shadow-2xl group transition-all duration-500 hover:border-primary/30">
      <CardHeader className="flex flex-row items-center justify-between py-3 px-4 bg-slate-900/40 border-b border-slate-800/50">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
            <BarChart3 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg font-bold tracking-tight text-slate-100">
                Live Market Analysis
              </CardTitle>
              <Badge variant="outline" className="animate-pulse bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px] py-0">
                LIVE
              </Badge>
            </div>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider font-mono">Real-time Data Stream</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 mr-2">
            <Badge variant="outline" className="text-blue-400 border-blue-400/30 bg-blue-400/5 gap-1 text-[10px]">
              <TrendingUp className="w-3 h-3" />
              Trend: Optimized
            </Badge>
            <Badge variant="outline" className="text-purple-400 border-purple-400/30 bg-purple-400/5 gap-1 text-[10px]">
              <Zap className="w-3 h-3" />
              Volatility: Scan Active
            </Badge>
          </div>

          <Select value={currentSymbol} onValueChange={setCurrentSymbol}>
            <SelectTrigger className="w-[160px] h-9 bg-slate-900/60 border-slate-700/50 text-xs focus:ring-primary/40 transition-all">
              <SelectValue placeholder="Select Symbol" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-800 text-slate-200">
              {POPULAR_SYMBOLS.map((sym) => (
                <SelectItem key={sym.value} value={sym.value} className="focus:bg-primary/20 focus:text-slate-100">
                  {sym.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <button className="p-2 hover:bg-slate-800 rounded-md transition-colors text-slate-400 hover:text-slate-100 hidden sm:block">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </CardHeader>
      
      <CardContent className="p-0 h-[500px] relative">
        <TradingViewWidget symbol={currentSymbol} containerId={containerId} />
      </CardContent>
    </Card>
  );
}