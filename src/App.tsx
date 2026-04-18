import React, { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { AuthForms } from '@/components/auth/auth-forms';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { MarketOverview } from '@/components/dashboard/market-overview';
import { TradingChart } from '@/components/dashboard/trading-chart';
import { SignalFeed } from '@/components/dashboard/signal-feed';
import { BotStatus } from '@/components/dashboard/bot-status';
import { RiskCalculator } from '@/components/tools/risk-calculator';
import { TradeHistory } from '@/components/trades/trade-history';
import { WelcomePage } from '@/components/welcome/welcome-page';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Zap } from 'lucide-react';

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  if (showWelcome) {
    return (
      <WelcomePage onStart={() => setShowWelcome(false)} />
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4">
        <Toaster position="top-right" theme="dark" richColors />
        <AuthForms onSuccess={() => setIsAuthenticated(true)} />
      </div>
    );
  }

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      <AnimatePresence mode="wait">
        {activeTab === 'dashboard' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <MarketOverview />
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
               <div className="xl:col-span-3 space-y-6">
                  <TradingChart pair="XAU/USD" />
                  <BotStatus />
               </div>
               <div className="xl:col-span-1">
                  <SignalFeed />
               </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'signals' && (
          <motion.div 
            key="signals"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30">
                  <Zap className="w-6 h-6 text-primary" />
               </div>
               <div>
                  <h1 className="text-3xl font-bold tracking-tight">Trading Signals</h1>
                  <p className="text-slate-400">Advanced market scanning and execution intelligence.</p>
               </div>
            </div>
            <SignalFeed />
          </motion.div>
        )}

        {activeTab === 'analysis' && (
          <motion.div 
            key="analysis"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <RiskCalculator />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <TradingChart pair="GBP/USD" />
               <TradingChart pair="JPY/USD" />
            </div>
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div 
            key="history"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <TradeHistory />
          </motion.div>
        )}
        
        {['wallet', 'settings'].includes(activeTab) && (
          <motion.div 
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-[60vh] text-slate-500"
          >
            <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mb-4 border border-slate-800">
               <Settings className="w-8 h-8 animate-spin" />
            </div>
            <h2 className="text-xl font-bold text-slate-300 capitalize">{activeTab} Section</h2>
            <p className="text-sm">This module is currently under development.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster position="top-right" theme="dark" richColors />
    </DashboardLayout>
  );
}

export default App;