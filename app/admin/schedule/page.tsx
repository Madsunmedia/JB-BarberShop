"use client";

import React, { useState, useEffect } from "react";
import { Calendar as CalendarIcon, Clock, Lock, Loader2, RefreshCw, XCircle } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

// Generate available times based on actual business hours (9 AM - 8 PM)
const generateTimeSlots = () => {
  const slots = [];
  for (let i = 9; i <= 20; i++) {
    const label12 = i === 12 ? "12" : i > 12 ? `${i - 12}` : `${i}`;
    const ampm = i < 12 ? "AM" : "PM";
    slots.push(`${label12}:00 ${ampm}`);
    if (i < 20) slots.push(`${label12}:30 ${ampm}`);
  }
  return slots;
};
const TIME_SLOTS = generateTimeSlots();

export default function ScheduleManagerPage() {
  const [blocks, setBlocks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [duration, setDuration] = useState(30);
  const [saving, setSaving] = useState(false);

  const fetchBlocks = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/schedule/block");
      const data = await res.json();
      setBlocks(data.blocks || []);
    } catch (error) {
      toast.error("Failed to load blocks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlocks();
  }, []);

  const handleBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return toast.error("Please select a date");

    setSaving(true);
    try {
      const res = await fetch("/api/admin/schedule/block", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, time, duration })
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Time blocked successfully");
        fetchBlocks();
      } else {
        toast.error("Failed to block time");
      }
    } catch (e) {
      toast.error("An error occurred");
    } finally {
      setSaving(false);
    }
  };

  const handleUnblock = async (id: string) => {
    if(!confirm("Remove this block and open the schedule?")) return;
    try {
      // Deleting a pseudo-booking opens the slot back up
      const res = await fetch(`/api/admin/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "cancelled" }) // Effectively unblocks it
      });
      if (res.ok) {
        toast.success("Block removed");
        fetchBlocks();
      }
    } catch (error) {
      toast.error("Failed to remove block");
    }
  }

  return (
    <div className="space-y-8">
      <Toaster position="top-right" />
      <div>
        <h1 className="text-3xl font-heading text-white font-bold">Schedule Manager</h1>
        <p className="text-text-secondary mt-1">Block out chunks of time for breaks, closing early, or holidays.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Block Time Form */}
        <div className="bg-bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6">
            <Lock className="w-5 h-5 text-red-500" /> Block Time
          </h2>
          <form onSubmit={handleBlock} className="space-y-5">
            <div>
              <label className="text-sm text-text-muted mb-2 block flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-gold" /> Select Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full bg-bg border border-border px-4 py-3 rounded-lg text-white focus:outline-none focus:border-gold"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-text-muted mb-2 block flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold" /> Start Time
                </label>
                <select
                  value={time}
                  onChange={e => setTime(e.target.value)}
                  className="w-full bg-bg border border-border px-4 py-3 rounded-lg text-white focus:outline-none focus:border-gold"
                >
                  {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="text-sm text-text-muted mb-2 block">Duration</label>
                <select
                  value={duration}
                  onChange={e => setDuration(parseInt(e.target.value))}
                  className="w-full bg-bg border border-border px-4 py-3 rounded-lg text-white focus:outline-none focus:border-gold"
                >
                  <option value={30}>30 min</option>
                  <option value={60}>1 Hour</option>
                  <option value={90}>1.5 Hours</option>
                  <option value={120}>2 Hours</option>
                  <option value={240}>Half Day (4h)</option>
                  <option value={480}>Full Day (8h)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-3.5 bg-red-600/90 text-white font-bold rounded-lg hover:bg-red-500 transition-all disabled:opacity-70"
            >
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lock className="w-5 h-5" />}
              Block Schedule
            </button>
          </form>
        </div>

        {/* Existing Blocks List */}
        <div className="bg-bg-card border border-border rounded-xl p-6 flex flex-col h-[500px]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2 text-white">
              <CalendarIcon className="w-5 h-5 text-gold" /> Active Blocks
            </h2>
            <button onClick={fetchBlocks} className="text-text-muted hover:text-white transition-colors">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto pr-2">
            {loading ? (
              <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-gold" /></div>
            ) : blocks.length === 0 ? (
              <div className="text-center py-12 text-text-muted text-sm border-2 border-dashed border-border rounded-lg">
                No active blocks. Your schedule is fully open.
              </div>
            ) : (
              <div className="space-y-3">
                {blocks.map((b) => (
                  <div key={b.id} className="flex items-center justify-between p-4 border border-border rounded-lg bg-bg">
                    <div>
                      <p className="text-white font-medium text-sm flex items-center gap-2">
                        {new Date(b.appointmentDate).toISOString().split('T')[0]}
                      </p>
                      <p className="text-text-muted text-sm mt-1 flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-red-500" />
                        {b.appointmentTime} ({b.notes?.split("for ")[1]})
                      </p>
                    </div>
                    <button
                      onClick={() => handleUnblock(b.id)}
                      className="p-1.5 text-text-muted hover:text-green-400 hover:bg-green-500/10 rounded border border-transparent hover:border-green-500/30 transition-all"
                      title="Remove Block"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
