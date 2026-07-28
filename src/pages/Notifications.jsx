import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  CreditCard, 
  MessageSquare, 
  Send, 
  Trash2, 
  Filter,
  Check
} from 'lucide-react';

export default function Notifications() {
  const { notifications } = useAuth();
  const [list, setList] = useState(notifications);
  const [filter, setFilter] = useState('All');

  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMsg, setBroadcastMsg] = useState('');

  const handleMarkAllRead = () => {
    setList(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleClearAll = () => {
    setList([]);
  };

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMsg) return;

    const newNotice = {
      id: 'n_' + Date.now(),
      title: broadcastTitle,
      message: broadcastMsg,
      time: 'Just now',
      unread: true
    };

    setList([newNotice, ...list]);
    setBroadcastTitle('');
    setBroadcastMsg('');
    alert('Broadcast notification dispatched to all registered parent phones & portal dashboards!');
  };

  const filteredList = list.filter(n => {
    if (filter === 'Unread') return n.unread;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-cyan-950 border border-indigo-500/30 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/20">
            <Bell className="w-3.5 h-3.5" />
            <span>Communication Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
            Notifications & Dispatch Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track automated payment receipt confirmations, cheque status alerts, and send broadcast SMS/WhatsApp notices.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleMarkAllRead}
            className="py-2 px-3.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Mark All Read</span>
          </button>

          <button
            onClick={handleClearAll}
            className="py-2 px-3.5 rounded-xl text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications Feed */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-slate-800 bg-[#0d1322]/80 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilter('All')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${filter === 'All' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                All Alerts ({list.length})
              </button>
              <button
                onClick={() => setFilter('Unread')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${filter === 'Unread' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Unread ({list.filter(n => n.unread).length})
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-800/60">
            {filteredList.length === 0 ? (
              <div className="py-12 text-center text-slate-500 text-xs">
                No notifications to display.
              </div>
            ) : (
              filteredList.map((n) => (
                <div key={n.id} className={`py-4 px-3 flex items-start gap-4 transition-colors rounded-xl ${n.unread ? 'bg-indigo-950/20' : 'hover:bg-slate-800/30'}`}>
                  <div className={`p-2.5 rounded-xl mt-0.5 ${
                    n.title.includes('Received') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-indigo-500/10 text-indigo-400'
                  }`}>
                    <Bell className="w-4 h-4" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-white">{n.title}</h4>
                      <span className="text-[10px] text-slate-500">{n.time}</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">{n.message}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Broadcast Sender Box */}
        <div className="glass-card p-6 rounded-3xl border border-slate-800 bg-[#0d1322]/80 space-y-4 h-fit">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <MessageSquare className="w-5 h-5 text-indigo-400" />
            <h3 className="font-extrabold text-base text-white font-outfit">School Broadcast Dispatch</h3>
          </div>

          <form onSubmit={handleSendBroadcast} className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="text-slate-300 font-semibold">Notice Title</label>
              <input
                type="text"
                value={broadcastTitle}
                onChange={(e) => setBroadcastTitle(e.target.value)}
                placeholder="e.g. Fee Due Date Extension Notice"
                className="glass-input w-full p-2.5 rounded-xl text-xs"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold">Broadcast Message Body</label>
              <textarea
                value={broadcastMsg}
                onChange={(e) => setBroadcastMsg(e.target.value)}
                rows={4}
                placeholder="Type notice message to send to all parents via WhatsApp & SMS..."
                className="glass-input w-full p-2.5 rounded-xl text-xs"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Broadcast Notice Now</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
