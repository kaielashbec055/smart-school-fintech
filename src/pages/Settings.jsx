import React, { useState } from 'react';
import { Settings, ShieldCheck, Database, CreditCard, Bell, Save } from 'lucide-react';

export default function PlatformSettings() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">Platform & Gateway Settings</h1>
        <p className="text-xs text-slate-400">Configure school branding, Firebase Auth, and Razorpay UPI keys</p>
      </div>

      {saved && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          ✓ Configuration settings saved successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* School Profile */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white font-outfit flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-400" />
            <span>School Institution Info</span>
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1">School Name</label>
              <input type="text" defaultValue="Greenwood International School" className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1">Affiliation Code</label>
              <input type="text" defaultValue="CBSE/AFF/2026/8812" className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs" />
            </div>
          </div>
        </div>

        {/* Firebase Config */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white font-outfit flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-400" />
            <span>Firebase Cloud Integration</span>
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1">Firebase API Key</label>
              <input type="password" defaultValue="AIzaSyA8891029310293019203" className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-mono" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1">Firestore Database URL</label>
              <input type="text" defaultValue="smartfee-ai-prod.firebaseio.com" className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-mono" />
            </div>
          </div>
        </div>

        {/* Razorpay Config */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white font-outfit flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-purple-400" />
            <span>Razorpay UPI Payment Gateway</span>
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1">Razorpay Key ID</label>
              <input type="text" defaultValue="rzp_live_88192039102" className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-mono" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1">Merchant VPA</label>
              <input type="text" defaultValue="greenwood@icici.upi" className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs" />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl text-xs font-semibold text-white gradient-button flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
        >
          <Save className="w-4 h-4" />
          <span>Save All Platform Settings</span>
        </button>
      </form>
    </div>
  );
}
