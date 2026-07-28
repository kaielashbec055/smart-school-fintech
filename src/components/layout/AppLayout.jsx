import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AppLayout() {
  const location = useLocation();

  // Helper to generate breadcrumb title
  const getBreadcrumbTitle = (path) => {
    switch (path) {
      case '/admin/dashboard': return 'Executive Admin Dashboard';
      case '/accountant/collections': return 'Accountant Collection Counter';
      case '/parent/portal': return 'Parent Fee Portal & Dues';
      case '/students': return 'Student Fee Directory & Profiles';
      case '/fees': return 'Dynamic Fee Structure Engine';
      case '/collection': return 'Fee Counter & Instant UPI Receipt Generator';
      case '/reconciliation': return 'Offline Cash & Cheque Reconciliation Workflows';
      case '/transactions': return 'Transaction Ledger & Payment Audit Logs';
      case '/reports': return 'Financial Reports & Analytics Export';
      case '/analytics': return 'AI Defaulter Forecast & Financial Intelligence';
      case '/notifications': return 'System Alerts & Communication Center';
      case '/settings': return 'Platform & Fee Rules Settings';
      default: return 'SmartFee AI Portal';
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        {/* Top Breadcrumb Bar */}
        <div className="px-6 py-3 bg-slate-950/40 border-b border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Platform</span>
            <span className="text-slate-600">/</span>
            <span className="text-indigo-400 font-semibold">{getBreadcrumbTitle(location.pathname)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-[11px] font-medium text-emerald-400">Live Real-time Ledger Sync</span>
          </div>
        </div>

        {/* Page Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
