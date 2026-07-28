import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  TrendingUp, 
  DollarSign, 
  Clock, 
  AlertTriangle, 
  Users, 
  CreditCard, 
  Layers, 
  CheckSquare, 
  ArrowUpRight, 
  Sparkles, 
  ShieldAlert, 
  FileSpreadsheet, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar 
} from 'recharts';

export default function AdminDashboard() {
  const { students, transactions, cheques, feeCategories, aiInsights } = useAuth();
  const navigate = useNavigate();

  // Calculations
  const totalStudents = students.length;
  const totalPaidRevenue = students.reduce((acc, s) => acc + Number(s.paidFee || 0), 0);
  const totalPendingFee = students.reduce((acc, s) => acc + Number(s.pendingFee || 0), 0);
  const highRiskDefaulters = students.filter(s => s.aiDefaulterRisk === 'High');
  const todayTransactions = transactions.filter(t => t.date.includes('2026-07-28') || t.date.includes('AM') || t.date.includes('PM'));
  const todayCollectionAmount = todayTransactions.reduce((acc, t) => acc + Number(t.amount || 0), 0);

  // Recharts Monthly Revenue Trend Data
  const monthlyRevenueData = [
    { month: 'Jan', revenue: 420000, target: 400000 },
    { month: 'Feb', revenue: 580000, target: 500000 },
    { month: 'Mar', revenue: 650000, target: 600000 },
    { month: 'Apr', revenue: 780000, target: 700000 },
    { month: 'May', revenue: 520000, target: 600000 },
    { month: 'Jun', revenue: 890000, target: 800000 },
    { month: 'Jul', revenue: 950000, target: 850000 },
  ];

  // Recharts Fee Category Breakdown Data
  const categoryData = [
    { name: 'Tuition Fee', value: 65, color: '#6366f1' },
    { name: 'Transport Fee', value: 15, color: '#8b5cf6' },
    { name: 'Hostel & Mess', value: 12, color: '#22d3ee' },
    { name: 'Library & Exam', value: 8, color: '#10b981' },
  ];

  // Class Collection Comparison
  const classCollectionData = [
    { name: 'Class 10-A', paid: 150000, pending: 20000 },
    { name: 'Class 10-B', paid: 30000, pending: 62000 },
    { name: 'Class 9-A', paid: 118000, pending: 38000 },
    { name: 'Class 9-B', paid: 140000, pending: 15000 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Welcome Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
            <span>AI Financial Intelligence Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
            School Financial Overview & Fee Analytics
          </h1>
          <p className="text-xs text-slate-400">
            Real-time fee tracking, automated reconciliation, and predictive risk monitoring for Greenwood International.
          </p>
        </div>

        <div className="flex items-center gap-3 z-10">
          <button
            onClick={() => navigate('/collection')}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white gradient-button shadow-lg shadow-indigo-500/20 flex items-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            <span>New Fee Collection</span>
          </button>
          <button
            onClick={() => navigate('/reports')}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export Financial Report</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Revenue Card */}
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-indigo-500 space-y-3 glass-panel-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Total Collected YTD</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-white font-outfit">₹{totalPaidRevenue.toLocaleString()}</h3>
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> +14.2% higher than target
            </p>
          </div>
        </div>

        {/* Today Collection Card */}
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-purple-500 space-y-3 glass-panel-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Today's Collections</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-white font-outfit">₹{todayCollectionAmount.toLocaleString()}</h3>
            <p className="text-[11px] text-indigo-300 mt-1">
              {todayTransactions.length} receipts generated today
            </p>
          </div>
        </div>

        {/* Pending Fee Dues Card */}
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-amber-500 space-y-3 glass-panel-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Total Pending Dues</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-amber-400 font-outfit">₹{totalPendingFee.toLocaleString()}</h3>
            <p className="text-[11px] text-amber-300 mt-1">
              Across {students.filter(s => s.pendingFee > 0).length} student accounts
            </p>
          </div>
        </div>

        {/* Defaulter Risk Count */}
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-red-500 space-y-3 glass-panel-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">High Risk Defaulters</span>
            <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-red-400 font-outfit">{highRiskDefaulters.length} Students</h3>
            <p className="text-[11px] text-slate-400 mt-1">
              Flagged by AI Defaulter Predictor
            </p>
          </div>
        </div>

      </div>

      {/* AI Smart Insights Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsights.map((insight) => (
          <div key={insight.id} className="glass-panel p-4 rounded-xl border border-slate-800 flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <h4 className="text-xs font-bold text-white">{insight.title}</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{insight.description}</p>
              <button 
                onClick={() => navigate('/analytics')}
                className="mt-2 text-[10px] font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                <span>{insight.actionLabel}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recharts Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Monthly Revenue Trend Area Chart */}
        <div className="lg:col-span-8 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white font-outfit">Monthly Revenue vs Target Trend</h3>
              <p className="text-xs text-slate-400">Comparison of actual fee realisations vs monthly target</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5 text-indigo-400">
                <span className="w-3 h-3 rounded-full bg-indigo-500"></span> Actual Revenue
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-3 rounded-full bg-slate-600"></span> Target
              </div>
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d1322', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }} 
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Fee Category Donut Chart */}
        <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white font-outfit">Revenue by Fee Category</h3>
            <p className="text-xs text-slate-400">Distribution across major fee structures</p>
          </div>

          <div className="h-56 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d1322', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px' }} 
                  formatter={(val) => [`${val}%`, 'Share']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-white font-outfit">100%</span>
              <span className="text-[10px] text-slate-400">Categorized</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                <span className="text-slate-300 truncate">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lower Section: Class-Wise Collection & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Class Wise Collection Bar Chart */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white font-outfit">Class-Wise Fee Collection Status</h3>
              <p className="text-xs text-slate-400">Paid vs Pending breakdown across classes</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classCollectionData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d1322', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="paid" fill="#6366f1" radius={[4, 4, 0, 0]} name="Paid Fee" />
                <Bar dataKey="pending" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Pending Fee" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions Ledger */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white font-outfit">Recent Fee Transactions</h3>
              <p className="text-xs text-slate-400">Live payment audit stream</p>
            </div>
            <button 
              onClick={() => navigate('/transactions')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              View Full Ledger →
            </button>
          </div>

          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {transactions.slice(0, 4).map((txn) => (
              <div key={txn.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between hover:bg-slate-800/40 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
                    {txn.method.substring(0, 3)}
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-white">{txn.studentName}</h5>
                    <p className="text-[10px] text-slate-400">{txn.class} • {txn.category}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-white">₹{Number(txn.amount).toLocaleString()}</div>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold ${
                    txn.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {txn.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
