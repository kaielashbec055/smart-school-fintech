import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Settings, 
  School, 
  ShieldCheck, 
  CreditCard, 
  Sliders, 
  Save, 
  Users, 
  Check, 
  Key,
  Globe,
  Database,
  CloudUpload,
  Loader2
} from 'lucide-react';

export default function SystemSettings() {
  const { user, login, seedAllDummyDataToFirestore, isSeeding } = useAuth();

  const [schoolName, setSchoolName] = useState('Greenwood International School');
  const [academicYear, setAcademicYear] = useState('2026-2027');
  const [lateFeeFine, setLateFeeFine] = useState(50);
  const [graceDays, setGraceDays] = useState(7);
  const [chequeBouncePenalty, setChequeBouncePenalty] = useState(500);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [seedBannerMsg, setSeedBannerMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSwitchPersona = (role) => {
    login(`${role.toLowerCase()}@greenwood.edu`, 'password123', role);
  };

  const handleSeedDatabase = async () => {
    const res = await seedAllDummyDataToFirestore();
    if (res.success) {
      setSeedBannerMsg('All dummy dataset successfully written to your Firebase Firestore database!');
      setTimeout(() => setSeedBannerMsg(''), 5000);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 border border-slate-800 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/20">
            <Settings className="w-3.5 h-3.5" />
            <span>Platform Configuration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
            System Settings & Controls
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure academic terms, late fee grace periods, fine rules, and Firebase database seeding.
          </p>
        </div>

        <button
          onClick={handleSeedDatabase}
          disabled={isSeeding}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all"
        >
          {isSeeding ? (
            <Loader2 className="w-4 h-4 animate-spin text-white" />
          ) : (
            <CloudUpload className="w-4 h-4 text-emerald-300" />
          )}
          <span>{isSeeding ? 'Writing to Firebase...' : 'Seed All Dummy Data to Firebase'}</span>
        </button>
      </div>

      {seedBannerMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{seedBannerMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings Form */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-slate-800 bg-[#0d1322]/80 space-y-6">
          <form onSubmit={handleSave} className="space-y-6">
            
            {/* School Info Block */}
            <div className="space-y-4">
              <h3 className="font-extrabold text-base text-white font-outfit flex items-center gap-2 border-b border-slate-800 pb-2">
                <School className="w-5 h-5 text-indigo-400" />
                <span>School Profile & Academic Terms</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">School Name</label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="glass-input w-full p-2.5 rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Active Academic Session</label>
                  <input
                    type="text"
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="glass-input w-full p-2.5 rounded-xl font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Fine & Penalty Engine Rules */}
            <div className="space-y-4">
              <h3 className="font-extrabold text-base text-white font-outfit flex items-center gap-2 border-b border-slate-800 pb-2">
                <Sliders className="w-5 h-5 text-indigo-400" />
                <span>Automated Late Fee & Penalty Rules</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Late Fine Per Day (₹)</label>
                  <input
                    type="number"
                    value={lateFeeFine}
                    onChange={(e) => setLateFeeFine(Number(e.target.value))}
                    className="glass-input w-full p-2.5 rounded-xl font-outfit font-bold text-amber-300"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Grace Period (Days)</label>
                  <input
                    type="number"
                    value={graceDays}
                    onChange={(e) => setGraceDays(Number(e.target.value))}
                    className="glass-input w-full p-2.5 rounded-xl font-outfit font-bold text-indigo-300"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Cheque Bounce Fine (₹)</label>
                  <input
                    type="number"
                    value={chequeBouncePenalty}
                    onChange={(e) => setChequeBouncePenalty(Number(e.target.value))}
                    className="glass-input w-full p-2.5 rounded-xl font-outfit font-bold text-red-300"
                  />
                </div>
              </div>
            </div>

            {/* Firebase Database Credentials */}
            <div className="space-y-4">
              <h3 className="font-extrabold text-base text-white font-outfit flex items-center gap-2 border-b border-slate-800 pb-2">
                <Database className="w-5 h-5 text-indigo-400" />
                <span>Firebase Cloud Database Credentials</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Project ID</label>
                  <input
                    type="text"
                    defaultValue="school-ba3ce"
                    className="glass-input w-full p-2.5 rounded-xl font-mono text-emerald-400"
                    disabled
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Auth Domain</label>
                  <input
                    type="text"
                    defaultValue="school-ba3ce.firebaseapp.com"
                    className="glass-input w-full p-2.5 rounded-xl font-mono text-cyan-300"
                    disabled
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                type="submit"
                className="py-2.5 px-6 rounded-xl font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save System Rules</span>
              </button>

              {savedSuccess && (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 animate-pulse">
                  <Check className="w-4 h-4" />
                  Settings saved successfully!
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Role Persona Switcher Card */}
        <div className="glass-card p-6 rounded-3xl border border-slate-800 bg-[#0d1322]/80 space-y-4 h-fit">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Users className="w-5 h-5 text-indigo-400" />
            <h3 className="font-extrabold text-base text-white font-outfit">Quick Persona Switcher</h3>
          </div>

          <p className="text-xs text-slate-400">
            Switch between user roles instantly to evaluate role-tailored navigation & dashboard interfaces:
          </p>

          <div className="space-y-3 pt-2">
            {[
              { role: 'Admin', name: 'Dr. Evelyn Reed', title: 'Executive School Director', active: user?.role === 'Admin' },
              { role: 'Accountant', name: 'Rajesh Sharma', title: 'Chief Accountant & Counter Ops', active: user?.role === 'Accountant' },
              { role: 'Parent', name: 'Sunita Malhotra', title: 'Parent of Aarav Malhotra', active: user?.role === 'Parent' }
            ].map((p) => (
              <div 
                key={p.role} 
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                  p.active 
                    ? 'bg-indigo-600/20 border-indigo-500/40 shadow-lg shadow-indigo-500/10' 
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>{p.name}</span>
                    {p.active && <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-indigo-500 text-white">ACTIVE</span>}
                  </div>
                  <div className="text-[10px] text-indigo-300 font-medium">{p.role} Portal</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{p.title}</div>
                </div>

                {!p.active && (
                  <button
                    onClick={() => handleSwitchPersona(p.role)}
                    className="px-3 py-1.5 rounded-xl text-[11px] font-semibold text-white bg-slate-800 hover:bg-indigo-600 transition-colors"
                  >
                    Switch
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
