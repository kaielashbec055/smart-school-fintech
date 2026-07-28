import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Search, 
  Plus, 
  Filter, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  UserPlus, 
  Phone, 
  Mail, 
  BookOpen, 
  Award, 
  X,
  CreditCard,
  Database,
  Sparkles,
  Loader2,
  CloudUpload
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StudentManagement() {
  const { students, addStudent, updateStudent, seedAllDummyDataToFirestore, isSeeding } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [successBannerMsg, setSuccessBannerMsg] = useState('');

  // Form State for Add Student
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    class: 'Class 10-A',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    totalFee: 85000,
    scholarship: 0,
    transportRoute: 'None'
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.parentEmail) return;

    // Instant local state + background database save (Zero UI Lag!)
    const res = addStudent({
      ...formData,
      totalFee: Number(formData.totalFee),
      scholarship: Number(formData.scholarship),
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`
    });

    if (res && res.newStudent) {
      // Reset search and filters so newly added student is guaranteed visible immediately
      setSearchQuery('');
      setSelectedClass('All');
      setSelectedStatus('All');

      // Highlight new row
      setRecentlyAddedId(res.newStudent.id);
      setTimeout(() => setRecentlyAddedId(null), 5000);

      setSuccessBannerMsg(`Student "${res.newStudent.name}" (${res.newStudent.id}) added instantly & saved to Firebase database!`);
      setTimeout(() => setSuccessBannerMsg(''), 6000);
    }

    setShowAddModal(false);
    setFormData({
      name: '',
      rollNo: '',
      class: 'Class 10-A',
      parentName: '',
      parentEmail: '',
      parentPhone: '',
      totalFee: 85000,
      scholarship: 0,
      transportRoute: 'None'
    });
  };

  const handleManualSeed = async () => {
    const res = await seedAllDummyDataToFirestore();
    if (res.success) {
      setSuccessBannerMsg('All dummy data successfully seeded into your Firebase Firestore Database!');
      setTimeout(() => setSuccessBannerMsg(''), 6000);
    }
  };

  // Safe Filtered Students List
  const filteredStudents = students.filter((s) => {
    const q = searchQuery.toLowerCase();
    const matchesQuery = (s.name || '').toLowerCase().includes(q) || 
                         (s.id || '').toLowerCase().includes(q) ||
                         (s.rollNo || '').toLowerCase().includes(q);
    const matchesClass = selectedClass === 'All' || s.class === selectedClass;
    const matchesStatus = selectedStatus === 'All' || s.status === selectedStatus;
    return matchesQuery && matchesClass && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">Student Fee Directory</h1>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1.5">
              <Database className="w-3 h-3 text-emerald-400 animate-pulse" />
              <span>Firebase Connected</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Manage student profiles, fee accounts, scholarships, and AI risk scores</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleManualSeed}
            disabled={isSeeding}
            className="px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 hover:border-indigo-500 text-slate-200 transition-all flex items-center gap-2 hover:bg-slate-800"
            title="Populate Firebase database with initial dummy dataset"
          >
            {isSeeding ? (
              <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
            ) : (
              <CloudUpload className="w-4 h-4 text-cyan-400" />
            )}
            <span>{isSeeding ? 'Seeding...' : 'Seed Dummy Data to Firebase'}</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white gradient-button flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition-all hover:scale-105"
          >
            <UserPlus className="w-4 h-4" />
            <span>Enroll New Student</span>
          </button>
        </div>
      </div>

      {/* Animated Success Banner */}
      <AnimatePresence>
        {successBannerMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{successBannerMsg}</span>
            </div>
            <button onClick={() => setSuccessBannerMsg('')} className="text-emerald-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, ID, or roll..."
            className="glass-input w-full pl-10 pr-4 py-2 rounded-xl text-xs placeholder:text-slate-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Class Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:inline">Class:</span>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="glass-input px-3 py-2 rounded-xl text-xs bg-slate-900 border border-slate-800"
            >
              <option value="All">All Classes ({students.length})</option>
              <option value="Class 10-A">Class 10-A</option>
              <option value="Class 10-B">Class 10-B</option>
              <option value="Class 9-A">Class 9-A</option>
              <option value="Class 9-B">Class 9-B</option>
            </select>
          </div>

          {/* Payment Status Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:inline">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="glass-input px-3 py-2 rounded-xl text-xs bg-slate-900 border border-slate-800"
            >
              <option value="All">All Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Partial">Partial</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Directory Table Grid */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-4">Student Info</th>
                <th className="p-4">Class & Roll</th>
                <th className="p-4">Parent Details</th>
                <th className="p-4">Total Fee</th>
                <th className="p-4">Paid / Pending</th>
                <th className="p-4">AI Defaulter Risk</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400 text-xs">
                    No student records found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((st) => (
                  <tr 
                    key={st.id} 
                    className={`transition-colors ${
                      st.id === recentlyAddedId 
                        ? 'bg-emerald-500/10 border-l-4 border-l-emerald-500 animate-pulse' 
                        : 'hover:bg-slate-800/40'
                    }`}
                  >
                    
                    {/* Student Info */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={st.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
                          alt={st.name} 
                          className="w-9 h-9 rounded-full object-cover border border-indigo-500/30" 
                        />
                        <div>
                          <div className="font-bold text-white text-xs flex items-center gap-2">
                            <span>{st.name}</span>
                            {st.id === recentlyAddedId && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-emerald-500 text-white uppercase">New</span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">{st.id}</div>
                        </div>
                      </div>
                    </td>

                    {/* Class & Roll */}
                    <td className="p-4">
                      <div className="font-semibold text-slate-200">{st.class}</div>
                      <div className="text-[10px] text-slate-400">Roll: {st.rollNo || 'N/A'}</div>
                    </td>

                    {/* Parent Details */}
                    <td className="p-4 space-y-0.5">
                      <div className="text-slate-300 font-medium">{st.parentName || 'Parent'}</div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Mail className="w-3 h-3 text-indigo-400" /> {st.parentEmail || 'N/A'}
                      </div>
                    </td>

                    {/* Fee Breakdown */}
                    <td className="p-4 font-semibold text-slate-200">
                      ₹{Number(st.totalFee || 0).toLocaleString()}
                      {Number(st.scholarship || 0) > 0 && (
                        <span className="block text-[9px] text-emerald-400 font-bold">
                          Scholarship -₹{Number(st.scholarship).toLocaleString()}
                        </span>
                      )}
                    </td>

                    {/* Paid / Pending Status */}
                    <td className="p-4">
                      <div className="font-bold text-emerald-400">₹{Number(st.paidFee || 0).toLocaleString()} Paid</div>
                      <div className="text-[10px] text-amber-400">₹{Number(st.pendingFee || 0).toLocaleString()} Pending</div>
                    </td>

                    {/* AI Risk Score */}
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1.5 ${
                        st.aiDefaulterRisk === 'High' 
                          ? 'bg-red-500/10 border border-red-500/30 text-red-400' 
                          : st.aiDefaulterRisk === 'Medium'
                          ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
                          : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          st.aiDefaulterRisk === 'High' ? 'bg-red-500 animate-ping' : st.aiDefaulterRisk === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
                        }`}></span>
                        Risk Score: {st.riskScore || 10}/100 ({st.aiDefaulterRisk || 'Low'})
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedStudent(st)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs transition-all border border-slate-700"
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-lg p-6 rounded-2xl border border-slate-800 shadow-2xl relative space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-lg font-bold text-white font-outfit">Enroll New Student</h3>
                </div>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Student Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Rahul Sharma" 
                      className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Roll Number *</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.rollNo}
                      onChange={(e) => setFormData({...formData, rollNo: e.target.value})}
                      placeholder="e.g. 10A-15" 
                      className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Assign Class</label>
                    <select
                      value={formData.class}
                      onChange={(e) => setFormData({...formData, class: e.target.value})}
                      className="glass-input w-full px-3 py-2 rounded-xl text-xs bg-slate-900"
                    >
                      <option value="Class 10-A">Class 10-A</option>
                      <option value="Class 10-B">Class 10-B</option>
                      <option value="Class 9-A">Class 9-A</option>
                      <option value="Class 9-B">Class 9-B</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Parent Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.parentName}
                      onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                      placeholder="e.g. Vinod Sharma" 
                      className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Parent Email *</label>
                    <input 
                      type="email" 
                      required 
                      value={formData.parentEmail}
                      onChange={(e) => setFormData({...formData, parentEmail: e.target.value})}
                      placeholder="parent@gmail.com" 
                      className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Parent Phone *</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.parentPhone}
                      onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                      placeholder="+91 98765 43210" 
                      className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Total Fee Amount (₹)</label>
                    <input 
                      type="number" 
                      required 
                      value={formData.totalFee}
                      onChange={(e) => setFormData({...formData, totalFee: e.target.value})}
                      className="glass-input w-full px-3 py-2 rounded-xl text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Scholarship Grant (₹)</label>
                    <input 
                      type="number" 
                      value={formData.scholarship}
                      onChange={(e) => setFormData({...formData, scholarship: e.target.value})}
                      className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-xs font-semibold text-white gradient-button mt-4 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25"
                >
                  <span>Save & Generate Student Fee Account</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Student Profile Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-xl p-6 rounded-2xl border border-slate-800 shadow-2xl relative space-y-6"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <img 
                    src={selectedStudent.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
                    alt={selectedStudent.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500" 
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white font-outfit">{selectedStudent.name}</h3>
                    <p className="text-xs text-slate-400">{selectedStudent.id} • {selectedStudent.class}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedStudent(null)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Fee Breakdown Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Total Fee</div>
                  <div className="text-base font-bold text-white">₹{Number(selectedStudent.totalFee || 0).toLocaleString()}</div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                  <div className="text-[10px] text-emerald-400">Total Paid</div>
                  <div className="text-base font-bold text-emerald-400">₹{Number(selectedStudent.paidFee || 0).toLocaleString()}</div>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <div className="text-[10px] text-amber-400">Pending Dues</div>
                  <div className="text-base font-bold text-amber-400">₹{Number(selectedStudent.pendingFee || 0).toLocaleString()}</div>
                </div>
              </div>

              {/* AI Risk Score Analysis */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-indigo-400" />
                    AI Defaulter Forecast Risk
                  </span>
                  <span className="font-bold text-indigo-300">{selectedStudent.riskScore || 10}/100 Score</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 h-full" style={{ width: `${selectedStudent.riskScore || 10}%` }}></div>
                </div>
                <div className="text-[11px] text-slate-400 pt-1">
                  Risk Factors: {(selectedStudent.riskFactors || []).join(', ') || 'No critical flags detected'}
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="px-4 py-2 rounded-xl text-xs bg-slate-800 text-slate-300 hover:bg-slate-700"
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
