// MongoDB API Service
// Replaces firebase.js — all calls go to the Express backend

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic fetch helper
async function apiFetch(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(err.error || 'API Error');
    }
    return res.json();
  } catch (e) {
    console.warn(`API call failed [${endpoint}]:`, e.message);
    throw e;
  }
}

// ── Auth ──────────────────────────────────────────────────────────────────────
export const loginWithAPI = async (email, role) => {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, role })
  });
};

// ── Students ──────────────────────────────────────────────────────────────────
export const fetchStudents = () => apiFetch('/students');

export const createStudent = (data) =>
  apiFetch('/students', { method: 'POST', body: JSON.stringify(data) });

export const updateStudentAPI = (id, data) =>
  apiFetch(`/students/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteStudentAPI = (id) =>
  apiFetch(`/students/${id}`, { method: 'DELETE' });

// ── Fee Categories ────────────────────────────────────────────────────────────
export const fetchFeeCategories = () => apiFetch('/fee-categories');

export const createFeeCategory = (data) =>
  apiFetch('/fee-categories', { method: 'POST', body: JSON.stringify(data) });

export const updateFeeCategoryAPI = (id, data) =>
  apiFetch(`/fee-categories/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteFeeCategoryAPI = (id) =>
  apiFetch(`/fee-categories/${id}`, { method: 'DELETE' });

// ── Transactions ──────────────────────────────────────────────────────────────
export const fetchTransactions = () => apiFetch('/transactions');

export const createTransaction = (data) =>
  apiFetch('/transactions', { method: 'POST', body: JSON.stringify(data) });

export const updateTransactionAPI = (id, data) =>
  apiFetch(`/transactions/${id}`, { method: 'PUT', body: JSON.stringify(data) });

// ── Cheques ───────────────────────────────────────────────────────────────────
export const fetchCheques = () => apiFetch('/cheques');

export const createCheque = (data) =>
  apiFetch('/cheques', { method: 'POST', body: JSON.stringify(data) });

export const updateChequeAPI = (id, data) =>
  apiFetch(`/cheques/${id}`, { method: 'PUT', body: JSON.stringify(data) });

// ── Users ─────────────────────────────────────────────────────────────────────
export const fetchUsers = () => apiFetch('/users');

export const upsertUser = (data) =>
  apiFetch('/users', { method: 'POST', body: JSON.stringify(data) });

// ── Health ────────────────────────────────────────────────────────────────────
export const checkHealth = () => apiFetch('/health');
