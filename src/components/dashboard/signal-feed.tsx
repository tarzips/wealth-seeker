import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { useSignals, Signal } from '@/hooks/use-signals';
import { cn } from '@/lib/utils';
import { Activity, Zap, TrendingUp, TrendingDown, RefreshCw, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function SignalCard({ signal }: { signal: Signal }) {
  const isBuy = signal.type === 'BUY';

  const strategyNames: Record<string, string> = {
    'SMC': 'Smart Money',
    'MA_SCALPING': 'EMA Scalp',
    'PRICE_ACTION': 'Price Action',
    'BREAKOUT': 'Breakout',
    'RSI_SCALPING': 'RSI Reversal'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="p-4 border rounded-xl bg-card/50 hover:bg-card transition-colors mb-3 group relative overflow-hidden"
    >
      <div className={cn(
        "absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 opacity-5 rounded-full",
        isBuy ? "bg-emerald-500" : "bg-rose-500"
      )} />
      
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-lg flex items-center justify-center",
            isBuy ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
          )}>
            {isBuy ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">{signal.pair}</span>
              <Badge variant={isBuy ? "default" : "destructive"} className="text-[10px] h-5">
                {signal.type}
              </Badge>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              <Layers className="w-3 h-3 text-primary" />
              <span>{strategyNames[signal.strategy] || signal.strategy} • {signal.timeframe}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-muted-foreground mb-1">Accuracy</div>
          <div className="flex items-center gap-1">
            <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
              <div 
                className={cn("h-full", signal.confidence >= 95 ? "bg-emerald-500" : "bg-blue-500")}
                style={{ width: `${signal.confidence}%` }}
              />
            </div>
            <span className="text-xs font-bold">{signal.confidence}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="p-2 bg-muted/50 rounded-lg text-center">
          <div className="text-[10px] text-muted-foreground uppercase">Entry</div>
          <div className="font-mono text-sm font-bold">{signal.entry}</div>
        </div>
        <div className="p-2 bg-muted/50 rounded-lg text-center">
          <div className="text-[10px] text-muted-foreground uppercase">SL</div>
          <div className="font-mono text-sm font-bold text-rose-500">{signal.sl}</div>
        </div>
        <div className="p-2 bg-muted/50 rounded-lg text-center">
          <div className="text-[10px] text-muted-foreground uppercase">TP</div>
          <div className="font-mono text-sm font-bold text-emerald-500">{signal.tp}</div>
        </div>
      </div>

      <div className="flex gap-2">
        <Button size="sm" variant="outline" className="flex-1 text-xs h-8">
          Analyze
        </Button>
        <Button size="sm" className={cn(
          "flex-1 text-xs h-8 font-bold",
          isBuy ? "bg-emerald-600 hover:bg-emerald-700" : "bg-rose-600 hover:bg-rose-700"
        )}>
          Execute
        </Button>
      </div>
    </motion.div>
  );
}

export function SignalFeed() {
  const { signals, refresh, refreshing } = useSignals();

  return (
    <Card className="h-full border-primary/10 bg-card/30 backdrop-blur-md relative overflow-hidden">
      <AnimatePresence>
        {refreshing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-background/60 backdrop-blur-sm flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-3">
              <RefreshCw className="w-8 h-8 text-primary animate-spin" />
              <span className="text-sm font-medium animate-pulse">Optimizing Strategies...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CardHeader className="flex flex-row items-center justify-between pb-2 border-b space-y-0">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <CardTitle className="text-lg">95%+ Accuracy Feed</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-slate-400 hover:text-primary"
            onClick={() => refresh()}
            disabled={refreshing}
          >
            <RefreshCw className={cn("w-4 h-4", refreshing && "animate-spin")} />
          </Button>
          <Badge variant="secondary" className="animate-pulse">Live</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[600px] p-4">
          <AnimatePresence mode="popLayout">
            {signals.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-muted-foreground space-y-2">
                <Zap className="w-8 h-8 opacity-20" />
                <p className="text-sm">Scanning market structures...</p>
              </div>
            ) : (
              signals.map(signal => (
                <SignalCard key={signal.id} signal={signal} />
              ))
            )}
          </AnimatePresence>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}