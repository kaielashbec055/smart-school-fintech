import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  ShieldAlert, 
  Send, 
  Zap, 
  BrainCircuit, 
  MessageSquare, 
  CheckCircle,
  Users,
  Copy,
  Check
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';

export default function AiAnalytics() {
  const { students, aiInsights } = useAuth();

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [customReminder, setCustomReminder] = useState('');

  const highRiskList = students.filter(s => s.aiDefaulterRisk === 'High' || s.pendingFee > 30000);
  const mediumRiskList = students.filter(s => s.aiDefaulterRisk === 'Medium');
  const lowRiskList = students.filter(s => s.aiDefaulterRisk === 'Low' || !s.aiDefaulterRisk);

  // Charts Data
  const riskDistributionData = [
    { name: 'High Risk', count: highRiskList.length, color: '#ef4444' },
    { name: 'Medium Risk', count: mediumRiskList.length, color: '#f59e0b' },
    { name: 'Low Risk', count: lowRiskList.length, color: '#10b981' }
  ];

  const recoveryTrendData = [
    { month: 'Apr', projected: 450000, recovered: 420000 },
    { month: 'May', projected: 520000, recovered: 490000 },
    { month: 'Jun', projected: 610000, recovered: 580000 },
    { month: 'Jul', projected: 680000, recovered: 610000 },
    { month: 'Aug (FC)', projected: 750000, recovered: 350000 }
  ];

  const generateReminderText = (student) => {
    return `Dear Parent, Greenwood Intl. School AI billing engine notes pending fee of ₹${student.pendingFee.toLocaleString()} for ${student.name} (${student.class}). Avoid late fee penalty by paying online securely via UPI/Card: https://smartfee.ai/pay/${student.id}`;
  };

  const handleOpenReminder = (student) => {
    setSelectedStudent(student);
    setCustomReminder(generateReminderText(student));
    setCopiedMessage(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(customReminder);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/30">
              <BrainCircuit className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>AI Neural Risk Analytics Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
              AI Defaulter Forecast & Financial Intelligence
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
              Predictive risk scoring, automated parent recovery communications, and cashflow velocity forecasting.
            </p>
          </div>
        </div>
      </div>

      {/* Insights Cards Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsights?.map((insight, idx) => (
          <div key={idx} className="glass-card p-5 rounded-2xl border border-indigo-500/20 bg-slate-900/60 flex flex-col justify-between space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">{insight.title}</h4>
            </div>
            <p className="text-xs text-slate-300">{insight.description}</p>
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
              <span className="text-indigo-400 font-semibold">{insight.actionLabel}</span>
              <span className="text-slate-500">{insight.type}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Distribution Chart */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
          <h3 className="font-extrabold text-base text-white font-outfit flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <span>AI Defaulter Risk Distribution</span>
          </h3>

          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs">
            {riskDistributionData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                <span className="text-slate-300 font-semibold">{item.name} ({item.count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Collection & Projected Recovery Trend */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
          <h3 className="font-extrabold text-base text-white font-outfit flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
            <span>Projected vs Realized Recovery Velocity</span>
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={recoveryTrendData}>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(val) => `₹${val.toLocaleString()}`}
                />
                <Bar dataKey="projected" fill="#4f46e5" radius={[6, 6, 0, 0]} name="Projected Target" />
                <Bar dataKey="recovered" fill="#06b6d4" radius={[6, 6, 0, 0]} name="Realized Fee" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* High Risk Defaulter Watchlist & Action Dispatch */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="font-extrabold text-base text-white font-outfit flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <span>AI High-Risk Defaulter Watchlist ({highRiskList.length})</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Students flagged by neural model for payment delay probability &gt; 80%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {highRiskList.map((st) => (
            <div key={st.id} className="p-4 rounded-2xl bg-slate-900/90 border border-red-500/20 hover:border-red-500/40 transition-all space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img src={st.avatar} alt={st.name} className="w-10 h-10 rounded-full object-cover border border-red-500/40" />
                  <div>
                    <h4 className="text-sm font-bold text-white">{st.name}</h4>
                    <span className="text-[11px] text-slate-400">{st.id} • Class {st.class}</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-red-500/20 text-red-400 border border-red-500/30">
                  Risk Score: {st.riskScore || 85}%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <div>
                  <span className="text-slate-500 block text-[10px]">Pending Dues</span>
                  <span className="font-bold text-amber-300 font-outfit">₹{st.pendingFee.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Parent Contact</span>
                  <span className="text-slate-300 font-mono">{st.parentPhone || '+91 9876543210'}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-semibold text-slate-400">AI Identified Drivers:</span>
                <div className="flex flex-wrap gap-1">
                  {(st.riskFactors || ['Overdue > 45 days', 'Past cheque bounce']).map((factor, fIdx) => (
                    <span key={fIdx} className="px-2 py-0.5 rounded bg-red-500/10 text-red-300 text-[10px]">
                      • {factor}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleOpenReminder(st)}
                className="w-full py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20"
              >
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                <span>Generate Smart AI WhatsApp/SMS Reminder</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Reminder Dispatch Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-lg bg-[#0d1322] border border-indigo-500/30 rounded-3xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white font-outfit">AI Reminder Dispatcher</h3>
                <p className="text-xs text-slate-400">Pre-built personalized notice for {selectedStudent.name}</p>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Generated Message Copy</label>
              <textarea
                value={customReminder}
                onChange={(e) => setCustomReminder(e.target.value)}
                rows={4}
                className="glass-input w-full p-3 rounded-xl text-xs leading-relaxed text-slate-200"
              ></textarea>
            </div>

            <div className="flex items-center justify-between text-xs pt-2">
              <button
                onClick={handleCopy}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1.5 transition-colors font-medium"
              >
                {copiedMessage ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-indigo-400" />}
                <span>{copiedMessage ? 'Copied to Clipboard!' : 'Copy Text'}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:bg-slate-800"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    alert(`AI Reminder dispatched via WhatsApp API to ${selectedStudent.parentPhone || '+91 9876543210'}`);
                    setSelectedStudent(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center gap-1.5 shadow-lg shadow-emerald-600/30"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
