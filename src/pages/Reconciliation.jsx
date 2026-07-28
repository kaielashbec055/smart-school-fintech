import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  CheckSquare, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Building2, 
  FileCheck, 
  AlertTriangle, 
  DollarSign, 
  Search, 
  ArrowUpRight,
  Filter,
  Layers,
  Sparkles,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Reconciliation() {
  const { cheques, updateChequeStatus, transactions } = useAuth();
  
  const [activeTab, setActiveTab] = useState('Pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [bounceModalCheque, setBounceModalCheque] = useState(null);
  const [bounceReason, setBounceReason] = useState('Insufficient Funds');

  // Stats calculation
  const pendingCheques = cheques.filter(c => c.status === 'Pending');
  const clearedCheques = cheques.filter(c => c.status === 'Cleared');
  const bouncedCheques = cheques.filter(c => c.status === 'Bounced');

  const pendingAmount = pendingCheques.reduce((sum, c) => sum + c.amount, 0);
  const clearedAmount = clearedCheques.reduce((sum, c) => sum + c.amount, 0);

  const cashTransactions = transactions.filter(t => t.method === 'Cash' && t.status === 'Success');
  const totalCashCollected = cashTransactions.reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const filteredCheques = cheques.filter(c => {
    const matchesTab = activeTab === 'All' || c.status === activeTab;
    const matchesSearch = 
      c.chequeNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.bankName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleClear = (id) => {
    updateChequeStatus(id, 'Cleared', 'Verified by Bank Clearer');
  };

  const handleConfirmBounce = () => {
    if (bounceModalCheque) {
      updateChequeStatus(bounceModalCheque.id, 'Bounced', bounceReason);
      setBounceModalCheque(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner & Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/30">
              <CheckSquare className="w-3.5 h-3.5 text-cyan-400" />
              <span>Offline Ledger Reconciliation</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
              Cash & Cheque Reconciliation Desk
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
              Verify counter cash collections, perform batch bank deposit slips, clear incoming cheques, and trigger automated AI bounce penalties.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => alert(`Bank Deposit Slip Generated for ₹${pendingAmount.toLocaleString()} pending cheques.`)}
              className="py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Generate Bank Pay-in Slip</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 bg-slate-900/50">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Cash in Drawer</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-2 font-outfit">₹{totalCashCollected.toLocaleString()}</p>
          <span className="text-[11px] text-slate-500 mt-1 inline-block">Counter physical cash tally</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-amber-300">Pending Cheques</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-200 mt-2 font-outfit">₹{pendingAmount.toLocaleString()}</p>
          <span className="text-[11px] text-amber-400/70 mt-1 inline-block">{pendingCheques.length} cheques awaiting clearance</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-emerald-300">Cleared Cheques</span>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-emerald-200 mt-2 font-outfit">₹{clearedAmount.toLocaleString()}</p>
          <span className="text-[11px] text-emerald-400/70 mt-1 inline-block">{clearedCheques.length} successfully credited</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-red-500/20 bg-red-500/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-red-300">Bounced Cheques</span>
            <div className="p-2 rounded-xl bg-red-500/20 text-red-400">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-red-200 mt-2 font-outfit">{bouncedCheques.length}</p>
          <span className="text-[11px] text-red-400/70 mt-1 inline-block">AI Defaulter score updated</span>
        </div>
      </div>

      {/* Cheque Verification & Reconciliation Desk */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          
          {/* Tabs */}
          <div className="flex items-center gap-2 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
            {['Pending', 'Cleared', 'Bounced', 'All'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === tab 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab}
                {tab === 'Pending' && pendingCheques.length > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-amber-500 text-black text-[10px] font-bold">
                    {pendingCheques.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search cheque #, bank, or student..."
              className="glass-input w-full pl-9 pr-3 py-1.5 text-xs rounded-xl"
            />
          </div>
        </div>

        {/* Table of Cheques */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">Cheque Ref & Bank</th>
                <th className="py-3 px-4">Student Info</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Dates (Deposit / Clear)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Reconcile Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredCheques.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No cheques found matching "{activeTab}" filter.
                  </td>
                </tr>
              ) : (
                filteredCheques.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-white font-mono">{c.chequeNo}</div>
                          <div className="text-[11px] text-slate-400">{c.bankName}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-200">{c.studentName}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{c.studentId}</div>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-indigo-300 font-outfit text-sm">
                      ₹{c.amount.toLocaleString()}
                    </td>

                    <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                      <div>Dep: {c.depositDate}</div>
                      <div className="text-slate-500">Due: {c.clearanceDate}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        c.status === 'Cleared'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : c.status === 'Bounced'
                          ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {c.status === 'Cleared' && <CheckCircle2 className="w-3 h-3" />}
                        {c.status === 'Bounced' && <XCircle className="w-3 h-3" />}
                        {c.status === 'Pending' && <Clock className="w-3 h-3 animate-spin-slow" />}
                        {c.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      {c.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleClear(c.id)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white transition-all text-xs font-semibold flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Verify & Clear</span>
                          </button>

                          <button
                            onClick={() => setBounceModalCheque(c)}
                            className="px-2.5 py-1 rounded-lg bg-red-600/20 text-red-300 border border-red-500/30 hover:bg-red-600 hover:text-white transition-all text-xs font-semibold flex items-center gap-1"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Bounce</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-500 italic">
                          {c.remarks || 'Reconciled'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cheque Bounce Confirmation Modal */}
      <AnimatePresence>
        {bounceModalCheque && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-[#0d1322] border border-red-500/30 rounded-3xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center gap-3 text-red-400">
                <div className="p-2 rounded-xl bg-red-500/20 border border-red-500/30">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white font-outfit">Record Cheque Bounce</h3>
                  <p className="text-xs text-slate-400">Apply bounce penalty & trigger AI risk escalation</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Cheque #:</span>
                  <span className="font-mono text-white font-bold">{bounceModalCheque.chequeNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Student:</span>
                  <span className="text-white font-semibold">{bounceModalCheque.studentName} ({bounceModalCheque.studentId})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Amount:</span>
                  <span className="text-indigo-300 font-bold">₹{bounceModalCheque.amount.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Bounce Reason / Bank Return Code</label>
                <select
                  value={bounceReason}
                  onChange={(e) => setBounceReason(e.target.value)}
                  className="glass-input w-full p-2.5 rounded-xl text-xs"
                >
                  <option value="Insufficient Funds (Code 01)">Insufficient Funds (Code 01)</option>
                  <option value="Signature Mismatch (Code 04)">Signature Mismatch (Code 04)</option>
                  <option value="Stale / Post-dated Cheque (Code 12)">Stale / Post-dated Cheque (Code 12)</option>
                  <option value="Account Closed (Code 15)">Account Closed (Code 15)</option>
                  <option value="Stop Payment Request (Code 20)">Stop Payment Request (Code 20)</option>
                </select>
              </div>

              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-[11px] text-red-300">
                ⚠️ Bouncing this cheque will automatically update the student's AI Defaulter Risk to <strong>High</strong> and append a ₹500 bounce administrative penalty.
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setBounceModalCheque(null)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmBounce}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/30 transition-all"
                >
                  Confirm Cheque Bounce
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
