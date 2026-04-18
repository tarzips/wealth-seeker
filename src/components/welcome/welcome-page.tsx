import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, ShieldCheck, Zap, TrendingUp, Cpu, MessageSquare, Facebook } from 'lucide-react';

interface WelcomePageProps {
  onStart: () => void;
}

export function WelcomePage({ onStart }: WelcomePageProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen bg-[#020617] overflow-hidden flex flex-col items-center justify-center p-6 selection:bg-primary/30 selection:text-primary">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl w-full text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="flex justify-center mb-8">
            <motion.div 
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30 shadow-2xl shadow-primary/20"
            >
              <Cpu className="w-10 h-10 text-primary" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/50 border border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Premium Wealth Management</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.9] md:leading-[0.9]">
            Welcome to the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary via-amber-400 to-orange-500">
              Wealth Seeker
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-400 font-medium max-w-2xl mx-auto"
          >
            Founder by <span className="text-slate-100 font-black italic tracking-tight">Ta'R Z'iPs</span>
          </motion.p>
          
          <p className="text-base md:text-lg text-slate-500 max-w-xl mx-auto leading-relaxed pt-2">
            Experience the next generation of automated trading and wealth creation. Professional tools, real-time insights, and precision execution at your fingertips.
          </p>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Button 
              size="lg" 
              onClick={onStart}
              className="h-16 px-12 text-xl text-blue-500 font-black rounded-2xl shadow-2xl shadow-primary/30 group relative overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-3">
                GET STARTED
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-amber-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="h-16 px-12 text-lg text-blue-500 font-bold rounded-2xl border-slate-800 bg-slate-950/50 hover:bg-slate-900 transition-all hover:border-slate-700"
            >
              DOCUMENTATION
            </Button>
          </motion.div>

          {/* Contact Details Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col items-center gap-4 pt-4"
          >
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">Contact the Founder</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a 
                href="https://wa.me/27760410738" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all shadow-lg">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">WhatsApp</div>
                  <div className="text-sm font-black text-slate-300">+27760410738</div>
                </div>
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-center group-hover:border-blue-400/50 group-hover:bg-blue-400/10 transition-all shadow-lg">
                  <Facebook className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">Facebook</div>
                  <div className="text-sm font-black text-slate-300">Ta'R Z'iPs</div>
                </div>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-20 border-t border-slate-900 mt-20"
        >
          <div className="flex flex-col items-center gap-4 group cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-500 group-hover:bg-emerald-500/20 transition-colors">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div className="space-y-1">
               <div className="text-sm font-black text-slate-200 tracking-wide uppercase">Secure Assets</div>
               <div className="text-xs text-slate-500">Bank-grade encryption protocol</div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-4 group cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 text-primary group-hover:bg-primary/20 transition-colors">
              <Zap className="w-7 h-7" />
            </div>
            <div className="space-y-1">
               <div className="text-sm font-black text-slate-200 tracking-wide uppercase">Fast Execution</div>
               <div className="text-xs text-slate-500">24ms average order latency</div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-4 group cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-500 group-hover:bg-blue-500/20 transition-colors">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div className="space-y-1">
               <div className="text-sm font-black text-slate-200 tracking-wide uppercase">Smart Analytics</div>
               <div className="text-xs text-slate-500">AI-driven market forecasting</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Image */}
      <div className="absolute bottom-0 right-0 w-full md:w-[600px] h-1/2 pointer-events-none opacity-30 select-none">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/17e10aa6-80a1-46ad-9cde-f367ecb68c6f/welcome-bg-a3c14847-1776371137224.webp" 
          alt="Wealth Seeker Background" 
          className="w-full h-full object-contain object-right-bottom [mask-image:linear-gradient(to_top,black_40%,transparent_100%),linear-gradient(to_left,black_40%,transparent_100%)]"
        />
      </div>

      {/* Social Proof / Trust Line */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-slate-600 font-bold uppercase tracking-[0.3em]"
      >
        Trusted by 10k+ active wealth seekers globally
      </motion.div>
    </div>
  );
}