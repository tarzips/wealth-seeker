import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  History, 
  BarChart3, 
  Settings, 
  Bell, 
  LogOut, 
  Menu, 
  X, 
  Cpu, 
  Wallet, 
  ChevronDown,
  Power,
  Eye,
  EyeOff,
  Activity,
  ArrowRight,
  PanelLeftClose,
  PanelLeftOpen,
  Zap,
  RefreshCw,
  Clock,
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useSignals } from '@/hooks/use-signals';
import { ScrollArea } from '@/components/ui/scroll-area';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'signals', label: 'Signals Panel', icon: <Zap className="w-5 h-5" /> },
  { id: 'history', label: 'Trade History', icon: <History className="w-5 h-5" /> },
  { id: 'analysis', label: 'Market Analysis', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'wallet', label: 'Wallet', icon: <Wallet className="w-5 h-5" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
];

export function DashboardLayout({ children, activeTab, onTabChange }: { children: React.ReactNode, activeTab: string, onTabChange: (id: string) => void }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDashboardVisible, setIsDashboardVisible] = useState(true);
  const { signals, refresh, refreshing, accuracy } = useSignals();

  const toggleDashboard = () => setIsDashboardVisible(!isDashboardVisible);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-[#020617] text-slate-100 overflow-hidden font-sans relative">
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 lg:z-30 transition-all duration-300 ease-in-out border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl overflow-hidden",
        isSidebarOpen 
          ? "translate-x-0 w-64"
          : "-translate-x-full lg:translate-x-0 lg:w-0 lg:border-r-0 opacity-0 lg:opacity-0",
        "lg:relative lg:translate-x-0"
      )}>
        <div className={cn(
          "flex flex-col h-full p-4 min-w-[256px] transition-opacity duration-300",
          !isSidebarOpen && "opacity-0 pointer-events-none"
        )}>
          <div className="flex items-center gap-3 px-2 mb-10">
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30">
               <Cpu className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">Nexus<span className="text-primary">Bot</span></span>
          </div>

          <nav className="flex-1 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                  activeTab === item.id 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                )}
              >
                {item.icon}
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-800">
             <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                   <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Win Rate</span>
                   <Badge className="bg-emerald-500/10 text-emerald-500 border-none text-[10px] px-1.5 py-0">{accuracy}%</Badge>
                </div>
                <div className="flex items-center gap-2 mb-3">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                   <span className="text-xs font-medium">High Precision AI</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500" style={{ width: `${accuracy}%` }} />
                </div>
             </div>
             
             <button className="w-full flex items-center gap-3 px-4 py-3 mt-4 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl transition-colors text-sm">
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Sign Out</span>
             </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-6 border-b border-slate-800/50 bg-slate-950/20 backdrop-blur-md sticky top-0 z-40">
           <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-slate-400 hover:text-white transition-colors"
                onClick={toggleSidebar}
              >
                {isSidebarOpen ? (
                   <PanelLeftClose className="w-5 h-5" />
                ) : (
                   <PanelLeftOpen className="w-5 h-5 animate-pulse text-primary" />
                )}
              </Button>

              <div className="h-6 w-px bg-slate-800 mx-1 hidden sm:block" />

              <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 rounded-lg p-1">
                 <Button 
                   variant={isDashboardVisible ? "secondary" : "ghost"} 
                   size="sm" 
                   onClick={() => setIsDashboardVisible(true)}
                   className={cn("h-8 gap-2 text-xs", isDashboardVisible && "bg-slate-800 text-white")}
                 >
                    <Eye className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Active</span>
                 </Button>
                 <Button 
                   variant={!isDashboardVisible ? "secondary" : "ghost"} 
                   size="sm" 
                   onClick={() => setIsDashboardVisible(false)}
                   className={cn("h-8 gap-2 text-xs", !isDashboardVisible && "bg-slate-800 text-rose-400")}
                 >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Hidden</span>
                 </Button>
              </div>
           </div>

           <div className="flex items-center gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-slate-100">
                    <Bell className="w-5 h-5" />
                    {signals.length > 0 && (
                      <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#020617]" />
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 bg-slate-900 border-slate-800 p-0 shadow-2xl" align="end">
                   <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                      <h3 className="font-bold">Precision Signals</h3>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-[10px] gap-1.5 text-primary hover:bg-primary/10"
                        onClick={() => refresh()}
                        disabled={refreshing}
                      >
                        <RefreshCw className={cn("w-3 h-3", refreshing && "animate-spin")} />
                        Recalibrate
                      </Button>
                   </div>
                   <ScrollArea className="max-h-[350px]">
                      <div className="p-2">
                        {signals.length === 0 ? (
                          <div className="py-10 text-center text-slate-500">
                            <Zap className="w-8 h-8 mx-auto mb-2 opacity-20" />
                            <p className="text-xs">Waiting for high-accuracy setups...</p>
                          </div>
                        ) : (
                          <AnimatePresence initial={false}>
                            {signals.map((signal) => (
                              <motion.div
                                key={signal.id}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="p-3 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer mb-1 border-l-4 border-emerald-500 group"
                              >
                                <div className="flex justify-between items-start">
                                  <div className="text-sm font-bold flex items-center gap-2">
                                    {signal.strategy}
                                    <Badge variant={signal.type === 'BUY' ? "default" : "destructive"} className="h-4 px-1 text-[8px]">
                                      {signal.type}
                                    </Badge>
                                  </div>
                                  <div className="text-[10px] text-slate-500 flex items-center gap-1">
                                    <Clock className="w-2.5 h-2.5" />
                                    {signal.timestamp}
                                  </div>
                                </div>
                                <div className="text-xs text-slate-400 mt-1 flex justify-between">
                                  <span>{signal.pair} ({signal.timeframe})</span>
                                  <span className="text-emerald-500 font-bold">{signal.confidence}% Accuracy</span>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        )}
                      </div>
                   </ScrollArea>
                   <div className="p-2 border-t border-slate-800">
                      <button className="w-full py-2 text-[10px] font-bold text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-widest">
                        View All Notifications
                      </button>
                   </div>
                </PopoverContent>
              </Popover>

              <div className="h-8 w-px bg-slate-800 mx-2" />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 hover:bg-slate-900 p-1 rounded-lg transition-colors group">
                    <Avatar className="w-8 h-8 border-2 border-primary/20 group-hover:border-primary/50 transition-colors">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="hidden sm:block text-left">
                       <div className="text-[10px] font-bold leading-none text-slate-300">John Doe</div>
                       <div className="text-[9px] text-slate-500 uppercase tracking-tighter">Pro Account</div>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-slate-900 border-slate-800 text-slate-200">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-slate-800" />
                  <DropdownMenuItem className="hover:bg-slate-800 cursor-pointer">Profile</DropdownMenuItem>
                  <DropdownMenuItem className="hover:bg-slate-800 cursor-pointer">Broker Connection</DropdownMenuItem>
                  <DropdownMenuItem className="hover:bg-slate-800 cursor-pointer">Subscription</DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-slate-800" />
                  <DropdownMenuItem 
                    className="text-rose-400 hover:bg-rose-500/10 cursor-pointer" 
                    onClick={toggleDashboard}
                  >
                    {isDashboardVisible ? 'Close Dashboard' : 'Open Dashboard'}
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-slate-400 hover:bg-slate-800 cursor-pointer"
                    onClick={toggleSidebar}
                  >
                    {isSidebarOpen ? 'Hide Menu' : 'Show Menu'}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button 
                variant={isDashboardVisible ? "ghost" : "destructive"} 
                size="icon" 
                onClick={toggleDashboard}
                className={cn(
                  "ml-2 rounded-full",
                  isDashboardVisible ? "text-slate-400" : "bg-rose-500 text-white"
                )}
              >
                 <Power className="w-4 h-4" />
              </Button>
           </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-y-auto p-6 relative">
          <AnimatePresence mode="wait">
            {isDashboardVisible ? (
              <motion.div
                key="open"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="max-w-[1600px] mx-auto"
              >
                {children}
              </motion.div>
            ) : (
              <motion.div
                key="closed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="h-full flex flex-col items-center justify-center max-w-lg mx-auto text-center py-20"
              >
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                  <div className="relative w-24 h-24 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center">
                    <EyeOff className="w-10 h-10 text-slate-500" />
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold mb-4 tracking-tight">Dashboard Suspended</h2>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Your trading dashboard is currently in standby mode. Real-time data processing and chart updates have been paused to save resources.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full">
                  <Button 
                    className="flex-1 h-12 text-lg font-bold gap-2 group" 
                    onClick={() => setIsDashboardVisible(true)}
                  >
                    Open Dashboard
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 h-12 border-slate-800 hover:bg-slate-900"
                  >
                    View Logs
                  </Button>
                </div>
                
                <div className="mt-12 grid grid-cols-2 gap-8 w-full border-t border-slate-800/50 pt-8">
                   <div>
                      <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Market Pulse</div>
                      <div className="flex items-center justify-center gap-2 text-emerald-500">
                         <Activity className="w-4 h-4" />
                         <span className="font-bold">Active</span>
                      </div>
                   </div>
                   <div>
                      <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Bot Accuracy</div>
                      <div className="font-bold text-slate-300">{accuracy}%</div>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}