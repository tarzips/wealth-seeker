import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const MOCK_TRADES = [
  { id: '1', pair: 'XAU/USD', type: 'BUY', entry: 2024.50, exit: 2045.20, profit: 245.20, status: 'WIN', date: '2024-05-20 14:20' },
  { id: '2', pair: 'GBP/USD', type: 'SELL', entry: 1.2650, exit: 1.2610, profit: 120.00, status: 'WIN', date: '2024-05-20 12:15' },
  { id: '3', pair: 'JPY/USD', type: 'BUY', entry: 150.25, exit: 149.80, profit: -85.50, status: 'LOSS', date: '2024-05-19 16:40' },
  { id: '4', pair: 'XAU/USD', type: 'SELL', entry: 2050.10, exit: 2055.40, profit: -120.00, status: 'LOSS', date: '2024-05-19 10:30' },
  { id: '5', pair: 'EUR/USD', type: 'BUY', entry: 1.0820, exit: 1.0910, profit: 340.50, status: 'WIN', date: '2024-05-18 09:00' },
];

export function TradeHistory() {
  const [search, setSearch] = useState('');

  const filteredTrades = MOCK_TRADES.filter(t => 
    t.pair.toLowerCase().includes(search.toLowerCase()) || 
    t.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Card className="border-primary/10 bg-card/30 backdrop-blur-md">
      <CardHeader className="border-b">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CardTitle className="text-lg">Trade History</CardTitle>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Filter by pair or type..." 
              className="pl-8" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[150px]">Date</TableHead>
              <TableHead>Pair</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Entry</TableHead>
              <TableHead className="text-right">Exit</TableHead>
              <TableHead className="text-right">P/L ($)</TableHead>
              <TableHead className="text-center">Outcome</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTrades.map((trade) => (
              <TableRow key={trade.id} className="group cursor-pointer">
                <TableCell className="text-xs text-muted-foreground">{trade.date}</TableCell>
                <TableCell className="font-bold">{trade.pair}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn(
                    "text-[10px]",
                    trade.type === 'BUY' ? "text-emerald-500 border-emerald-500/20" : "text-rose-500 border-rose-500/20"
                  )}>
                    {trade.type}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-mono text-xs">{trade.entry.toFixed(4)}</TableCell>
                <TableCell className="text-right font-mono text-xs">{trade.exit.toFixed(4)}</TableCell>
                <TableCell className={cn(
                  "text-right font-mono font-bold",
                  trade.profit >= 0 ? "text-emerald-500" : "text-rose-500"
                )}>
                  {trade.profit >= 0 ? '+' : ''}{trade.profit.toFixed(2)}
                </TableCell>
                <TableCell className="text-center">
                   <Badge className={cn(
                     trade.status === 'WIN' ? "bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30 border-none" : "bg-rose-500/20 text-rose-500 hover:bg-rose-500/30 border-none"
                   )}>
                     {trade.status}
                   </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex items-center justify-between p-4 border-t">
          <div className="text-xs text-muted-foreground">Showing 1 to {filteredTrades.length} of {filteredTrades.length} entries</div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled><ChevronLeft className="w-4 h-4" /></Button>
            <Button variant="outline" size="sm" disabled><ChevronRight className="w-4 h-4" /></Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}