import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  School, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  TrendingUp, 
  CreditCard, 
  Users, 
  Layers, 
  CheckSquare, 
  FileSpreadsheet,
  Lock,
  ChevronRight,
  Database
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col justify-between relative overflow-hidden">
      
      {/* Glow Orbs Background */}
      <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-600/15 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Top Navigation Bar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/30">
            <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
              <School className="w-6 h-6 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-white font-outfit">SmartFee</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-sm">AI</span>
            </div>
            <p className="text-xs text-slate-400">School Fee Management & Intelligence Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="text-xs font-medium text-slate-300 hover:text-white px-4 py-2 rounded-xl transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="text-xs font-semibold text-white px-5 py-2.5 rounded-xl gradient-button flex items-center gap-2 shadow-lg shadow-indigo-500/25"
          >
            <span>Launch Platform Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-6 pt-12 pb-20 z-10 flex flex-col items-center text-center">
        
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-6 shadow-glow-blue"
        >
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
          <span>AI-Powered FinTech Solution for Modern Educational Institutions</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl font-outfit"
        >
          Transform School Fee Operations with <br />
          <span className="gradient-text">Predictive AI & Instant Reconciliation</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed"
        >
          Eliminate paper receipts and manual spreadsheets. SmartFee AI unifies dynamic fee setup, multi-channel payment collection (UPI, Cash, Cheque), automated cheque bounce tracking, and AI defaulter forecasting into one dark glassmorphic dashboard.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold text-white gradient-button flex items-center justify-center gap-3 shadow-xl shadow-indigo-500/30"
          >
            <span>Explore Demo Portals (Admin / Accountant / Parent)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Mock Glassmorphism Preview Showcase */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 w-full max-w-5xl glass-panel rounded-2xl p-4 sm:p-6 border border-slate-800 shadow-2xl relative"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <span className="text-xs text-slate-400 ml-2 font-mono">https://smartfee.ai/admin/dashboard</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Live AI Engine Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-6">
            <div className="glass-panel p-4 rounded-xl text-left border-l-4 border-indigo-500">
              <div className="text-xs text-slate-400">Total Collected YTD</div>
              <div className="text-2xl font-bold text-white mt-1">₹42,85,000</div>
              <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +18.4% vs last term
              </div>
            </div>

            <div className="glass-panel p-4 rounded-xl text-left border-l-4 border-purple-500">
              <div className="text-xs text-slate-400">Today's Collections</div>
              <div className="text-2xl font-bold text-white mt-1">₹1,45,000</div>
              <div className="text-[10px] text-indigo-300 mt-1">14 Digital Receipts Issued</div>
            </div>

            <div className="glass-panel p-4 rounded-xl text-left border-l-4 border-amber-500">
              <div className="text-xs text-slate-400">Pending Dues</div>
              <div className="text-2xl font-bold text-amber-400 mt-1">₹8,20,000</div>
              <div className="text-[10px] text-amber-300 mt-1">12 Defaulter Risk Students</div>
            </div>

            <div className="glass-panel p-4 rounded-xl text-left border-l-4 border-cyan-500">
              <div className="text-xs text-slate-400">Cheque Verification</div>
              <div className="text-2xl font-bold text-cyan-400 mt-1">3 Pending</div>
              <div className="text-[10px] text-cyan-300 mt-1">1 Bounced Record Managed</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature Pillars Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 py-16 z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white font-outfit">Core Capabilities of SmartFee AI</h2>
          <p className="text-slate-400 text-sm mt-2">Built explicitly to solve financial chaos in schools</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass-panel p-6 rounded-2xl space-y-4 border border-slate-800 hover:border-indigo-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-outfit">Dynamic Fee Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Create, edit, or remove fee categories dynamically by class or individual student. Manage tuition, transport routes, hostel, examination fees, scholarships, and custom waivers seamlessly.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-4 border border-slate-800 hover:border-purple-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <CheckSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-outfit">Offline Reconciliation Desk</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dedicated workflows for cash counter balancing and cheque lifecycle tracking (Pending deposit, Cleared status, and automated fine application on Bounced cheques).
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-4 border border-slate-800 hover:border-cyan-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-outfit">AI Defaulter Forecast</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Predict non-payment risks before deadlines occur using pattern analysis. Trigger automated gentle SMS and email reminders directly from the system.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-slate-900 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
        <div className="flex items-center gap-2">
          <School className="w-4 h-4 text-indigo-400" />
          <span className="font-semibold text-slate-300">SmartFee AI Platform</span>
          <span>© 2026</span>
        </div>
        <div className="flex gap-6">
          <span onClick={() => navigate('/login')} className="hover:text-white cursor-pointer">Admin Sign In</span>
          <span onClick={() => navigate('/login')} className="hover:text-white cursor-pointer">Accountant Sign In</span>
          <span onClick={() => navigate('/login')} className="hover:text-white cursor-pointer">Parent Portal</span>
        </div>
      </footer>
    </div>
  );
}
