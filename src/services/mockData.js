// Initial Mock Database for SmartFee AI Platform

export const INITIAL_USERS = [
  {
    id: 'usr_admin',
    name: 'Dr. Rajesh Sharma',
    email: 'admin@smartfee.ai',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    schoolName: 'Greenwood International School',
    designation: 'Chief Administrator'
  },
  {
    id: 'usr_student',
    name: 'Aarav Malhotra',
    email: 'student@smartfee.ai',
    role: 'Student',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    schoolName: 'Greenwood International School',
    studentId: 'STU-1001',
    grade: 'Class 10-A'
  },
  {
    id: 'usr_parent',
    name: 'Vikram Malhotra',
    email: 'parent@smartfee.ai',
    role: 'Parent',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    schoolName: 'Greenwood International School',
    children: [
      { studentId: 'STU-1001', name: 'Aarav Malhotra', grade: 'Class 10-A' }
    ]
  }
];

export const INITIAL_STUDENTS = [
  {
    id: 'STU-1001',
    name: 'Aarav Malhotra',
    rollNo: '10A-01',
    class: 'Class 10-A',
    parentName: 'Vikram Malhotra',
    parentEmail: 'parent@smartfee.ai',
    parentPhone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    totalFee: 85000,
    paidFee: 65000,
    pendingFee: 20000,
    scholarship: 5000,
    status: 'Partial',
    aiDefaulterRisk: 'Low', // Low, Medium, High
    riskScore: 18, // 0-100
    riskFactors: ['Timely payment history', 'Scholarship beneficiary'],
    lastPaymentDate: '2026-07-15',
    transportRoute: 'Route #4 - Green Park'
  },
  {
    id: 'STU-1002',
    name: 'Ananya Deshmukh',
    rollNo: '10A-02',
    class: 'Class 10-A',
    parentName: 'Suresh Deshmukh',
    parentEmail: 'suresh.d@gmail.com',
    parentPhone: '+91 98220 11223',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    totalFee: 85000,
    paidFee: 85000,
    pendingFee: 0,
    scholarship: 0,
    status: 'Paid',
    aiDefaulterRisk: 'Low',
    riskScore: 4,
    riskFactors: ['100% on-time payments'],
    lastPaymentDate: '2026-07-10',
    transportRoute: 'None'
  },
  {
    id: 'STU-1003',
    name: 'Rohan Gupta',
    rollNo: '10B-08',
    class: 'Class 10-B',
    parentName: 'Amit Gupta',
    parentEmail: 'amit.gupta@yahoo.com',
    parentPhone: '+91 97112 33445',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    totalFee: 92000,
    paidFee: 30000,
    pendingFee: 62000,
    scholarship: 0,
    status: 'Pending',
    aiDefaulterRisk: 'High',
    riskScore: 88,
    riskFactors: ['Delayed past 2 installments', 'Overdue > 45 days', 'Unresponsive to SMS alerts'],
    lastPaymentDate: '2026-04-12',
    transportRoute: 'Route #2 - Model Town'
  },
  {
    id: 'STU-1004',
    name: 'Sneha Patel',
    rollNo: '9A-14',
    class: 'Class 9-A',
    parentName: 'Ramesh Patel',
    parentEmail: 'ramesh.patel@gmail.com',
    parentPhone: '+91 99887 66554',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    totalFee: 78000,
    paidFee: 40000,
    pendingFee: 38000,
    scholarship: 10000,
    status: 'Partial',
    aiDefaulterRisk: 'Medium',
    riskScore: 54,
    riskFactors: ['Recent cheque bounce recorded', 'Partial payment pending'],
    lastPaymentDate: '2026-06-20',
    transportRoute: 'Route #1 - Civil Lines'
  },
  {
    id: 'STU-1005',
    name: 'Kabir Mehta',
    rollNo: '9A-19',
    class: 'Class 9-A',
    parentName: 'Sunil Mehta',
    parentEmail: 'sunil.mehta@outlook.com',
    parentPhone: '+91 98450 99887',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    totalFee: 78000,
    paidFee: 78000,
    pendingFee: 0,
    scholarship: 0,
    status: 'Paid',
    aiDefaulterRisk: 'Low',
    riskScore: 2,
    riskFactors: ['Early bird payment habit'],
    lastPaymentDate: '2026-07-01',
    transportRoute: 'Route #3 - Saket'
  }
];

export const INITIAL_FEE_CATEGORIES = [
  { id: 'FC-01', name: 'Tuition Fee', amount: 50000, frequency: 'Annual / Installments', description: 'Core academic instruction fee' },
  { id: 'FC-02', name: 'Transport Fee', amount: 12000, frequency: 'Term Wise', description: 'School bus service per term' },
  { id: 'FC-03', name: 'Examination Fee', amount: 3000, frequency: 'Annual', description: 'Board and term exam material fee' },
  { id: 'FC-04', name: 'Library & Digital Lab', amount: 5000, frequency: 'Annual', description: 'Access to physical & digital library resources' },
  { id: 'FC-05', name: 'Hostel & Mess Fee', amount: 45000, frequency: 'Term Wise', description: 'Boarding and nutritional dining services' },
  { id: 'FC-06', name: 'Late Payment Fine', amount: 500, frequency: 'Per Incident', description: 'Penalty for payment past due date' }
];

export const INITIAL_TRANSACTIONS = [
  {
    id: 'TXN-90812',
    studentId: 'STU-1001',
    studentName: 'Aarav Malhotra',
    class: 'Class 10-A',
    amount: 25000,
    category: 'Tuition Fee (Q2)',
    method: 'UPI',
    referenceNo: 'UPI/98123719238',
    status: 'Success',
    date: '2026-07-15 11:34 AM',
    receiptUrl: '#',
    collectedBy: 'Online Portal'
  },
  {
    id: 'TXN-90813',
    studentId: 'STU-1002',
    studentName: 'Ananya Deshmukh',
    class: 'Class 10-A',
    amount: 42500,
    category: 'Full Annual Settlement',
    method: 'Bank Transfer',
    referenceNo: 'HDFC/N29183910',
    status: 'Success',
    date: '2026-07-10 03:15 PM',
    receiptUrl: '#',
    collectedBy: 'Priya Verma (Accountant)'
  },
  {
    id: 'TXN-90814',
    studentId: 'STU-1004',
    studentName: 'Sneha Patel',
    class: 'Class 9-A',
    amount: 20000,
    category: 'Tuition + Transport',
    method: 'Cash',
    referenceNo: 'CASH-REC-4412',
    status: 'Success',
    date: '2026-07-28 09:45 AM',
    receiptUrl: '#',
    collectedBy: 'Priya Verma (Accountant)'
  },
  {
    id: 'TXN-90815',
    studentId: 'STU-1003',
    studentName: 'Rohan Gupta',
    class: 'Class 10-B',
    amount: 15000,
    category: 'Q1 Partial Fee',
    method: 'Cheque',
    referenceNo: 'CHQ-881920 (ICICI Bank)',
    status: 'Pending Verification',
    date: '2026-07-27 02:10 PM',
    receiptUrl: '#',
    collectedBy: 'Priya Verma (Accountant)'
  }
];

export const INITIAL_CHEQUES = [
  {
    id: 'CHQ-101',
    chequeNo: '881920',
    bankName: 'ICICI Bank',
    studentName: 'Rohan Gupta',
    studentId: 'STU-1003',
    amount: 15000,
    depositDate: '2026-07-27',
    clearanceDate: '2026-07-30',
    status: 'Pending', // Pending, Cleared, Bounced
    remarks: 'Awaiting clearance from branch'
  },
  {
    id: 'CHQ-102',
    chequeNo: '441092',
    bankName: 'Axis Bank',
    studentName: 'Sneha Patel',
    studentId: 'STU-1004',
    amount: 10000,
    depositDate: '2026-06-18',
    clearanceDate: '2026-06-20',
    status: 'Bounced',
    remarks: 'Insufficient funds (Fine of ₹500 applied)'
  },
  {
    id: 'CHQ-103',
    chequeNo: '112930',
    bankName: 'State Bank of India',
    studentName: 'Kabir Mehta',
    studentId: 'STU-1005',
    amount: 39000,
    depositDate: '2026-07-01',
    clearanceDate: '2026-07-03',
    status: 'Cleared',
    remarks: 'Funds successfully realized'
  }
];

export const AI_INSIGHTS = [
  {
    id: 'ai-1',
    type: 'warning',
    title: 'High Defaulter Risk Alert',
    description: '3 students in Class 10-B show an 85%+ probability of missing the upcoming Q3 fee deadline based on payment latency pattern.',
    actionLabel: 'Send Auto Reminders'
  },
  {
    id: 'ai-2',
    type: 'success',
    title: 'Revenue Acceleration Detected',
    description: 'UPI online portal payments increased by 42% this month after introducing automated instant WhatsApp receipt links.',
    actionLabel: 'View UPI Analytics'
  },
  {
    id: 'ai-3',
    type: 'info',
    title: 'Transport Fee Reconciliation Optimiser',
    description: '14 students assigned to Route #4 have pending transport fee components totaling ₹1,68,000.',
    actionLabel: 'Reconcile Route #4'
  }
];
