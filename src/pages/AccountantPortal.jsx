import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  CreditCard, 
  DollarSign, 
  FileCheck, 
  Receipt, 
  Users, 
  CheckSquare, 
  PlusCircle,
  ArrowRight
} from 'lucide-react';

export default function AccountantPortal() {
  const { user, transactions, cheques, students } = useAuth();
  const navigate = useNavigate();

  const pendingChequesCount = cheques.filter(c => c.status === 'Pending').length;
  const todayTxns = transactions.slice(0, 5);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-400">Accountant Desk</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit mt-1">
            Welcome, {user?.name || 'Priya Verma'}
          </h1>
          <p className="text-xs text-slate-400">Counter collection management & offline reconciliation portal</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/collection')}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white gradient-button flex items-center gap-2 shadow-lg shadow-indigo-500/20"
          >
            <CreditCard className="w-4 h-4" />
            <span>Counter Fee Collection</span>
          </button>
        </div>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <div 
          onClick={() => navigate('/collection')}
          className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/40 cursor-pointer space-y-3 glass-panel-hover"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">
            <CreditCard className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white font-outfit">Collect Student Fee</h3>
          <p className="text-xs text-slate-400">Accept Cash, Cheque, or UPI at the counter & issue digital receipts.</p>
        </div>

        <div 
          onClick={() => navigate('/reconciliation')}
          className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-purple-500/40 cursor-pointer space-y-3 glass-panel-hover"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold relative">
            <FileCheck className="w-5 h-5" />
            {pendingChequesCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] flex items-center justify-center">
                {pendingChequesCount}
              </span>
            )}
          </div>
          <h3 className="text-base font-bold text-white font-outfit">Cheque Reconciliation</h3>
          <p className="text-xs text-slate-400">{pendingChequesCount} pending cheques awaiting bank realization.</p>
        </div>

        <div 
          onClick={() => navigate('/reconciliation')}
          className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 cursor-pointer space-y-3 glass-panel-hover"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
            <CheckSquare className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white font-outfit">Daily Cash Verification</h3>
          <p className="text-xs text-slate-400">Match physical counter cash with system entries at end of day.</p>
        </div>

      </div>

      {/* Today's Transactions Log */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white font-outfit">Counter Collections Stream</h3>
          <button 
            onClick={() => navigate('/transactions')}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            Full Ledger →
          </button>
        </div>

        <div className="space-y-2.5">
          {todayTxns.map((t) => (
            <div key={t.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-white">{t.studentName} ({t.class})</span>
                <p className="text-[10px] text-slate-400">{t.id} • Mode: {t.method}</p>
              </div>
              <div className="text-right font-extrabold text-white font-outfit">
                ₹{Number(t.amount).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
