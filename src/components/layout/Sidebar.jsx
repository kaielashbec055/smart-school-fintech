import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Layers, 
  CreditCard, 
  Receipt, 
  FileSpreadsheet, 
  TrendingUp, 
  Bell, 
  Settings, 
  LogOut, 
  School,
  Sparkles,
  ShieldCheck,
  CheckSquare,
  GraduationCap
} from 'lucide-react';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const role = user?.role || 'Admin';

  // Navigation Items per Role
  const getNavItems = () => {
    if (role === 'Admin') {
      return [
        { label: 'Overview Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Student Directory', path: '/students', icon: Users },
        { label: 'Dynamic Fee Engine', path: '/fees', icon: Layers },
        { label: 'Fee Counter & Pay', path: '/collection', icon: CreditCard },
        { label: 'Cash & Cheque Reconcile', path: '/reconciliation', icon: CheckSquare },
        { label: 'Transactions & Audit', path: '/transactions', icon: Receipt },
        { label: 'Financial Reports', path: '/reports', icon: FileSpreadsheet },
        { label: 'AI Defaulter & Analytics', path: '/analytics', icon: TrendingUp },
        { label: 'Notifications & Alerts', path: '/notifications', icon: Bell },
        { label: 'System Settings', path: '/settings', icon: Settings },
      ];
    } else if (role === 'Student') {
      return [
        { label: 'My Student Fee Portal', path: '/student/portal', icon: GraduationCap },
        { label: 'Pay Fee Online', path: '/collection', icon: CreditCard },
        { label: 'Payment Receipts', path: '/transactions', icon: Receipt },
        { label: 'School Notices', path: '/notifications', icon: Bell },
      ];
    } else {
      // Parent Role
      return [
        { label: 'My Children & Dues', path: '/parent/portal', icon: Users },
        { label: 'Pay Dues Online', path: '/collection', icon: CreditCard },
        { label: 'Payment Receipts History', path: '/transactions', icon: Receipt },
        { label: 'School Notifications', path: '/notifications', icon: Bell },
      ];
    }
  };

  const navItems = getNavItems();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-[#0d1322]/90 border-r border-slate-800/80 flex flex-col justify-between backdrop-blur-xl h-screen sticky top-0 z-30 select-none hidden md:flex">
      {/* Brand Header */}
      <div>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800/60">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
              <School className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg text-white font-outfit">SmartFee</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-indigo-500 text-white">AI</span>
            </div>
            <p className="text-[11px] text-slate-400">Greenwood Intl.</p>
          </div>
        </div>

        {/* User Role Badge */}
        <div className="mx-4 my-4 p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
          <img 
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
            alt={user?.name}
            className="w-9 h-9 rounded-full object-cover border border-indigo-500/40"
          />
          <div className="overflow-hidden">
            <h4 className="text-xs font-semibold text-white truncate">{user?.name}</h4>
            <div className="flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3 h-3 text-cyan-400" />
              <span className="text-[10px] font-medium text-indigo-300 uppercase tracking-wide">
                {user?.role || 'Admin'} Portal
              </span>
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive 
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md shadow-indigo-500/10 font-semibold' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-slate-800/60 space-y-3">
        <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-950/40 to-purple-950/40 border border-indigo-500/20 text-xs">
          <div className="flex items-center gap-1.5 text-indigo-300 font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
            <span>AI Risk Monitor Active</span>
          </div>
          <p className="text-[11px] text-slate-400">Continuous fee anomaly & defaulter forecasting enabled.</p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-medium text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out Session</span>
        </button>
      </div>
    </aside>
  );
}
