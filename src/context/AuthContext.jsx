import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AI_INSIGHTS } from '../services/mockData';
import {
  loginWithAPI,
  fetchStudents, createStudent, updateStudentAPI, deleteStudentAPI,
  fetchFeeCategories, createFeeCategory, deleteFeeCategoryAPI,
  fetchTransactions, createTransaction, updateTransactionAPI,
  fetchCheques, createCheque, updateChequeAPI,
  checkHealth
} from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [dbConnected, setDbConnected] = useState(false);
  const [loading, setLoading]         = useState(true);

  // ── User ───────────────────────────────────────────────────────────────────
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('smartfee_user')) || null; }
    catch { return null; }
  });

  // ── Core Data ──────────────────────────────────────────────────────────────
  const [students,       setStudents]       = useState([]);
  const [feeCategories,  setFeeCategories]  = useState([]);
  const [transactions,   setTransactions]   = useState([]);
  const [cheques,        setCheques]        = useState([]);

  const [notifications] = useState([
    { id: 'n1', title: 'Payment Received',    message: '₹25,000 via UPI for Aarav Malhotra',          time: '10m ago', unread: true  },
    { id: 'n2', title: 'Cheque Clearance Due',message: 'Cheque #881920 (ICICI Bank) due today',        time: '1h ago',  unread: true  },
    { id: 'n3', title: 'Defaulter Alert',      message: 'Rohan Gupta overdue by > 45 days',            time: '3h ago',  unread: false },
  ]);

  // ── Load all data from MongoDB API on mount ────────────────────────────────
  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      // Check backend health first
      await checkHealth();
      setDbConnected(true);

      const [s, f, t, c] = await Promise.all([
        fetchStudents(),
        fetchFeeCategories(),
        fetchTransactions(),
        fetchCheques(),
      ]);
      if (s?.length)  setStudents(s);
      if (f?.length)  setFeeCategories(f);
      if (t?.length)  setTransactions(t);
      if (c?.length)  setCheques(c);
    } catch (e) {
      console.warn('Backend not reachable — running in offline mode:', e.message);
      setDbConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAllData(); }, [loadAllData]);

  // ── Auth ───────────────────────────────────────────────────────────────────
  const login = async (email, password, targetRole = 'Admin') => {
    try {
      const res = await loginWithAPI(email, targetRole);
      if (res.success && res.user) {
        setUser(res.user);
        localStorage.setItem('smartfee_user', JSON.stringify(res.user));
        return res.user;
      }
    } catch (e) {
      console.warn('API login failed, using demo mode');
    }
    // Demo fallback
    const demoUser = {
      id: 'usr_' + Date.now(),
      name: email.split('@')[0].toUpperCase(),
      email,
      role: targetRole,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      schoolName: 'Greenwood International School'
    };
    setUser(demoUser);
    localStorage.setItem('smartfee_user', JSON.stringify(demoUser));
    return demoUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('smartfee_user');
  };

  // ── Students ───────────────────────────────────────────────────────────────
  const addStudent = async (studentData) => {
    const nextNum  = students.length + 1001;
    const id       = studentData.id || `STU-${nextNum}`;
    const totalFee = Number(studentData.totalFee || 85000);
    const paidFee  = Number(studentData.paidFee  || 0);
    const pending  = Math.max(0, totalFee - paidFee);

    const newStudent = {
      id,
      name:           studentData.name        || 'New Student',
      rollNo:         studentData.rollNo       || `RN-${Math.floor(10 + Math.random() * 90)}`,
      class:          studentData.class        || 'Class 10-A',
      parentName:     studentData.parentName   || 'Parent',
      parentEmail:    studentData.parentEmail  || 'parent@gmail.com',
      parentPhone:    studentData.parentPhone  || '+91 98765 43210',
      avatar:         studentData.avatar       || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      totalFee, paidFee,
      pendingFee:     pending,
      scholarship:    Number(studentData.scholarship || 0),
      status:         pending === 0 ? 'Paid' : paidFee > 0 ? 'Partial' : 'Pending',
      aiDefaulterRisk:'Low',
      riskScore:      10,
      riskFactors:    ['Newly enrolled student'],
      lastPaymentDate:studentData.lastPaymentDate || 'N/A',
      transportRoute: studentData.transportRoute  || 'None'
    };

    // Instant UI update
    setStudents(prev => [newStudent, ...prev.filter(s => s.id !== newStudent.id)]);

    // Persist to MongoDB
    try { await createStudent(newStudent); }
    catch (e) { console.warn('Failed to save student to DB:', e.message); }

    return { newStudent, success: true };
  };

  const updateStudent = async (id, updatedFields) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== id) return s;
      const updated = { ...s, ...updatedFields };
      updateStudentAPI(id, updated).catch(e => console.warn('Student update error:', e.message));
      return updated;
    }));
  };

  const deleteStudent = async (id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    try { await deleteStudentAPI(id); }
    catch (e) { console.warn('Failed to delete student from DB:', e.message); }
  };

  // ── Transactions ───────────────────────────────────────────────────────────
  const addTransaction = async (txnData) => {
    const txnId  = 'TXN-' + Math.floor(10000 + Math.random() * 90000);
    const newTxn = {
      ...txnData,
      id:     txnId,
      date:   new Date().toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' }),
      status: txnData.method === 'Cheque' ? 'Pending Verification' : 'Success',
    };

    setTransactions(prev => [newTxn, ...prev]);

    // Update student fee balance if successful
    if (newTxn.status === 'Success') {
      setStudents(prev => prev.map(s => {
        if (s.id !== newTxn.studentId) return s;
        const newPaid    = Number(s.paidFee) + Number(newTxn.amount);
        const newPending = Math.max(0, Number(s.totalFee) - newPaid);
        const updated    = { ...s, paidFee: newPaid, pendingFee: newPending, status: newPending === 0 ? 'Paid' : 'Partial', lastPaymentDate: new Date().toISOString().split('T')[0] };
        updateStudentAPI(s.id, updated).catch(() => {});
        return updated;
      }));
    }

    // Add cheque record if cheque payment
    if (txnData.method === 'Cheque') {
      const chqId  = 'CHQ-' + Math.floor(100 + Math.random() * 900);
      const newChq = {
        id: chqId,
        chequeNo:      txnData.referenceNo || 'CHQ-' + Math.floor(100000 + Math.random() * 900000),
        bankName:      txnData.bankName    || 'Partner Bank',
        studentName:   txnData.studentName,
        studentId:     txnData.studentId,
        amount:        Number(txnData.amount),
        depositDate:   new Date().toISOString().split('T')[0],
        clearanceDate: new Date(Date.now() + 3 * 864e5).toISOString().split('T')[0],
        status:        'Pending',
        remarks:       'Submitted at counter'
      };
      setCheques(prev => [newChq, ...prev]);
      createCheque(newChq).catch(() => {});
    }

    // Persist transaction
    try { await createTransaction(newTxn); }
    catch (e) { console.warn('Failed to save transaction:', e.message); }

    return newTxn;
  };

  // ── Cheques ────────────────────────────────────────────────────────────────
  const updateChequeStatus = (chequeId, newStatus, remarks = '') => {
    setCheques(prev => prev.map(c => {
      if (c.id !== chequeId) return c;
      const updated = { ...c, status: newStatus, remarks: remarks || c.remarks };
      updateChequeAPI(chequeId, updated).catch(() => {});

      if (newStatus === 'Cleared') {
        // Mark related transaction as Success
        setTransactions(tPrev => tPrev.map(t => {
          if (t.studentId === c.studentId && t.method === 'Cheque' && t.status !== 'Success') {
            const uTxn = { ...t, status: 'Success' };
            updateTransactionAPI(t.id, uTxn).catch(() => {});
            return uTxn;
          }
          return t;
        }));
        // Update student balance
        setStudents(sPrev => sPrev.map(s => {
          if (s.id !== c.studentId) return s;
          const newPaid    = Number(s.paidFee) + Number(c.amount);
          const newPending = Math.max(0, Number(s.totalFee) - newPaid);
          const us = { ...s, paidFee: newPaid, pendingFee: newPending, status: newPending === 0 ? 'Paid' : 'Partial' };
          updateStudentAPI(s.id, us).catch(() => {});
          return us;
        }));
      } else if (newStatus === 'Bounced') {
        setStudents(sPrev => sPrev.map(s => {
          if (s.id !== c.studentId) return s;
          const us = { ...s, aiDefaulterRisk: 'High', riskScore: Math.min(100, (s.riskScore || 50) + 30), riskFactors: [...(s.riskFactors || []), 'Cheque bounce recorded'] };
          updateStudentAPI(s.id, us).catch(() => {});
          return us;
        }));
      }

      return updated;
    }));
  };

  // ── Fee Categories ─────────────────────────────────────────────────────────
  const addFeeCategory = async (cat) => {
    const id     = 'FC-' + (feeCategories.length + 1).toString().padStart(2, '0');
    const newCat = { ...cat, id };
    setFeeCategories(prev => [...prev, newCat]);
    try { await createFeeCategory(newCat); }
    catch (e) { console.warn('Failed to save fee category:', e.message); }
  };

  const deleteFeeCategory = async (id) => {
    setFeeCategories(prev => prev.filter(c => c.id !== id));
    try { await deleteFeeCategoryAPI(id); }
    catch (e) { console.warn('Failed to delete fee category:', e.message); }
  };

  // ── Context Value ──────────────────────────────────────────────────────────
  return (
    <AuthContext.Provider value={{
      user, login, logout,
      dbConnected, loading,
      students, addStudent, updateStudent, deleteStudent,
      feeCategories, addFeeCategory, deleteFeeCategory,
      transactions, addTransaction,
      cheques, updateChequeStatus,
      notifications,
      aiInsights: AI_INSIGHTS,
      refreshData: loadAllData
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
