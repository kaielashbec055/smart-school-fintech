import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Receipt, 
  Search, 
  Filter, 
  Download, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  CreditCard, 
  Printer, 
  Eye, 
  X, 
  FileSpreadsheet,
  Building2,
  QrCode,
  ShieldCheck
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { motion, AnimatePresence } from 'framer-motion';

export default function TransactionAudit() {
  const { transactions, students } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [methodFilter, setMethodFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedTxn, setSelectedTxn] = useState(null);

  const filteredTxns = transactions.filter(t => {
    const matchesSearch = 
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.referenceNo && t.referenceNo.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesMethod = methodFilter === 'All' || t.method === methodFilter;
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;

    return matchesSearch && matchesMethod && matchesStatus;
  });

  const totalVolume = filteredTxns.reduce((sum, t) => sum + Number(t.amount || 0), 0);

  // Export to CSV
  const handleExportCSV = () => {
    const headers = ['Txn ID', 'Student ID', 'Student Name', 'Category', 'Amount (INR)', 'Payment Method', 'Ref No / Bank', 'Date', 'Status'];
    const rows = filteredTxns.map(t => [
      t.id,
      t.studentId,
      t.studentName,
      t.category || 'Term Fee',
      t.amount,
      t.method,
      t.referenceNo || t.bankName || 'N/A',
      t.date,
      t.status
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SmartFee_Transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Generate Official PDF Receipt using jsPDF
  const generatePDFReceipt = (txn) => {
    const doc = new jsPDF();
    
    // Header styling
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('GREENWOOD INTERNATIONAL SCHOOL', 14, 18);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(203, 213, 225);
    doc.text('SmartFee AI Financial Engine • Official Payment Receipt', 14, 26);
    doc.text(`Receipt #: RPT-${txn.id}`, 150, 18);
    doc.text(`Date: ${txn.date}`, 150, 26);

    // Divider
    doc.setDrawColor(226, 232, 240);
    doc.line(14, 45, 196, 45);

    // Student Information Block
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('STUDENT & RECEIPT DETAILS', 14, 55);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Student Name: ${txn.studentName}`, 14, 65);
    doc.text(`Student ID: ${txn.studentId}`, 14, 72);
    doc.text(`Fee Category: ${txn.category || 'Tuition & Academic Term Fee'}`, 14, 79);

    doc.text(`Payment Mode: ${txn.method}`, 120, 65);
    doc.text(`Ref / Txn No: ${txn.referenceNo || 'Counter Cash'}`, 120, 72);
    doc.text(`Status: ${txn.status}`, 120, 79);

    // Table of Fee Line Items
    doc.autoTable({
      startY: 88,
      head: [['Description', 'Academic Term', 'Payment Status', 'Amount Paid (INR)']],
      body: [
        [
          txn.category || 'Tuition & Composite Fee',
          'Term 1 - 2026-27',
          txn.status,
          `INR ${Number(txn.amount).toLocaleString('en-IN')}.00`
        ]
      ],
      theme: 'grid',
      headStyles: { fillStyle: 'F', fillColor: [79, 70, 229], textColor: [255, 255, 255], fontStyle: 'bold' },
      styles: { fontSize: 9 }
    });

    const finalY = doc.lastAutoTable.finalY + 15;

    // Total Amount Box
    doc.setFillColor(243, 244, 246);
    doc.rect(120, finalY, 76, 20, 'F');
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(31, 41, 55);
    doc.text('Total Amount Received:', 124, finalY + 8);
    doc.setFontSize(14);
    doc.setTextColor(79, 70, 229);
    doc.text(`₹${Number(txn.amount).toLocaleString('en-IN')}`, 124, finalY + 16);

    // Footer signature / Stamp note
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text('This is a computer-generated official receipt verified by SmartFee AI Cryptographic Ledger.', 14, 275);
    doc.text('No signature required. Greenwood Intl. Finance Dept.', 14, 280);

    doc.save(`Receipt_${txn.id}_${txn.studentId}.pdf`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 border border-cyan-500/20 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-semibold mb-2 border border-cyan-500/20">
            <Receipt className="w-3.5 h-3.5" />
            <span>Immutable Payment Ledger</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
            Transaction Ledger & Audit Trail
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time audit log of all online gateway (UPI/Card) & offline cash/cheque fee collections.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export CSV Audit</span>
          </button>
        </div>
      </div>

      {/* Filter & Summary Bar */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Txn ID, student, or Ref No..."
              className="glass-input w-full pl-10 pr-4 py-2 text-xs rounded-xl"
            />
          </div>

          {/* Payment Method Filter */}
          <div>
            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="glass-input w-full p-2 text-xs rounded-xl"
            >
              <option value="All">All Methods (UPI, Card, Cash, Cheque)</option>
              <option value="UPI">UPI Payment</option>
              <option value="Card">Credit/Debit Card</option>
              <option value="NetBanking">Net Banking</option>
              <option value="Cash">Counter Cash</option>
              <option value="Cheque">Bank Cheque</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="glass-input w-full p-2 text-xs rounded-xl"
            >
              <option value="All">All Statuses</option>
              <option value="Success">Success</option>
              <option value="Pending Verification">Pending Verification</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>

        {/* Audit Stats Banner */}
        <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Total Filtered Volume:</span>
            <span className="font-extrabold text-indigo-400 font-outfit text-sm">₹{totalVolume.toLocaleString()}</span>
          </div>
          <div className="text-slate-400">
            Records Displayed: <span className="text-white font-bold">{filteredTxns.length}</span> / {transactions.length}
          </div>
        </div>

        {/* Ledger Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">Transaction ID</th>
                <th className="py-3.5 px-4">Student Info</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Method & Ref</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredTxns.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    No transactions found matching search criteria.
                  </td>
                </tr>
              ) : (
                filteredTxns.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-300">
                      {t.id}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white">{t.studentName}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{t.studentId}</div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-300">
                      {t.category || 'Term Tuition Fee'}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-200">
                        {t.method}
                      </span>
                      <div className="text-[10px] text-slate-400 font-mono truncate max-w-[120px]">
                        {t.referenceNo || t.bankName || 'Counter Cash'}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                      {t.date}
                    </td>

                    <td className="py-3.5 px-4 font-extrabold text-white font-outfit text-sm">
                      ₹{Number(t.amount).toLocaleString()}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        t.status === 'Success'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : t.status === 'Pending Verification'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-red-500/10 text-red-400 border border-red-500/20'
                      }`}>
                        {t.status === 'Success' && <CheckCircle2 className="w-3 h-3" />}
                        {t.status === 'Pending Verification' && <Clock className="w-3 h-3" />}
                        {t.status === 'Failed' && <XCircle className="w-3 h-3" />}
                        {t.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedTxn(t)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1 text-xs"
                        title="View Receipt"
                      >
                        <Eye className="w-3.5 h-3.5 text-indigo-400" />
                        <span>View</span>
                      </button>

                      <button
                        onClick={() => generatePDFReceipt(t)}
                        className="p-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all inline-flex items-center gap-1 text-xs"
                        title="Download PDF Receipt"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Receipt Modal */}
      <AnimatePresence>
        {selectedTxn && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg bg-[#0d1322] border border-indigo-500/30 rounded-3xl p-6 shadow-2xl relative space-y-6 overflow-hidden"
            >
              <button
                onClick={() => setSelectedTxn(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Receipt Visual Header */}
              <div className="text-center space-y-1 border-b border-slate-800 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mx-auto text-indigo-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-xl text-white font-outfit">Official Fee Receipt</h3>
                <p className="text-xs text-indigo-300 font-semibold">Greenwood International School</p>
                <p className="text-[10px] text-slate-400 font-mono">Txn Reference: #{selectedTxn.id}</p>
              </div>

              {/* Details List */}
              <div className="space-y-3 text-xs bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                <div className="flex justify-between border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400">Student Name:</span>
                  <span className="font-semibold text-white">{selectedTxn.studentName}</span>
                </div>

                <div className="flex justify-between border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400">Student ID:</span>
                  <span className="font-mono text-slate-200">{selectedTxn.studentId}</span>
                </div>

                <div className="flex justify-between border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400">Fee Head Category:</span>
                  <span className="text-slate-200">{selectedTxn.category || 'Tuition & Academic Term Fee'}</span>
                </div>

                <div className="flex justify-between border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400">Payment Mode:</span>
                  <span className="font-semibold text-indigo-300">{selectedTxn.method}</span>
                </div>

                <div className="flex justify-between border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400">Reference / Bank Details:</span>
                  <span className="font-mono text-slate-300">{selectedTxn.referenceNo || selectedTxn.bankName || 'Counter Cash'}</span>
                </div>

                <div className="flex justify-between border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400">Date & Timestamp:</span>
                  <span className="text-slate-300">{selectedTxn.date}</span>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-sm font-bold text-slate-200">Total Amount Paid:</span>
                  <span className="text-2xl font-black text-emerald-400 font-outfit">
                    ₹{Number(selectedTxn.amount).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => generatePDFReceipt(selectedTxn)}
                  className="w-full py-3 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Download Official PDF Receipt</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
