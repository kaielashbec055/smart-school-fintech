import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, getDocs } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB5NmkPVUvXeTr1WXytsfzahQIQheRWM5k",
  authDomain: "school-ba3ce.firebaseapp.com",
  projectId: "school-ba3ce",
  storageBucket: "school-ba3ce.firebasestorage.app",
  messagingSenderId: "594924945907",
  appId: "1:594924945907:web:787048acce039062d1d286"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const INITIAL_STUDENTS = [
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
    aiDefaulterRisk: 'Low',
    riskScore: 18,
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
    riskFactors: ['Delayed past 2 installments', 'Overdue > 45 days'],
    lastPaymentDate: '2026-04-12',
    transportRoute: 'Route #2 - Model Town'
  }
];

const INITIAL_FEE_CATEGORIES = [
  { id: 'FC-01', name: 'Tuition Fee', amount: 50000, frequency: 'Annual / Installments', description: 'Core academic instruction fee' },
  { id: 'FC-02', name: 'Transport Fee', amount: 12000, frequency: 'Term Wise', description: 'School bus service per term' },
  { id: 'FC-03', name: 'Examination Fee', amount: 3000, frequency: 'Annual', description: 'Board and term exam material fee' }
];

async function seed() {
  console.log('Testing Firestore Connection...');
  try {
    for (const student of INITIAL_STUDENTS) {
      console.log(`Writing student ${student.id} (${student.name})...`);
      await setDoc(doc(db, 'students', student.id), student);
    }
    for (const cat of INITIAL_FEE_CATEGORIES) {
      console.log(`Writing fee category ${cat.id} (${cat.name})...`);
      await setDoc(doc(db, 'feeCategories', cat.id), cat);
    }
    console.log('SUCCESS: All dummy data written to Firebase Cloud Firestore!');
    process.exit(0);
  } catch (err) {
    console.error('FIRESTORE WRITE ERROR:', err.message);
    console.error('Code:', err.code);
    process.exit(1);
  }
}

seed();
