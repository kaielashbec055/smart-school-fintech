import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Receipt, 
  Search, 
  Download, 
  Filter, 
  CheckCircle2, 
  Clock, 
  FileSpreadsheet,
  ArrowUpRight
} from 'lucide-react';
import jsPDF from 'jspdf';

export default function Transactions() {
  const { transactions } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('All');

  const filteredTxns = transactions.filter((t) => {
    const matchesQuery = t.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.referenceNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod = selectedMethod === 'All' || t.method === selectedMethod;
    return matchesQuery && matchesMethod;
  });

  const downloadPdfReceipt = (txn) => {
    const doc = new jsPDF();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 35, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text('GREENWOOD INTERNATIONAL SCHOOL', 15, 20);
    doc.setFontSize(10);
    doc.text('Official Fee Collection Receipt', 15, 28);

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(11);
    doc.text(`Receipt ID: ${txn.id}`, 15, 50);
    doc.text(`Date: ${txn.date}`, 15, 58);
    doc.text(`Student: ${txn.studentName} (${txn.class})`, 15, 66);
    doc.text(`Fee Category: ${txn.category}`, 15, 74);
    doc.text(`Payment Mode: ${txn.method}`, 15, 82);
    doc.text(`Reference No: ${txn.referenceNo}`, 15, 90);
    doc.text(`Amount Paid: INR ${Number(txn.amount).toLocaleString()}`, 15, 98);

    doc.save(`Receipt_${txn.id}.pdf`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">Transaction Ledger & Receipts</h1>
          <p className="text-xs text-slate-400">Complete audit trail of all online and counter payments</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search TXN ID, student name, reference..."
            className="glass-input w-full pl-10 pr-4 py-2 rounded-xl text-xs"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Method:</span>
          <select
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
            className="glass-input px-3 py-2 rounded-xl text-xs bg-slate-900 border border-slate-800"
          >
            <option value="All">All Methods</option>
            <option value="UPI">UPI</option>
            <option value="Cash">Cash</option>
            <option value="Cheque">Cheque</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Student & Class</th>
                <th className="p-4">Category</th>
                <th className="p-4">Method & Ref</th>
                <th className="p-4">Amount Paid</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredTxns.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-mono font-bold text-indigo-400">{txn.id}</td>
                  <td className="p-4">
                    <div className="font-bold text-white">{txn.studentName}</div>
                    <div className="text-[10px] text-slate-400">{txn.class}</div>
                  </td>
                  <td className="p-4 text-slate-300 font-medium">{txn.category}</td>
                  <td className="p-4">
                    <div className="font-semibold text-slate-200">{txn.method}</div>
                    <div className="text-[10px] text-slate-400 font-mono truncate max-w-[140px]">{txn.referenceNo}</div>
                  </td>
                  <td className="p-4 font-extrabold text-white font-outfit text-sm">
                    ₹{Number(txn.amount).toLocaleString()}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      txn.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {txn.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => downloadPdfReceipt(txn)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white transition-all"
                      title="Download PDF Receipt"
                    >
                      <Download className="w-4 h-4" />
                    </button>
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
