import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  INITIAL_USERS, 
  INITIAL_STUDENTS, 
  INITIAL_FEE_CATEGORIES, 
  INITIAL_TRANSACTIONS, 
  INITIAL_CHEQUES, 
  AI_INSIGHTS 
} from '../services/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Store user in localStorage for persistence
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('smartfee_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default to Admin for quick demo
  });

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('smartfee_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [feeCategories, setFeeCategories] = useState(() => {
    const saved = localStorage.getItem('smartfee_fee_categories');
    return saved ? JSON.parse(saved) : INITIAL_FEE_CATEGORIES;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('smartfee_txns');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [cheques, setCheques] = useState(() => {
    const saved = localStorage.getItem('smartfee_cheques');
    return saved ? JSON.parse(saved) : INITIAL_CHEQUES;
  });

  const [notifications, setNotifications] = useState([
    { id: 'n1', title: 'Payment Received', message: '₹25,000 via UPI for Aarav Malhotra', time: '10m ago', unread: true },
    { id: 'n2', title: 'Cheque Clearance Due', message: 'Cheque #881920 (ICICI Bank) due for verification today', time: '1h ago', unread: true },
    { id: 'n3', title: 'Defaulter Alert', message: 'Rohan Gupta overdue by > 45 days', time: '3h ago', unread: false },
  ]);

  // Save to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem('smartfee_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('smartfee_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('smartfee_fee_categories', JSON.stringify(feeCategories));
  }, [feeCategories]);

  useEffect(() => {
    localStorage.setItem('smartfee_txns', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('smartfee_cheques', JSON.stringify(cheques));
  }, [cheques]);

  const login = (email, password, targetRole = 'Admin') => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Find matching pre-configured persona or role match
        const found = INITIAL_USERS.find(
          u => (u.email.toLowerCase() === email.toLowerCase() || u.role === targetRole)
        );

        if (found) {
          const userWithRole = { ...found, role: targetRole || found.role };
          setUser(userWithRole);
          resolve(userWithRole);
        } else {
          // Custom generic user created on the fly
          const newUser = {
            id: 'usr_' + Date.now(),
            name: email.split('@')[0].toUpperCase(),
            email: email,
            role: targetRole,
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
            schoolName: 'Greenwood International School'
          };
          setUser(newUser);
          resolve(newUser);
        }
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('smartfee_user');
  };

  // Helper actions
  const addStudent = (studentData) => {
    const newStudent = {
      ...studentData,
      id: 'STU-' + (1000 + students.length + 1),
      paidFee: 0,
      pendingFee: studentData.totalFee || 80000,
      status: 'Pending',
      aiDefaulterRisk: 'Low',
      riskScore: 10,
      riskFactors: ['Newly enrolled'],
      lastPaymentDate: 'N/A'
    };
    setStudents([newStudent, ...students]);
    return newStudent;
  };

  const updateStudent = (id, updatedFields) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updatedFields } : s));
  };

  const addTransaction = (txnData) => {
    const newTxn = {
      ...txnData,
      id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
      date: new Date().toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' }),
      status: txnData.method === 'Cheque' ? 'Pending Verification' : 'Success',
    };
    setTransactions([newTxn, ...transactions]);

    // Update student payment status if successful
    if (newTxn.status === 'Success') {
      setStudents(prev => prev.map(s => {
        if (s.id === newTxn.studentId) {
          const newPaid = Number(s.paidFee) + Number(newTxn.amount);
          const newPending = Math.max(0, Number(s.totalFee) - newPaid);
          const newStatus = newPending === 0 ? 'Paid' : 'Partial';
          return {
            ...s,
            paidFee: newPaid,
            pendingFee: newPending,
            status: newStatus,
            lastPaymentDate: new Date().toISOString().split('T')[0]
          };
        }
        return s;
      }));
    }

    // Add to cheque queue if cheque method
    if (txnData.method === 'Cheque') {
      const newCheque = {
        id: 'CHQ-' + Math.floor(100 + Math.random() * 900),
        chequeNo: txnData.referenceNo || 'CHQ-' + Math.floor(100000 + Math.random() * 900000),
        bankName: txnData.bankName || 'Partner Bank',
        studentName: txnData.studentName,
        studentId: txnData.studentId,
        amount: Number(txnData.amount),
        depositDate: new Date().toISOString().split('T')[0],
        clearanceDate: new Date(Date.now() + 3*24*60*60*1000).toISOString().split('T')[0],
        status: 'Pending',
        remarks: 'Submitted at counter'
      };
      setCheques([newCheque, ...cheques]);
    }

    return newTxn;
  };

  const updateChequeStatus = (chequeId, newStatus, remarks = '') => {
    setCheques(prev => prev.map(c => {
      if (c.id === chequeId) {
        // If cleared, update transaction and student fee
        if (newStatus === 'Cleared') {
          const matchedTxn = transactions.find(t => t.studentId === c.studentId && t.method === 'Cheque');
          if (matchedTxn) {
            setTransactions(tPrev => tPrev.map(t => t.id === matchedTxn.id ? { ...t, status: 'Success' } : t));
          }
          setStudents(sPrev => sPrev.map(s => {
            if (s.id === c.studentId) {
              const newPaid = Number(s.paidFee) + Number(c.amount);
              const newPending = Math.max(0, Number(s.totalFee) - newPaid);
              return {
                ...s,
                paidFee: newPaid,
                pendingFee: newPending,
                status: newPending === 0 ? 'Paid' : 'Partial'
              };
            }
            return s;
          }));
        } else if (newStatus === 'Bounced') {
          setStudents(sPrev => sPrev.map(s => {
            if (s.id === c.studentId) {
              return {
                ...s,
                aiDefaulterRisk: 'High',
                riskScore: Math.min(100, (s.riskScore || 50) + 30),
                riskFactors: [...(s.riskFactors || []), 'Cheque bounce recorded']
              };
            }
            return s;
          }));
        }
        return { ...c, status: newStatus, remarks: remarks || c.remarks };
      }
      return c;
    }));
  };

  const addFeeCategory = (cat) => {
    const newCat = { ...cat, id: 'FC-' + (feeCategories.length + 1).toString().padStart(2, '0') };
    setFeeCategories([...feeCategories, newCat]);
  };

  const deleteFeeCategory = (id) => {
    setFeeCategories(feeCategories.filter(c => c.id !== id));
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      students,
      addStudent,
      updateStudent,
      feeCategories,
      addFeeCategory,
      deleteFeeCategory,
      transactions,
      addTransaction,
      cheques,
      updateChequeStatus,
      notifications,
      aiInsights: AI_INSIGHTS
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
