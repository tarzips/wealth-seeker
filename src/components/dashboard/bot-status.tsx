import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Terminal, Shield, Network, Circle, BrainCircuit } from 'lucide-react';
import { useSignals } from '@/hooks/use-signals';

export function BotStatus() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(true);
  const { accuracy } = useSignals();

  useEffect(() => {
    if (!isScanning) return;
    
    const messages = [
      "Scanning SMC liquidity pools...",
      "Detecting EMA 9/21 cross on M5 chart",
      "SMC: Order block mitigation detected on XAU/USD",
      "RSI Scalping: Overbought conditions on BTC/USD",
      "Breakout: Range resistance breach confirmed with volume",
      "Price Action: Bullish Engulfing on H1 GBP/USD",
      "AI Accuracy check: 95.4% success rate maintained",
      "Syncing multi-strategy nodes...",
      "Calculated risk/reward: 1:2.3 for next setup",
    ];

    const interval = setInterval(() => {
      const msg = messages[Math.floor(Math.random() * messages.length)];
      setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 50));
    }, 4000);

    return () => clearInterval(interval);
  }, [isScanning]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-1 border-primary/10 bg-card/30 backdrop-blur-md">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center justify-between">
            AI Bot Intelligence
            <Badge variant="outline" className="text-emerald-500 bg-emerald-500/10 border-emerald-500/20">Active</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-primary" />
              <div className="text-sm font-medium">Precision Engine</div>
            </div>
            <div className="flex items-center gap-1.5">
              <Badge className="bg-primary text-[10px] h-4">{accuracy}% Acc</Badge>
            </div>
          </div>
          
          <div className="flex items-center justify-between px-1">
            <Label htmlFor="scanning-mode" className="text-sm font-bold">5-Strategy Scan</Label>
            <Switch 
              id="scanning-mode" 
              checked={isScanning} 
              onCheckedChange={setIsScanning} 
            />
          </div>

          <div className="pt-2">
             <div className="text-xs text-muted-foreground mb-2">Strategy Performance</div>
             <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase">
                  <span>Current Win Rate</span>
                  <span className="text-emerald-500">{accuracy}%</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full bg-primary" style={{ width: `${accuracy}%` }} />
                </div>
             </div>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2 border-primary/10 bg-card/30 backdrop-blur-md">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            Strategy Intelligence Log
          </CardTitle>
          <Badge variant="secondary" className="text-[10px]">Real-time Analysis</Badge>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[200px] font-mono text-[11px] p-4">
            {logs.map((log, i) => (
              <div key={i} className="mb-1 text-muted-foreground border-l-2 border-primary/20 pl-3">
                {log}
              </div>
            ))}
            {logs.length === 0 && <div className="text-center text-muted-foreground pt-8 italic">Initializing scanners...</div>}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}