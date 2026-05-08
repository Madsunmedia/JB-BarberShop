"use client";

import React, { useState, useEffect, useMemo } from "react";
import { MessageSquare, Users, Send, Clock, PlayCircle, Plus, Loader2, RefreshCw } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const TEMPLATES = [
  {
    name: "Weekend Offer",
    text: "🎉 This weekend only: 15% off all services at JB Barbershop Lethbridge! Book now: jbbarbershop.ca or call 403-929-7321"
  },
  {
    name: "Win-Back",
    text: "👋 Hi there! It's been a while. We miss you at JB Barbershop! Book your next cut this week: jbbarbershop.ca"
  },
  {
    name: "New Service",
    text: "✨ New at JB Barbershop: Luxury Facials for Men — only $50! Deep cleanse, exfoliate, relax. Book: jbbarbershop.ca"
  },
  {
    name: "Holiday",
    text: "🎄 Happy Holidays! JB Barbershop is open through the holidays. Look sharp for the season — book now: jbbarbershop.ca"
  }
];

export default function SMSBroadcastPage() {
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("all");
  const [manualNumbers, setManualNumbers] = useState("");
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("");
  
  const [sending, setSending] = useState(false);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [dbStats, setDbStats] = useState({ all: 0, recent30: 0, winback60: 0 });
  const [loadingHistory, setLoadingHistory] = useState(true);

  const fetchStatsAndHistory = async () => {
    try {
      const res = await fetch("/api/admin/broadcast");
      if (res.ok) {
        const data = await res.json();
        setCampaigns(data.campaigns || []);
        setDbStats(data.stats || { all: 0, recent30: 0, winback60: 0 });
      }
    } catch (e) {
      console.error("Failed to load campaign data", e);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchStatsAndHistory();
  }, []);

  const handleTemplateClick = (text: string) => {
    setMessage(text);
  };

  const currentCount = useMemo(() => {
    if (audience === "all") return dbStats.all;
    if (audience === "recent") return dbStats.recent30;
    if (audience === "winback") return dbStats.winback60;
    if (audience === "manual") {
      return manualNumbers.split(",").map(n => n.trim()).filter(n => n.length >= 10).length;
    }
    return 0;
  }, [audience, dbStats, manualNumbers]);

  const handleSend = async () => {
    if (!message.trim()) return toast.error("Message cannot be empty.");
    if (audience === "manual" && currentCount === 0) return toast.error("Enter at least one valid number.");
    
    if (!confirm(`Are you sure you want to send this message to ${currentCount} recipients?`)) return;

    setSending(true);
    try {
      const res = await fetch("/api/admin/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          audience,
          manualNumbers: audience === "manual" ? manualNumbers : undefined,
          scheduledAt: isScheduled && scheduleDate ? new Date(scheduleDate).toISOString() : null
        })
      });

      const data = await res.json();
      if (data.success) {
        toast.success(isScheduled ? "Campaign scheduled!" : "Campaign sent successfully!");
        setMessage("");
        fetchStatsAndHistory();
      } else {
        toast.error(data.error || "Failed to send broadcast");
      }
    } catch (e) {
      toast.error("An error occurred");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-8">
      <Toaster position="top-right" />
      <div>
        <h1 className="text-3xl font-heading text-white font-bold">SMS Broadcast</h1>
        <p className="text-text-secondary mt-1">Send mass marketing texts to your client base to drive bookings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Composer */}
        <div className="bg-bg-card border border-border rounded-xl p-6 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <MessageSquare className="w-5 h-5 text-gold" /> Compose Message
          </h2>
          
          {/* Templates */}
          <div>
            <label className="text-sm text-text-muted mb-2 block">Quick Templates</label>
            <div className="flex flex-wrap gap-2">
              {TEMPLATES.map((t, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTemplateClick(t.text)}
                  className="px-3 py-1.5 text-xs border border-border rounded-full hover:border-gold hover:text-gold transition-colors bg-bg"
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          {/* Text Area */}
          <div>
            <textarea
              className="w-full h-32 bg-bg border border-border rounded-lg p-4 text-white focus:outline-none focus:border-gold resize-none"
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={160}
            />
            <div className={`text-right text-xs mt-1 ${message.length >= 160 ? "text-red-400" : "text-text-muted"}`}>
              {message.length} / 160 characters (1 SMS credit)
            </div>
          </div>

          {/* Audience */}
          <div>
            <label className="text-sm text-text-muted mb-2 block">Select Audience</label>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold"
            >
              <option value="all">All Clients ({dbStats.all})</option>
              <option value="recent">Recent (Visited in last 30 days) ({dbStats.recent30})</option>
              <option value="winback">Win-back (No visits in 60+ days) ({dbStats.winback60})</option>
              <option value="manual">Manual Entry</option>
            </select>
          </div>

          {audience === "manual" && (
            <div>
              <input
                type="text"
                placeholder="Comma separated numbers (e.g. +14035551234, +14035559876)"
                value={manualNumbers}
                onChange={(e) => setManualNumbers(e.target.value)}
                className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold text-sm"
              />
            </div>
          )}

          {/* Schedule */}
          <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-bg">
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                id="schedule" 
                checked={isScheduled} 
                onChange={(e) => setIsScheduled(e.target.checked)}
                className="w-4 h-4 accent-gold"
              />
              <label htmlFor="schedule" className="text-sm text-white">Schedule for later</label>
            </div>
            {isScheduled && (
              <input 
                type="datetime-local" 
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
                className="bg-bg-card border border-border rounded px-2 py-1 text-sm text-white focus:border-gold outline-none"
              />
            )}
          </div>

          {/* Preview & Submit */}
          <div className="pt-4 border-t border-border flex items-center justify-between">
            <div className="text-sm">
              <span className="text-text-muted">Sending to: </span>
              <span className="text-gold font-bold">{currentCount} recipients</span>
            </div>
            <button
              onClick={handleSend}
              disabled={sending || message.trim() === ""}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-50"
            >
              {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : isScheduled ? <Clock className="w-5 h-5" /> : <Send className="w-5 h-5" />}
              {isScheduled ? "Schedule" : "Send Now"}
            </button>
          </div>
        </div>

        {/* History */}
        <div className="bg-bg-card border border-border rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2 text-white">
              <PlayCircle className="w-5 h-5 text-gold" /> Campaign History
            </h2>
            <button onClick={fetchStatsAndHistory} className="text-text-muted hover:text-white transition-colors">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loadingHistory ? (
               <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-gold" /></div>
            ) : campaigns.length === 0 ? (
               <div className="text-center py-12 text-text-muted text-sm border-2 border-dashed border-border rounded-lg">
                 No campaigns sent yet.
               </div>
            ) : (
              <div className="space-y-4 pr-2">
                {campaigns.map((camp) => (
                  <div key={camp.id} className="border border-border rounded-lg p-4 bg-bg hover:border-border/80 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${
                        camp.status === 'sent' ? 'bg-green-500/10 text-green-400' :
                        camp.status === 'scheduled' ? 'bg-blue-500/10 text-blue-400' :
                        'bg-gray-500/10 text-gray-400'
                      }`}>
                        {camp.status}
                      </span>
                      <span className="text-xs text-text-muted">
                        {new Date(camp.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-white mb-3 line-clamp-2">{camp.message}</p>
                    <div className="flex justify-between text-xs text-text-muted">
                      <span>Audience: {camp.audience}</span>
                      <span>{camp.recipientCount} recipients</span>
                    </div>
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
