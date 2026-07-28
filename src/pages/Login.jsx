import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldCheck, 
  UserCheck, 
  GraduationCap, 
  Users, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  Sparkles, 
  ArrowRight, 
  Zap, 
  CheckCircle2, 
  School,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState('Admin'); // Admin, Student, Parent
  const [email, setEmail] = useState('admin@smartfee.ai');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [useFirebase, setUseFirebase] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle Role Tab Selection & Quick Autofill
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setErrorMsg('');
    if (role === 'Admin') {
      setEmail('admin@smartfee.ai');
      setPassword('admin123');
    } else if (role === 'Student') {
      setEmail('student@smartfee.ai');
      setPassword('student123');
    } else if (role === 'Parent') {
      setEmail('parent@smartfee.ai');
      setPassword('parent123');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please provide both email and password');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      await login(email, password, selectedRole, useFirebase);
      // Route based on role
      if (selectedRole === 'Admin') {
        navigate('/admin/dashboard');
      } else if (selectedRole === 'Student') {
        navigate('/student/portal');
      } else {
        navigate('/parent/portal');
      }
    } catch (err) {
      setErrorMsg('Invalid login credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col justify-between relative overflow-hidden selection:bg-indigo-500 selection:text-white">
      {/* Dynamic Background Glow Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-[30%] right-[20%] w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Header Bar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10">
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
            <p className="text-xs text-slate-400 hidden sm:block">Financial Intelligence Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
            <Database className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Backend Mode: <strong className="text-indigo-400">{useFirebase ? 'Firebase Auth Live' : 'Smart Demo Mode'}</strong></span>
          </div>
          <button
            type="button"
            onClick={() => setUseFirebase(!useFirebase)}
            className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 transition-all hover:bg-slate-800/50"
          >
            Switch to {useFirebase ? 'Demo Auth' : 'Firebase Auth'}
          </button>
        </div>
      </header>

      {/* Main Login Body */}
      <main className="w-full max-w-7xl mx-auto px-4 py-8 flex-1 flex items-center justify-center z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full max-w-5xl">
          
          {/* Left Column: Visual Banner & Value Props */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-left hidden lg:block pr-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
              <span>Next-Gen AI School Fintech</span>
            </div>

            <h1 className="text-4xl xl:text-5xl font-extrabold text-white tracking-tight leading-tight font-outfit">
              Unified School Fee <br />
              <span className="gradient-text">Management Portal</span>
            </h1>

            <p className="text-slate-400 text-base leading-relaxed">
              Automate dynamic fee structures, offline cash & cheque reconciliations, instant UPI digital receipts, and predictive AI defaulter analytics.
            </p>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="glass-panel p-4 rounded-xl space-y-1.5 border-l-2 border-l-indigo-500">
                <Zap className="w-5 h-5 text-indigo-400" />
                <h4 className="font-semibold text-white text-sm">Instant UPI Receipts</h4>
                <p className="text-xs text-slate-400">Zero-lag payment records with auto-generated PDF receipts.</p>
              </div>

              <div className="glass-panel p-4 rounded-xl space-y-1.5 border-l-2 border-l-purple-500">
                <ShieldCheck className="w-5 h-5 text-purple-400" />
                <h4 className="font-semibold text-white text-sm">Cheque Verification</h4>
                <p className="text-xs text-slate-400">Track pending, cleared, and bounced cheque workflows.</p>
              </div>

              <div className="glass-panel p-4 rounded-xl space-y-1.5 border-l-2 border-l-cyan-500">
                <UserCheck className="w-5 h-5 text-cyan-400" />
                <h4 className="font-semibold text-white text-sm">AI Defaulter Forecast</h4>
                <p className="text-xs text-slate-400">Predict latencies using smart pattern intelligence.</p>
              </div>

              <div className="glass-panel p-4 rounded-xl space-y-1.5 border-l-2 border-l-emerald-500">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h4 className="font-semibold text-white text-sm">Role-Based Access</h4>
                <p className="text-xs text-slate-400">Tailored views for Admins, Students, and Parents.</p>
              </div>
            </div>

            {/* Security Footer Note */}
            <div className="flex items-center gap-3 pt-2 text-xs text-slate-400">
              <Lock className="w-4 h-4 text-indigo-400" />
              <span>256-bit SSL Encrypted & Firebase Auth Guarded</span>
            </div>
          </motion.div>

          {/* Right Column: Role Switcher & Glassmorphic Login Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 w-full"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8 relative border border-slate-800 shadow-2xl backdrop-blur-xl">
              
              {/* Role Selection Tabs */}
              <div className="space-y-3 mb-6">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Select User Portal Role
                </label>
                
                <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-900/80 rounded-xl border border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleRoleSelect('Admin')}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all ${
                      selectedRole === 'Admin' 
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Admin</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRoleSelect('Student')}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all ${
                      selectedRole === 'Student' 
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Student</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRoleSelect('Parent')}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all ${
                      selectedRole === 'Parent' 
                        ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/25' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    <span>Parent</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Persona Welcome Header */}
              <div className="mb-6 pb-4 border-b border-slate-800/80 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white font-outfit">
                    {selectedRole === 'Admin' && 'Administrator Sign In'}
                    {selectedRole === 'Student' && 'Student Portal Sign In'}
                    {selectedRole === 'Parent' && 'Parent Portal Sign In'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {selectedRole === 'Admin' && 'Access full fee engine, analytics & system controls'}
                    {selectedRole === 'Accountant' && 'Process cash, cheque reconciliations & counter collections'}
                    {selectedRole === 'Parent' && 'View fee dues, online payments & download receipts'}
                  </p>
                </div>
                
                <div className="hidden sm:block text-right">
                  <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
                    1-Click Demo Ready
                  </span>
                </div>
              </div>

              {/* Error Alert */}
              <AnimatePresence>
                {errorMsg && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2"
                  >
                    <span className="font-bold">Error:</span> {errorMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Authorized Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="user@smartfee.ai"
                      className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm placeholder:text-slate-500 focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-medium text-slate-300">
                      Security Password
                    </label>
                    <button
                      type="button"
                      onClick={() => alert("Demo Password Reset: Use default passwords or click Quick Demo buttons.")}
                      className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="glass-input w-full pl-10 pr-10 py-2.5 rounded-xl text-sm placeholder:text-slate-500 focus:ring-1 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Auth mode */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-950"
                    />
                    <span>Remember session</span>
                  </label>

                  <span className="text-slate-500 text-[11px]">
                    Role: <strong className="text-indigo-300">{selectedRole}</strong>
                  </span>
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 rounded-xl font-semibold text-sm text-white gradient-button flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 mt-2"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Enter {selectedRole} Portal</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Quick Persona Autofill Footer Bar */}
              <div className="mt-6 pt-5 border-t border-slate-800/80">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Quick Hackathon Demo Sign-In:
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleRoleSelect('Admin')}
                    className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-left transition-all group"
                  >
                    <div className="text-[11px] font-bold text-slate-200 group-hover:text-indigo-400 flex items-center justify-between">
                      <span>Admin</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">Dr. Rajesh</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRoleSelect('Accountant')}
                    className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-left transition-all group"
                  >
                    <div className="text-[11px] font-bold text-slate-200 group-hover:text-purple-400 flex items-center justify-between">
                      <span>Accountant</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">Priya Verma</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRoleSelect('Parent')}
                    className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-left transition-all group"
                  >
                    <div className="text-[11px] font-bold text-slate-200 group-hover:text-cyan-400 flex items-center justify-between">
                      <span>Parent</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">V. Malhotra</div>
                  </button>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-4 text-center text-xs text-slate-400 border-t border-slate-900/80 z-10 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p>© 2026 SmartFee AI. All Rights Reserved. Designed for Modern Educational Institutions.</p>
        <div className="flex gap-4">
          <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
          <span className="hover:text-slate-300 cursor-pointer">Firebase Docs</span>
        </div>
      </footer>
    </div>
  );
}
