import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  GraduationCap, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Receipt, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  QrCode, 
  Calendar,
  X,
  BookOpen,
  Award,
  Bell,
  CheckSquare
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { motion, AnimatePresence } from 'framer-motion';

export default function StudentPortal() {
  const { user, students, addTransaction, transactions } = useAuth();

  // Student details from context or default to Aarav Malhotra
  const student = students.find(s => s.name === user?.name || s.id === user?.studentId) || students[0];

  const [showPayModal, setShowPayModal] = useState(false);
  const [payAmount, setPayAmount] = useState(student?.pendingFee || 20000);
  const [payMethod, setPayMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccessTxn, setPaymentSuccessTxn] = useState(null);

  const studentTransactions = transactions.filter(t => t.studentId === student?.id);

  const handlePaySubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const newTxn = addTransaction({
        studentId: student.id,
        studentName: student.name,
        amount: Number(payAmount),
        method: payMethod,
        category: 'Term Fee - Student Self Payment',
        referenceNo: payMethod === 'UPI' ? 'UPI-' + Math.floor(1000000000 + Math.random() * 9000000000) : 'CARD-' + Math.floor(1000 + Math.random() * 9000)
      });

      setIsProcessing(false);
      setShowPayModal(false);
      setPaymentSuccessTxn(newTxn);
    }, 1200);
  };

  const generatePDFReceipt = (txn) => {
    const doc = new jsPDF();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('SmartFee AI - Student Fee Receipt', 14, 25);
    
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Receipt ID: ${txn.id}`, 14, 52);
    doc.text(`Date & Time: ${txn.date}`, 14, 58);
    doc.text(`Payment Mode: ${txn.method}`, 14, 64);
    doc.text(`Reference No: ${txn.referenceNo || 'N/A'}`, 14, 70);

    doc.setFont('helvetica', 'bold');
    doc.text('Student Details:', 120, 52);
    doc.setFont('helvetica', 'normal');
    doc.text(`Name: ${student?.name}`, 120, 58);
    doc.text(`ID: ${student?.id}`, 120, 64);
    doc.text(`Class: ${student?.class}`, 120, 70);

    doc.autoTable({
      startY: 82,
      head: [['Fee Particulars', 'Amount (INR)', 'Payment Status']],
      body: [
        [txn.category || 'Tuition & Academic Term Fee', `INR ${Number(txn.amount).toLocaleString()}`, 'SUCCESSFUL'],
        ['Convenience & Service Fee', 'INR 0', 'WAIVED'],
        ['AI Merit / Scholarship Credit', 'INR 5,000', 'APPLIED']
      ],
      theme: 'grid',
      headStyles: { fillStyle: [79, 70, 229] }
    });

    const finalY = doc.lastAutoTable.finalY + 20;
    doc.setFont('helvetica', 'bold');
    doc.text(`Total Paid: INR ${Number(txn.amount).toLocaleString()}`, 14, finalY);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text('This is a system-generated digital fee receipt verified by SmartFee AI.', 14, finalY + 15);

    doc.save(`Student_Receipt_${txn.id}.pdf`);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 bg-gradient-to-r from-indigo-900/40 via-purple-900/20 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-5 z-10">
          <div className="relative">
            <img 
              src={student?.avatar} 
              alt={student?.name} 
              className="w-20 h-20 rounded-2xl object-cover border-2 border-indigo-500/40 shadow-xl"
            />
            <div className="absolute -bottom-1 -right-1 bg-indigo-600 text-white p-1 rounded-lg">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{student?.name}</h1>
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold">
                {student?.class}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Scholarship Scholar
              </span>
            </div>
            <p className="text-slate-400 text-sm mt-1">Student ID: <span className="text-slate-200 font-mono">{student?.id}</span> • Roll No: <span className="text-slate-200">{student?.rollNo}</span></p>
            <p className="text-xs text-indigo-400 mt-1">Greenwood International School • Academic Session 2026-27</p>
          </div>
        </div>

        <div className="z-10 flex gap-3 w-full sm:w-auto">
          <button 
            onClick={() => setShowPayModal(true)}
            disabled={student?.pendingFee === 0}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-xl ${
              student?.pendingFee === 0 
                ? 'bg-emerald-500/20 text-emerald-300 cursor-default border border-emerald-500/30' 
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-600/30'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>{student?.pendingFee === 0 ? 'All Fees Paid ✨' : `Pay Due ₹${student?.pendingFee?.toLocaleString()}`}</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase">
            <span>Total Annual Fee</span>
            <BookOpen className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-extrabold text-white font-outfit">₹{student?.totalFee?.toLocaleString()}</p>
          <p className="text-xs text-slate-400">4 Terms Academic Year</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-emerald-400 text-xs font-semibold uppercase">
            <span>Amount Paid</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-400 font-outfit">₹{student?.paidFee?.toLocaleString()}</p>
          <p className="text-xs text-slate-400">Cleared via UPI & NetBanking</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-amber-400 text-xs font-semibold uppercase">
            <span>Pending Dues</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-extrabold text-amber-400 font-outfit">₹{student?.pendingFee?.toLocaleString()}</p>
          <p className="text-xs text-amber-400/80">Due Date: Aug 15, 2026</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-purple-400 text-xs font-semibold uppercase">
            <span>AI Merit Grant</span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-extrabold text-purple-400 font-outfit">₹{student?.scholarship?.toLocaleString() || '₹5,000'}</p>
          <p className="text-xs text-slate-400">Academic Excellence Award</p>
        </div>
      </div>

      {/* Main Grid: Fee Breakdown & Notice Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 cols: Fee Structure Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Receipt className="w-5 h-5 text-indigo-400" />
              <span>Academic Fee Structure Breakdown</span>
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">Tuition & Academic Term 1 & 2</h4>
                  <p className="text-xs text-slate-400">Core Curriculum & Classroom Labs</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-white">₹50,000</span>
                  <span className="block text-[11px] font-semibold text-emerald-400">PAID</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">STEM & AI Computer Lab Fee</h4>
                  <p className="text-xs text-slate-400">Robotics & Software Access</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-white">₹15,000</span>
                  <span className="block text-[11px] font-semibold text-emerald-400">PAID</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-amber-500/30 bg-amber-500/5 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">Examination & Sports Annual Fee</h4>
                  <p className="text-xs text-slate-400">Term 3 & 4 Assessment Charges</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-white">₹10,000</span>
                  <span className="block text-[11px] font-semibold text-amber-400">DUE AUG 15</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-amber-500/30 bg-amber-500/5 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">Transport Fee ({student?.transportRoute || 'Route #4'})</h4>
                  <p className="text-xs text-slate-400">GPS Bus Tracking Services</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-white">₹10,000</span>
                  <span className="block text-[11px] font-semibold text-amber-400">DUE AUG 15</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Student Notifications & AI Insights */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-400" />
              <span>Student Notice & Announcements</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-indigo-300">
                  <span>Fee Reminders</span>
                  <span>Today</span>
                </div>
                <p className="text-xs text-slate-300">Term 3 installment due date is approaching on August 15. Pay early to avoid late fees.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-emerald-300">
                  <span>Merit Grant Active</span>
                  <span>Active</span>
                </div>
                <p className="text-xs text-slate-300">You earned a ₹5,000 STEM merit scholarship automatically credited to your fee account.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Payment History & Receipts */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">My Payment History & PDF Receipts</h3>
            <p className="text-xs text-slate-400">Download digital receipts for past payments</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Receipt ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {studentTransactions.length > 0 ? (
                studentTransactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-semibold text-indigo-400">{t.id}</td>
                    <td className="py-3.5 px-4 text-slate-300 text-xs">{t.date}</td>
                    <td className="py-3.5 px-4 font-medium text-white">{t.category}</td>
                    <td className="py-3.5 px-4 text-slate-300">
                      <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs border border-slate-700">
                        {t.method}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-white font-outfit">₹{Number(t.amount).toLocaleString()}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button 
                        onClick={() => generatePDFReceipt(t)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/30 text-xs font-semibold flex items-center gap-1.5 ml-auto transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400 text-xs">
                    No transactions recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pay Modal */}
      <AnimatePresence>
        {showPayModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel w-full max-w-md p-6 sm:p-8 rounded-3xl border border-slate-700 shadow-2xl relative bg-[#0d1322]"
            >
              <button 
                onClick={() => setShowPayModal(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-indigo-400" />
                <span>Pay Student Dues</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">Instant clearance for {student?.name} ({student?.class})</p>

              <form onSubmit={handlePaySubmit} className="mt-6 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Payment Amount (INR)</label>
                  <input 
                    type="number" 
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    max={student?.pendingFee}
                    required
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white font-extrabold text-lg focus:outline-none focus:border-indigo-500 font-outfit"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Select Gateway Mode</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      type="button" 
                      onClick={() => setPayMethod('UPI')}
                      className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs font-semibold transition-all ${
                        payMethod === 'UPI' ? 'bg-indigo-600/30 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <QrCode className="w-4 h-4 text-indigo-400" />
                      <span>UPI / QR</span>
                    </button>

                    <button 
                      type="button" 
                      onClick={() => setPayMethod('Card')}
                      className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs font-semibold transition-all ${
                        payMethod === 'Card' ? 'bg-indigo-600/30 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 text-purple-400" />
                      <span>Credit/Debit Card</span>
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-xl hover:from-indigo-500 hover:to-purple-500 transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessing ? 'Processing Payment...' : `Confirm & Pay ₹${Number(payAmount).toLocaleString()}`}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <AnimatePresence>
        {paymentSuccessTxn && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel w-full max-w-md p-8 rounded-3xl border border-emerald-500/40 text-center space-y-5 bg-[#0d1322]"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">Payment Successful!</h3>
                <p className="text-xs text-slate-400 mt-1">Transaction ID: <span className="font-mono text-indigo-400">{paymentSuccessTxn.id}</span></p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left text-xs space-y-1.5">
                <div className="flex justify-between"><span className="text-slate-400">Student:</span><span className="text-white font-semibold">{student?.name}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Amount Paid:</span><span className="text-emerald-400 font-extrabold">₹{Number(paymentSuccessTxn.amount).toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Method:</span><span className="text-white">{paymentSuccessTxn.method}</span></div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => generatePDFReceipt(paymentSuccessTxn)}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </button>
                <button 
                  onClick={() => setPaymentSuccessTxn(null)}
                  className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
