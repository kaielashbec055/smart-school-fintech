import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  FileSpreadsheet, 
  Download, 
  TrendingUp, 
  PieChart as PieIcon, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileText,
  Printer
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';

export default function FinancialReports() {
  const { students, transactions, feeCategories } = useAuth();

  const [dateRange, setDateRange] = useState('This Month');
  const [selectedClass, setSelectedClass] = useState('All');

  // Aggregated calculations
  const totalCollected = transactions.reduce((sum, t) => sum + (t.status === 'Success' ? Number(t.amount) : 0), 0);
  const totalPending = students.reduce((sum, s) => sum + Number(s.pendingFee || 0), 0);
  const totalTarget = totalCollected + totalPending;

  // Ageing defaulters breakdown
  const highRiskStudents = students.filter(s => s.aiDefaulterRisk === 'High' || s.pendingFee > 30000);
  const mediumRiskStudents = students.filter(s => s.aiDefaulterRisk === 'Medium');
  const lowRiskStudents = students.filter(s => s.aiDefaulterRisk === 'Low');

  // Export to Excel XLSX
  const exportToExcel = () => {
    const reportData = students.map(s => ({
      'Student ID': s.id,
      'Student Name': s.name,
      'Class': s.class,
      'Parent Contact': s.parentPhone,
      'Total Fee': s.totalFee,
      'Paid Fee': s.paidFee,
      'Pending Fee': s.pendingFee,
      'Status': s.status,
      'AI Defaulter Risk': s.aiDefaulterRisk,
      'Risk Score': s.riskScore || 0
    }));

    const worksheet = XLSX.utils.json_to_sheet(reportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Fee Ledger Report');

    XLSX.writeFile(workbook, `SmartFee_Financial_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  // Export Full Summary PDF
  const exportToPDF = () => {
    const doc = new jsPDF();

    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 35, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('GREENWOOD INTERNATIONAL SCHOOL', 14, 16);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Comprehensive Financial & Fee Collection Audit Statement', 14, 24);

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('FINANCIAL OVERVIEW SUMMARY', 14, 45);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Total Collections Recorded: INR ${totalCollected.toLocaleString('en-IN')}`, 14, 53);
    doc.text(`Total Outstanding Dues: INR ${totalPending.toLocaleString('en-IN')}`, 14, 60);
    doc.text(`Collection Recovery Rate: ${((totalCollected / (totalTarget || 1)) * 100).toFixed(1)}%`, 14, 67);

    doc.autoTable({
      startY: 75,
      head: [['Student ID', 'Name', 'Class', 'Total Fee', 'Paid Fee', 'Pending Dues', 'Status']],
      body: students.map(s => [
        s.id,
        s.name,
        s.class,
        `INR ${s.totalFee.toLocaleString()}`,
        `INR ${s.paidFee.toLocaleString()}`,
        `INR ${s.pendingFee.toLocaleString()}`,
        s.status
      ]),
      theme: 'striped',
      headStyles: { fillStyle: 'F', fillColor: [79, 70, 229] },
      styles: { fontSize: 8 }
    });

    doc.save(`SmartFee_Financial_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-semibold mb-2 border border-purple-500/20">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Audit & Executive Reporting</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
            Financial Statements & Export Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Export comprehensive fee ledgers, ageing analysis, daybook records, and tax reconciliation files.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportToExcel}
            className="py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Excel (.XLSX)</span>
          </button>

          <button
            onClick={exportToPDF}
            className="py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Download PDF Report</span>
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 bg-slate-900/50">
          <span className="text-xs font-semibold text-slate-400">Total Billed Fee Volume</span>
          <p className="text-3xl font-extrabold text-white mt-2 font-outfit">₹{totalTarget.toLocaleString()}</p>
          <div className="mt-2 w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-indigo-500 h-full rounded-full" 
              style={{ width: `${((totalCollected / totalTarget) * 100).toFixed(0)}%` }}
            ></div>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 inline-block">
            {((totalCollected / totalTarget) * 100).toFixed(1)}% recovery rate achieved
          </span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
          <span className="text-xs font-semibold text-emerald-300">Total Cash & Online Realized</span>
          <p className="text-3xl font-extrabold text-emerald-300 mt-2 font-outfit">₹{totalCollected.toLocaleString()}</p>
          <span className="text-[11px] text-emerald-400/80 mt-2 inline-block">
            Realtime verified across bank & gateway logs
          </span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5">
          <span className="text-xs font-semibold text-amber-300">Total Outstanding Receivables</span>
          <p className="text-3xl font-extrabold text-amber-300 mt-2 font-outfit">₹{totalPending.toLocaleString()}</p>
          <span className="text-[11px] text-amber-400/80 mt-2 inline-block">
            {students.filter(s => s.pendingFee > 0).length} students with pending dues
          </span>
        </div>
      </div>

      {/* Ageing Dues Breakdown */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
        <h3 className="font-extrabold text-base text-white font-outfit flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-400" />
          <span>Ageing Analysis & Risk Exposure</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Low Risk / Current (0-30 days)</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                {lowRiskStudents.length} Students
              </span>
            </div>
            <p className="text-xl font-bold text-white font-outfit">
              ₹{lowRiskStudents.reduce((sum, s) => sum + s.pendingFee, 0).toLocaleString()}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Moderate Dues (31-60 days)</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                {mediumRiskStudents.length} Students
              </span>
            </div>
            <p className="text-xl font-bold text-amber-200 font-outfit">
              ₹{mediumRiskStudents.reduce((sum, s) => sum + s.pendingFee, 0).toLocaleString()}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Severe Defaulter Risk (&gt;60 days)</span>
              <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 text-[10px] font-bold">
                {highRiskStudents.length} Students
              </span>
            </div>
            <p className="text-xl font-bold text-red-300 font-outfit">
              ₹{highRiskStudents.reduce((sum, s) => sum + s.pendingFee, 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Class Wise Fee Summary Table */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-extrabold text-base text-white font-outfit">
            Student Dues Directory & Audit Sheet
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">Student ID</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Class</th>
                <th className="py-3 px-4">Total Billed</th>
                <th className="py-3 px-4">Paid Fee</th>
                <th className="py-3 px-4">Pending Dues</th>
                <th className="py-3 px-4">AI Risk Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-mono text-indigo-300 font-bold">{s.id}</td>
                  <td className="py-3 px-4 text-white font-semibold">{s.name}</td>
                  <td className="py-3 px-4 text-slate-400">{s.class}</td>
                  <td className="py-3 px-4 text-slate-200">₹{s.totalFee.toLocaleString()}</td>
                  <td className="py-3 px-4 text-emerald-400 font-bold">₹{s.paidFee.toLocaleString()}</td>
                  <td className="py-3 px-4 text-amber-300 font-bold">₹{s.pendingFee.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      s.aiDefaulterRisk === 'High' 
                        ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                        : s.aiDefaulterRisk === 'Medium'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {s.aiDefaulterRisk || 'Low'} Risk
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
