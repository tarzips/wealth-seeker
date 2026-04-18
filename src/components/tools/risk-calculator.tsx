import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Calculator, Target, ShieldAlert, ChevronRight } from 'lucide-react';

export function RiskCalculator() {
  const [balance, setBalance] = useState(10000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [stopLoss, setStopLoss] = useState(20);
  const [rewardRatio, setRewardRatio] = useState(2);

  const riskAmount = (balance * riskPercent) / 100;
  const lotSize = riskAmount / (stopLoss * 10); // Simple Forex lot calc mock
  const potentialProfit = riskAmount * rewardRatio;

  return (
    <Card className="border-primary/10 bg-card/30 backdrop-blur-md">
      <CardHeader className="border-b pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Calculator className="w-5 h-5 text-primary" />
          Risk Manager
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs uppercase text-muted-foreground">Account Balance ($)</Label>
              <Input 
                type="number" 
                value={balance} 
                onChange={(e) => setBalance(Number(e.target.value))} 
                className="font-mono"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-xs uppercase text-muted-foreground">Risk per Trade (%)</Label>
                <span className="font-mono text-sm font-bold text-primary">{riskPercent}%</span>
              </div>
              <Slider 
                value={[riskPercent]} 
                onValueChange={(v) => setRiskPercent(v[0])} 
                max={5} 
                step={0.1} 
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs uppercase text-muted-foreground">Stop Loss (Pips)</Label>
              <Input 
                type="number" 
                value={stopLoss} 
                onChange={(e) => setStopLoss(Number(e.target.value))} 
                className="font-mono"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs uppercase text-muted-foreground">Risk/Reward Ratio (1:X)</Label>
              <Input 
                type="number" 
                value={rewardRatio} 
                onChange={(e) => setRewardRatio(Number(e.target.value))} 
                className="font-mono"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  Risk Amount
                </div>
                <div className="font-mono font-bold text-rose-500">-${riskAmount.toFixed(2)}</div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Target className="w-4 h-4 text-emerald-500" />
                  Target Profit
                </div>
                <div className="font-mono font-bold text-emerald-500">+${potentialProfit.toFixed(2)}</div>
              </div>

              <div className="pt-2 border-t border-primary/10">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Recommended Lot Size</div>
                  <div className="text-xl font-mono font-black text-primary">{lotSize.toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
               <div className="p-3 border rounded-lg bg-muted/20 text-center">
                  <div className="text-[10px] text-muted-foreground uppercase">Take Profit</div>
                  <div className="font-mono text-sm font-bold">Entry + {stopLoss * rewardRatio} Pips</div>
               </div>
               <div className="p-3 border rounded-lg bg-muted/20 text-center">
                  <div className="text-[10px] text-muted-foreground uppercase">Stop Loss</div>
                  <div className="font-mono text-sm font-bold">Entry - {stopLoss} Pips</div>
               </div>
            </div>

            <Button className="w-full group">
              Apply to Next Trade
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}