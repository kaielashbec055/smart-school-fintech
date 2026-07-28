import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Receipt, 
  Sparkles, 
  Download, 
  ChevronRight, 
  ShieldCheck, 
  QrCode, 
  Building2,
  Calendar,
  X,
  Printer
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { motion, AnimatePresence } from 'framer-motion';

export default function ParentPortal() {
  const { students, addTransaction, transactions } = useAuth();

  // Pick first student as child for demonstration, or allow switcher
  const [selectedChildIndex, setSelectedChildIndex] = useState(0);
  const child = students[selectedChildIndex] || students[0];

  const [showPayModal, setShowPayModal] = useState(false);
  const [payAmount, setPayAmount] = useState(child?.pendingFee || 25000);
  const [payMethod, setPayMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccessTxn, setPaymentSuccessTxn] = useState(null);

  const childTransactions = transactions.filter(t => t.studentId === child?.id);

  const handlePaySubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const newTxn = addTransaction({
        studentId: child.id,
        studentName: child.name,
        amount: Number(payAmount),
        method: payMethod,
        category: 'Term Fee - Online Parent Portal',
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
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('GREENWOOD INTERNATIONAL SCHOOL', 14, 18);
    doc.setFontSize(10);
    doc.text(`Official Student Fee Receipt • Txn #${txn.id}`, 14, 26);

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(11);
    doc.text(`Student Name: ${child.name} (${child.id})`, 14, 55);
    doc.text(`Class: ${child.class}`, 14, 62);
    doc.text(`Payment Mode: ${txn.method}`, 14, 69);
    doc.text(`Date: ${txn.date}`, 14, 76);

    doc.autoTable({
      startY: 85,
      head: [['Fee Head Description', 'Amount Paid']],
      body: [[txn.category || 'Tuition & Academic Term Dues', `INR ${Number(txn.amount).toLocaleString('en-IN')}.00`]],
      theme: 'grid',
      headStyles: { fillStyle: 'F', fillColor: [79, 70, 229] }
    });

    doc.save(`Receipt_${child.name}_${txn.id}.pdf`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/30">
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              <span>Parent Fee Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
              Welcome, Parent / Guardian
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              View your child's academic fee schedule, pending dues, installment plans, and pay instantly via UPI or Card.
            </p>
          </div>

          {/* Child Switcher */}
          {students.length > 1 && (
            <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
              {students.slice(0, 3).map((st, idx) => (
                <button
                  key={st.id}
                  onClick={() => setSelectedChildIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                    selectedChildIndex === idx 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <img src={st.avatar} alt={st.name} className="w-5 h-5 rounded-full object-cover" />
                  <span>{st.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Child Summary Card */}
      <div className="glass-card p-6 rounded-3xl border border-slate-800 bg-[#0d1322]/80 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-4">
            <img 
              src={child?.avatar} 
              alt={child?.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/50 shadow-xl"
            />
            <div>
              <h2 className="text-xl font-extrabold text-white font-outfit">{child?.name}</h2>
              <p className="text-xs text-slate-400">{child?.id} • Class {child?.class} • Roll #{child?.rollNo || '12'}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300">
                  Greenwood International School
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {child?.pendingFee > 0 ? (
              <button
                onClick={() => {
                  setPayAmount(child.pendingFee);
                  setShowPayModal(true);
                }}
                className="py-3 px-6 rounded-2xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-xl shadow-indigo-600/30 transition-all flex items-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Pay Dues Online (₹{child.pendingFee.toLocaleString()})</span>
              </button>
            ) : (
              <div className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>All Fees Fully Paid</span>
              </div>
            )}
          </div>
        </div>

        {/* Dues Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <span className="text-xs font-medium text-slate-400">Total Academic Annual Fee</span>
            <p className="text-2xl font-black text-white mt-1 font-outfit">₹{child?.totalFee.toLocaleString()}</p>
            <span className="text-[11px] text-slate-500 mt-1 inline-block">Includes Tuition & Labs</span>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
            <span className="text-xs font-medium text-emerald-300">Paid to Date</span>
            <p className="text-2xl font-black text-emerald-300 mt-1 font-outfit">₹{child?.paidFee.toLocaleString()}</p>
            <span className="text-[11px] text-emerald-400/70 mt-1 inline-block">Receipts Verified</span>
          </div>

          <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
            <span className="text-xs font-medium text-amber-300">Pending Dues</span>
            <p className="text-2xl font-black text-amber-300 mt-1 font-outfit">₹{child?.pendingFee.toLocaleString()}</p>
            <span className="text-[11px] text-amber-400/70 mt-1 inline-block">Due Date: Aug 15, 2026</span>
          </div>
        </div>

        {/* AI Flexible Installment Recommendation Banner */}
        {child?.pendingFee > 0 && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/60 to-purple-950/60 border border-indigo-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-spin-slow flex-shrink-0" />
              <div>
                <h4 className="font-bold text-white">SmartFee AI Easy EMI Option</h4>
                <p className="text-slate-300 text-[11px]">
                  Split pending ₹{child.pendingFee.toLocaleString()} into 2 zero-interest monthly installments of ₹{(child.pendingFee / 2).toLocaleString()}/mo.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setPayAmount(Math.round(child.pendingFee / 2));
                setShowPayModal(true);
              }}
              className="py-2 px-4 rounded-xl text-xs font-semibold bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 border border-indigo-500/40 transition-colors whitespace-nowrap"
            >
              Pay 1st Installment (₹{Math.round(child.pendingFee / 2).toLocaleString()})
            </button>
          </div>
        )}
      </div>

      {/* Payment Receipts History */}
      <div className="glass-card p-6 rounded-3xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
        <h3 className="font-extrabold text-base text-white font-outfit flex items-center gap-2">
          <Receipt className="w-5 h-5 text-indigo-400" />
          <span>Child's Payment Receipt History ({childTransactions.length})</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">Receipt Txn ID</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount Paid</th>
                <th className="py-3 px-4 text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {childTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No payment receipts generated yet.
                  </td>
                </tr>
              ) : (
                childTransactions.map(t => (
                  <tr key={t.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-300">{t.id}</td>
                    <td className="py-3.5 px-4 text-slate-200">{t.category || 'Term Fee'}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-300">{t.method}</td>
                    <td className="py-3.5 px-4 text-slate-400">{t.date}</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-400 font-outfit">₹{Number(t.amount).toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => generatePDFReceipt(t)}
                        className="px-2.5 py-1 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all text-xs flex items-center gap-1 ml-auto"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>PDF Receipt</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Online Gateway Simulation Modal */}
      <AnimatePresence>
        {showPayModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-[#0d1322] border border-indigo-500/40 rounded-3xl p-6 shadow-2xl space-y-4 relative"
            >
              <button
                onClick={() => setShowPayModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white font-outfit">Pay Fee Dues Online</h3>
                  <p className="text-xs text-slate-400">Greenwood International Secure Gateway</p>
                </div>
              </div>

              <form onSubmit={handlePaySubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Payment Amount (INR)</label>
                  <input
                    type="number"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    max={child?.pendingFee}
                    className="glass-input w-full p-2.5 rounded-xl font-outfit text-lg font-extrabold text-indigo-300"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Select Payment Mode</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['UPI', 'Card', 'NetBanking'].map(m => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setPayMethod(m)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                          payMethod === m 
                            ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30' 
                            : 'bg-slate-900 text-slate-400 border-slate-800'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {payMethod === 'UPI' && (
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-2">
                    <QrCode className="w-24 h-24 text-indigo-400 mx-auto" />
                    <p className="text-[11px] text-slate-400">Scan via Google Pay, PhonePe, or Paytm</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <Clock className="w-4 h-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  )}
                  <span>{isProcessing ? 'Processing Secure Payment...' : `Confirm & Pay ₹${Number(payAmount).toLocaleString()}`}</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Payment Success Confirmation Modal */}
      {paymentSuccessTxn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-md bg-[#0d1322] border border-emerald-500/40 rounded-3xl p-6 shadow-2xl text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-extrabold text-white font-outfit">Payment Successful!</h3>
            <p className="text-xs text-slate-300">
              ₹{Number(paymentSuccessTxn.amount).toLocaleString()} credited for {child.name}.
            </p>

            <div className="p-3 rounded-xl bg-slate-900 text-left text-xs space-y-1 font-mono">
              <div className="text-slate-400">Txn Ref: {paymentSuccessTxn.id}</div>
              <div className="text-slate-400">Date: {paymentSuccessTxn.date}</div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setPaymentSuccessTxn(null)}
                className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800"
              >
                Close
              </button>

              <button
                onClick={() => generatePDFReceipt(paymentSuccessTxn)}
                className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Download PDF Receipt</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
