import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  CreditCard, 
  Search, 
  QrCode, 
  DollarSign, 
  FileCheck, 
  CheckCircle2, 
  Download, 
  Printer, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';
import confetti from 'canvas-confetti';

export default function FeeCollection() {
  const { students, addTransaction, user } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Payment Form State
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // UPI, Cash, Cheque, Bank Transfer
  const [amount, setAmount] = useState('');
  const [feeCategory, setFeeCategory] = useState('Tuition Fee (Q2)');
  const [bankName, setBankName] = useState('ICICI Bank');
  const [chequeNo, setChequeNo] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receiptTxn, setReceiptTxn] = useState(null);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectStudent = (st) => {
    setSelectedStudent(st);
    setAmount(st.pendingFee > 0 ? st.pendingFee : 10000);
    setSearchQuery('');
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (!selectedStudent || !amount) return;

    setIsProcessing(true);

    setTimeout(() => {
      const referenceNo = paymentMethod === 'UPI' 
        ? `UPI/${Math.floor(1000000000 + Math.random()*9000000000)}` 
        : paymentMethod === 'Cheque'
        ? chequeNo || `CHQ-${Math.floor(100000 + Math.random()*900000)}`
        : `CASH-REC-${Math.floor(1000 + Math.random()*9000)}`;

      const newTxn = addTransaction({
        studentId: selectedStudent.id,
        studentName: selectedStudent.name,
        class: selectedStudent.class,
        amount: Number(amount),
        category: feeCategory,
        method: paymentMethod,
        referenceNo: referenceNo,
        bankName: bankName,
        collectedBy: user?.name || 'Counter Portal'
      });

      setIsProcessing(false);
      setReceiptTxn(newTxn);

      // Trigger Confetti Celebration!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

    }, 1200);
  };

  // Generate & Download PDF Receipt using jsPDF
  const downloadPdfReceipt = (txn) => {
    const doc = new jsPDF();

    // Header
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('GREENWOOD INTERNATIONAL SCHOOL', 15, 20);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('SmartFee AI Digital Receipt & Financial Voucher', 15, 30);

    // Voucher Metadata
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`Receipt ID: ${txn.id}`, 15, 55);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Date & Time: ${txn.date}`, 15, 63);
    doc.text(`Payment Gateway / Mode: ${txn.method}`, 15, 71);
    doc.text(`Reference No: ${txn.referenceNo}`, 15, 79);

    // Student Box
    doc.setFillColor(241, 245, 249);
    doc.rect(15, 88, 180, 30, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text(`Student Name: ${txn.studentName}`, 20, 98);
    doc.setFont('helvetica', 'normal');
    doc.text(`Student ID: ${txn.studentId} | Class: ${txn.class}`, 20, 106);

    // Fee Item Table
    doc.setLineWidth(0.5);
    doc.line(15, 128, 195, 128);
    doc.setFont('helvetica', 'bold');
    doc.text('Fee Description', 20, 136);
    doc.text('Amount (INR)', 160, 136);
    doc.line(15, 142, 195, 142);

    doc.setFont('helvetica', 'normal');
    doc.text(`${txn.category}`, 20, 152);
    doc.text(`INR ${Number(txn.amount).toLocaleString()}`, 160, 152);
    doc.line(15, 160, 195, 160);

    // Total Amount
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('TOTAL PAID:', 110, 175);
    doc.text(`INR ${Number(txn.amount).toLocaleString()}`, 160, 175);

    // Footer Stamp
    doc.setFontSize(9);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(100, 116, 139);
    doc.text('This is an electronically generated receipt verified by SmartFee AI.', 15, 200);
    doc.text(`Collected by: ${txn.collectedBy}`, 15, 206);

    doc.save(`Receipt_${txn.id}_${txn.studentName}.pdf`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">Fee Counter & Receipt Generator</h1>
        <p className="text-xs text-slate-400">Process instant UPI payments, cash counter receipts, and cheque submissions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Student Selection & Payment Form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Step 1: Search & Select Student */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-outfit flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-400" />
              <span>Step 1: Select Student</span>
            </h3>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by student name or STU ID..."
                className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs"
              />
            </div>

            {/* Live Autocomplete List */}
            {searchQuery && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden max-h-48 overflow-y-auto divide-y divide-slate-800">
                {filteredStudents.map((st) => (
                  <div
                    key={st.id}
                    onClick={() => handleSelectStudent(st)}
                    className="p-3 hover:bg-indigo-600/20 cursor-pointer flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <div className="font-bold text-white">{st.name}</div>
                      <div className="text-[10px] text-slate-400">{st.id} • {st.class}</div>
                    </div>
                    <div className="text-amber-400 font-semibold">₹{st.pendingFee.toLocaleString()} Pending</div>
                  </div>
                ))}
              </div>
            )}

            {/* Selected Student Card */}
            {selectedStudent && (
              <div className="p-4 rounded-xl bg-slate-900/80 border border-indigo-500/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-10 h-10 rounded-full object-cover border border-indigo-500" />
                  <div>
                    <h4 className="text-sm font-bold text-white">{selectedStudent.name}</h4>
                    <p className="text-xs text-slate-400">{selectedStudent.id} • {selectedStudent.class}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Current Pending Due</div>
                  <div className="text-base font-extrabold text-amber-400 font-outfit">₹{selectedStudent.pendingFee.toLocaleString()}</div>
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Payment Details & Gateway */}
          {selectedStudent && (
            <motion.form 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handlePaymentSubmit}
              className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-5"
            >
              <h3 className="text-base font-bold text-white font-outfit flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-cyan-400" />
                <span>Step 2: Select Payment Method & Amount</span>
              </h3>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-4 gap-2 p-1.5 bg-slate-900/80 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    paymentMethod === 'UPI' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>UPI QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Cash')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    paymentMethod === 'Cash' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Cash</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Cheque')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    paymentMethod === 'Cheque' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Cheque</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Bank Transfer')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    paymentMethod === 'Bank Transfer' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>Bank</span>
                </button>
              </div>

              {/* Form Inputs */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Collection Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Fee Category</label>
                  <select
                    value={feeCategory}
                    onChange={(e) => setFeeCategory(e.target.value)}
                    className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-900"
                  >
                    <option value="Tuition Fee (Q2)">Tuition Fee (Q2)</option>
                    <option value="Full Annual Settlement">Full Annual Settlement</option>
                    <option value="Transport Fee">Transport Fee</option>
                    <option value="Hostel & Mess">Hostel & Mess</option>
                    <option value="Library & Lab">Library & Lab</option>
                  </select>
                </div>
              </div>

              {/* Cheque Extra Inputs */}
              {paymentMethod === 'Cheque' && (
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Cheque Number</label>
                    <input
                      type="text"
                      required
                      value={chequeNo}
                      onChange={(e) => setChequeNo(e.target.value)}
                      placeholder="e.g. 881920"
                      className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Issuing Bank</label>
                    <input
                      type="text"
                      required
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      placeholder="ICICI Bank / HDFC"
                      className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs"
                    />
                  </div>
                </div>
              )}

              {/* Action Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 rounded-xl text-sm font-semibold text-white gradient-button shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 mt-2"
              >
                {isProcessing ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Confirm & Process Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          )}

        </div>

        {/* Right Column: Dynamic UPI QR Simulator or Generated Receipt */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            
            {receiptTxn ? (
              /* Success Receipt Display */
              <motion.div 
                key="receipt"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-6 rounded-2xl border border-emerald-500/40 space-y-5 text-center relative"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                  <CheckCircle2 className="w-8 h-8 animate-bounce" />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Payment Successful</span>
                  <h3 className="text-2xl font-extrabold text-white font-outfit mt-1">₹{Number(receiptTxn.amount).toLocaleString()}</h3>
                  <p className="text-xs text-slate-400 mt-1">Receipt ID: {receiptTxn.id}</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Student:</span>
                    <span className="font-bold text-white">{receiptTxn.studentName} ({receiptTxn.class})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Payment Mode:</span>
                    <span className="font-semibold text-indigo-300">{receiptTxn.method}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Reference No:</span>
                    <span className="font-mono text-slate-200 text-[11px]">{receiptTxn.referenceNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Collected By:</span>
                    <span className="text-slate-300">{receiptTxn.collectedBy}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => downloadPdfReceipt(receiptTxn)}
                    className="w-full py-3 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF Receipt</span>
                  </button>
                  <button
                    onClick={() => { setReceiptTxn(null); setSelectedStudent(null); }}
                    className="px-4 py-3 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700"
                  >
                    New
                  </button>
                </div>
              </motion.div>
            ) : (
              /* UPI QR Simulator Card */
              <motion.div 
                key="qr"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6 text-center"
              >
                <div>
                  <h3 className="text-base font-bold text-white font-outfit">Dynamic UPI QR Code Gateway</h3>
                  <p className="text-xs text-slate-400 mt-1">Scan with Google Pay, PhonePe, Paytm, or BHIM</p>
                </div>

                <div className="p-6 bg-white rounded-2xl w-48 h-48 mx-auto flex items-center justify-center shadow-xl border-4 border-indigo-500/50">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=greenwood@upi%26pn=GreenwoodSchool%26am=10000"
                    alt="UPI QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="text-xs text-slate-400 space-y-1">
                  <p className="font-semibold text-indigo-300">VPA: greenwood@icici.upi</p>
                  <p>Instant digital confirmation & auto PDF receipt dispatch.</p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
