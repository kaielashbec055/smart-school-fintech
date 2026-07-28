import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  FileSpreadsheet, 
  Download, 
  Calendar, 
  CheckCircle2, 
  TrendingUp,
  Printer
} from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function Reports() {
  const { students, transactions, cheques } = useAuth();

  const [reportType, setReportType] = useState('Revenue'); // Revenue, Defaulters, Daily, Monthly

  // Export Data to Excel (.xlsx)
  const exportToExcel = () => {
    let exportData = [];
    let fileName = 'SmartFee_Report.xlsx';

    if (reportType === 'Revenue' || reportType === 'Daily') {
      exportData = transactions.map(t => ({
        'Transaction ID': t.id,
        'Student Name': t.studentName,
        'Class': t.class,
        'Fee Category': t.category,
        'Payment Method': t.method,
        'Reference No': t.referenceNo,
        'Amount Paid (INR)': t.amount,
        'Status': t.status,
        'Date': t.date
      }));
      fileName = 'Financial_Revenue_Report.xlsx';
    } else {
      exportData = students.map(s => ({
        'Student ID': s.id,
        'Student Name': s.name,
        'Class': s.class,
        'Parent Email': s.parentEmail,
        'Total Fee (INR)': s.totalFee,
        'Paid Fee (INR)': s.paidFee,
        'Pending Dues (INR)': s.pendingFee,
        'Payment Status': s.status,
        'AI Defaulter Risk': s.aiDefaulterRisk
      }));
      fileName = 'Student_Fee_Defaulters_Report.xlsx';
    }

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
    XLSX.writeFile(workbook, fileName);
  };

  // Export Data to PDF
  const exportToPdf = () => {
    const doc = new jsPDF();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text(`SmartFee AI - ${reportType} Financial Report`, 15, 18);

    const headers = reportType === 'Revenue' 
      ? [['TXN ID', 'Student', 'Class', 'Category', 'Method', 'Amount (INR)', 'Date']]
      : [['STU ID', 'Student Name', 'Class', 'Total Fee', 'Paid', 'Pending Due', 'Risk']];

    const data = reportType === 'Revenue'
      ? transactions.map(t => [t.id, t.studentName, t.class, t.category, t.method, `INR ${t.amount}`, t.date])
      : students.map(s => [s.id, s.name, s.class, `INR ${s.totalFee}`, `INR ${s.paidFee}`, `INR ${s.pendingFee}`, s.aiDefaulterRisk]);

    doc.autoTable({
      startY: 40,
      head: headers,
      body: data,
      theme: 'grid',
      headStyles: { fillColor: [99, 102, 241] }
    });

    doc.save(`SmartFee_${reportType}_Report.pdf`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">Financial Reports Generator</h1>
          <p className="text-xs text-slate-400">Generate, analyze, and export daily, monthly, and outstanding fee reports</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportToExcel}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export to Excel (.xlsx)</span>
          </button>
          <button
            onClick={exportToPdf}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white gradient-button shadow-lg shadow-indigo-500/20 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Export to PDF</span>
          </button>
        </div>
      </div>

      {/* Report Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {['Revenue', 'Defaulters', 'Daily Summary', 'Annual Trends'].map((type) => (
          <button
            key={type}
            onClick={() => setReportType(type.split(' ')[0])}
            className={`p-4 rounded-xl text-left border transition-all ${
              reportType === type.split(' ')[0]
                ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg'
                : 'glass-panel border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span className="text-xs font-bold block">{type} Report</span>
            <span className="text-[10px] text-slate-400 mt-1 block">Click to preview data</span>
          </button>
        ))}
      </div>

      {/* Report Preview Data Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl p-4">
        <h3 className="text-sm font-bold text-white mb-4">Report Preview Mode ({reportType})</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] border-b border-slate-800">
              <tr>
                {reportType === 'Revenue' ? (
                  <>
                    <th className="p-3">TXN ID</th>
                    <th className="p-3">Student</th>
                    <th className="p-3">Class</th>
                    <th className="p-3">Method</th>
                    <th className="p-3">Amount</th>
                  </>
                ) : (
                  <>
                    <th className="p-3">STU ID</th>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Class</th>
                    <th className="p-3">Paid Fee</th>
                    <th className="p-3">Pending Fee</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {reportType === 'Revenue' ? (
                transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-800/40">
                    <td className="p-3 font-mono text-indigo-400">{t.id}</td>
                    <td className="p-3 font-bold text-white">{t.studentName}</td>
                    <td className="p-3 text-slate-400">{t.class}</td>
                    <td className="p-3 text-slate-300">{t.method}</td>
                    <td className="p-3 font-bold text-white">₹{Number(t.amount).toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                students.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-800/40">
                    <td className="p-3 font-mono text-indigo-400">{s.id}</td>
                    <td className="p-3 font-bold text-white">{s.name}</td>
                    <td className="p-3 text-slate-400">{s.class}</td>
                    <td className="p-3 text-emerald-400 font-bold">₹{s.paidFee.toLocaleString()}</td>
                    <td className="p-3 text-amber-400 font-bold">₹{s.pendingFee.toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
