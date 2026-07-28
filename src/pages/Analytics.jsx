import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  TrendingUp, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  ArrowRight, 
  Send
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export default function Analytics() {
  const { students, aiInsights } = useAuth();

  const defaulters = students.filter(s => s.pendingFee > 0);

  const forecastData = [
    { week: 'Week 1', predictedCollection: 320000, actual: 310000 },
    { week: 'Week 2', predictedCollection: 480000, actual: 495000 },
    { week: 'Week 3', predictedCollection: 620000, actual: 580000 },
    { week: 'Week 4', predictedCollection: 850000, actual: 820000 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
            <span>SmartFee AI Predictive Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">AI Defaulter & Financial Intelligence</h1>
          <p className="text-xs text-slate-400">Automated collection pattern analysis, defaulter forecasting, and smart recommendations</p>
        </div>
      </div>

      {/* AI Recommendation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsights.map((insight) => (
          <div key={insight.id} className="glass-panel p-5 rounded-2xl border border-indigo-500/30 space-y-3 relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-outfit">{insight.title}</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{insight.description}</p>
            </div>
            <button 
              onClick={() => alert(`AI Action Triggered: ${insight.actionLabel}`)}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-white gradient-button flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{insight.actionLabel}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Defaulters Risk List */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white font-outfit flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-400" />
          <span>AI Defaulter Forecast Risk Standings</span>
        </h3>

        <div className="space-y-3">
          {defaulters.map((st) => (
            <div key={st.id} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={st.avatar} alt={st.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                <div>
                  <h4 className="text-xs font-bold text-white">{st.name} ({st.class})</h4>
                  <p className="text-[10px] text-slate-400">Parent: {st.parentName} • {st.parentPhone}</p>
                  <p className="text-[10px] text-indigo-300 mt-0.5">
                    Factors: {(st.riskFactors || []).join(' | ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <div className="text-right">
                  <div className="text-xs font-bold text-amber-400">₹{st.pendingFee.toLocaleString()} Overdue</div>
                  <div className="text-[10px] text-slate-400">Risk Score: {st.riskScore}/100</div>
                </div>

                <button
                  onClick={() => alert(`Auto Reminder Sent to ${st.parentEmail}`)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  Send Auto Reminder
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
