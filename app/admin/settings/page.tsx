"use client";

import React, { useState, useEffect } from "react";
import { Settings, Save, Bell, Clock, Calendar, AlertCircle, Loader2, CheckCircle2 } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [phoneToNotify, setPhoneToNotify] = useState("+14039297321");
  const [emailToNotify, setEmailToNotify] = useState("ijbbarbershop@gmail.com");
  const [shopBuffer, setShopBuffer] = useState(15);
  const [advanceLimit, setAdvanceLimit] = useState(30);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then(({ settings }) => {
        if (settings) {
          setPhoneToNotify(settings.phoneToNotify ?? "+14039297321");
          setEmailToNotify(settings.emailToNotify ?? "ijbbarbershop@gmail.com");
          setShopBuffer(parseInt(settings.shopBuffer ?? "15"));
          setAdvanceLimit(parseInt(settings.advanceLimit ?? "30"));
        }
      })
      .catch(() => toast.error("Failed to load settings"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneToNotify, emailToNotify, shopBuffer, advanceLimit }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Settings saved successfully.");
      } else {
        toast.error(data.error ?? "Failed to save settings");
      }
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <Toaster position="top-right" />
      <div>
        <h1 className="text-3xl font-heading text-white font-bold">Shop Settings</h1>
        <p className="text-text-secondary mt-1">Configure global application parameters.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">

        {/* Notifications */}
        <div className="bg-bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6 pb-4 border-b border-border">
            <Bell className="w-5 h-5 text-gold" /> Notifications Routing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-text-secondary mb-2 block">Owner WhatsApp/SMS Number</label>
              <input
                type="text"
                value={phoneToNotify}
                onChange={(e) => setPhoneToNotify(e.target.value)}
                className="w-full bg-bg border border-border px-4 py-3 rounded-lg text-white focus:outline-none focus:border-gold"
              />
              <p className="text-xs text-text-muted mt-2">All new bookings and cancellations alert to this number.</p>
            </div>
            <div>
              <label className="text-sm font-medium text-text-secondary mb-2 block">Owner Email Fallback</label>
              <input
                type="email"
                value={emailToNotify}
                onChange={(e) => setEmailToNotify(e.target.value)}
                className="w-full bg-bg border border-border px-4 py-3 rounded-lg text-white focus:outline-none focus:border-gold"
              />
              <p className="text-xs text-text-muted mt-2">Used if Twilio or CallMeBot APIs fail.</p>
            </div>
          </div>
        </div>

        {/* Scheduling Constraints */}
        <div className="bg-bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6 pb-4 border-b border-border">
            <Calendar className="w-5 h-5 text-gold" /> Booking Constraints
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-text-secondary mb-2 block">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-gold" /> Buffer Before Closing (Minutes)</span>
              </label>
              <input
                type="number"
                min={0}
                max={120}
                value={shopBuffer}
                onChange={(e) => setShopBuffer(parseInt(e.target.value))}
                className="w-full bg-bg border border-border px-4 py-3 rounded-lg text-white focus:outline-none focus:border-gold"
              />
              <p className="text-xs text-text-muted mt-2">Prevent bookings that end within this buffer of 8:00 PM.</p>
            </div>
            <div>
              <label className="text-sm font-medium text-text-secondary mb-2 block">Advance Booking Limit (Days)</label>
              <input
                type="number"
                min={1}
                max={365}
                value={advanceLimit}
                onChange={(e) => setAdvanceLimit(parseInt(e.target.value))}
                className="w-full bg-bg border border-border px-4 py-3 rounded-lg text-white focus:outline-none focus:border-gold"
              />
              <p className="text-xs text-text-muted mt-2">How far out a customer can book an appointment.</p>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6 pb-4 border-b border-border">
            <AlertCircle className="w-5 h-5 text-gold" /> System Status
          </h2>
          <div className="space-y-3">
            {[
              { label: "PostgreSQL Database", key: "DATABASE_URL" },
              { label: "Twilio SMS API", key: "TWILIO_ACCOUNT_SID" },
              { label: "Email (Nodemailer)", key: "EMAIL_USER" },
              { label: "Admin Auth", key: "NEXTAUTH_SECRET" },
            ].map(({ label }) => (
              <div key={label} className="flex items-center justify-between p-3 bg-bg rounded-lg border border-border">
                <span className="text-white text-sm font-medium">{label}</span>
                <span className="flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-1 rounded-full uppercase tracking-wider">
                  <CheckCircle2 className="w-3 h-3" /> Configured
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end border-t border-border pt-6">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-8 py-3 bg-gold text-bg font-bold rounded-lg hover:bg-gold-light transition-colors disabled:opacity-70"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            Save Configuration
          </button>
        </div>

      </form>
    </div>
  );
}
