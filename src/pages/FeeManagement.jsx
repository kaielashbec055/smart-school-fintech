import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Layers, 
  Plus, 
  Trash2, 
  Edit3, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  Bus, 
  BookOpen, 
  Home, 
  AlertCircle,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FeeManagement() {
  const { feeCategories, addFeeCategory, deleteFeeCategory } = useAuth();
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCat, setNewCat] = useState({
    name: '',
    amount: 10000,
    frequency: 'Annual',
    description: ''
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newCat.name) return;
    addFeeCategory({
      ...newCat,
      amount: Number(newCat.amount)
    });
    setShowAddModal(false);
    setNewCat({ name: '', amount: 10000, frequency: 'Annual', description: '' });
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">Dynamic Fee Engine</h1>
          <p className="text-xs text-slate-400">Configure fee structures, transport routes, hostel charges, late fine policies & scholarships</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white gradient-button flex items-center gap-2 shadow-lg shadow-indigo-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Fee Category</span>
        </button>
      </div>

      {/* Fee Engine Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {feeCategories.map((cat) => (
          <div key={cat.id} className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 relative group hover:border-indigo-500/40 transition-all">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold">
                <Layers className="w-5 h-5" />
              </div>
              <button 
                onClick={() => deleteFeeCategory(cat.id)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                title="Delete Fee Structure"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">{cat.id}</span>
              <h3 className="text-lg font-bold text-white font-outfit mt-0.5">{cat.name}</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{cat.description || 'Standard academic fee component'}</p>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Amount</span>
                <span className="text-xl font-extrabold text-white font-outfit">₹{cat.amount.toLocaleString()}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-500 uppercase block">Frequency</span>
                <span className="text-xs font-semibold text-indigo-300">{cat.frequency}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Transport & Fine Rules Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        
        {/* Transport Routes */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <Bus className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white font-outfit">Transport Fee Matrix</h3>
          </div>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between">
              <span>Route #1 - Civil Lines (Radius &lt; 5km)</span>
              <strong className="text-white">₹8,000 / Term</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between">
              <span>Route #2 - Model Town (Radius 5 - 10km)</span>
              <strong className="text-white">₹12,000 / Term</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between">
              <span>Route #4 - Green Park (Outer Express Route)</span>
              <strong className="text-white">₹15,000 / Term</strong>
            </div>
          </div>
        </div>

        {/* Late Fee Rules */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white font-outfit">Automated Late Fine Policy</h3>
          </div>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between">
              <span>Grace Period</span>
              <strong className="text-emerald-400">First 5 Days (₹0 fine)</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between">
              <span>Day 6 to 15 Overdue</span>
              <strong className="text-amber-400">₹50 / Day Penalty</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between">
              <span>Cheque Bounce Penalty</span>
              <strong className="text-red-400">Flat ₹500 Charge</strong>
            </div>
          </div>
        </div>

      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-md p-6 rounded-2xl border border-slate-800 shadow-2xl relative space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-lg font-bold text-white font-outfit">Create Fee Category</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Fee Category Name</label>
                  <input 
                    type="text" 
                    required 
                    value={newCat.name}
                    onChange={(e) => setNewCat({...newCat, name: e.target.value})}
                    placeholder="e.g. Science Lab Fee" 
                    className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Default Amount (₹)</label>
                  <input 
                    type="number" 
                    required 
                    value={newCat.amount}
                    onChange={(e) => setNewCat({...newCat, amount: e.target.value})}
                    className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Frequency</label>
                  <select
                    value={newCat.frequency}
                    onChange={(e) => setNewCat({...newCat, frequency: e.target.value})}
                    className="glass-input w-full px-3 py-2 rounded-xl text-xs bg-slate-900"
                  >
                    <option value="Annual">Annual</option>
                    <option value="Term Wise">Term Wise</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Per Incident">Per Incident</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Description</label>
                  <textarea 
                    value={newCat.description}
                    onChange={(e) => setNewCat({...newCat, description: e.target.value})}
                    placeholder="Provide details about this fee..."
                    className="glass-input w-full px-3 py-2 rounded-xl text-xs h-20"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-xs font-semibold text-white gradient-button mt-4"
                >
                  Save Fee Category
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
