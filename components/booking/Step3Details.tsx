"use client";

import React, { useState } from "react";
import { User, Phone, Mail, Scissors, Calendar, Clock, DollarSign, Loader2 } from "lucide-react";

interface Step3Props {
  serviceName: string;
  servicePrice: number;
  serviceDuration: number;
  addonName?: string;
  addonPrice?: number;
  selectedDate: string;
  selectedTime: string;
  onBack: () => void;
  onSubmit: (details: { name: string; phone: string; email: string }) => Promise<void>;
}

export default function Step3Details({
  serviceName,
  servicePrice,
  serviceDuration,
  addonName,
  addonPrice,
  selectedDate,
  selectedTime,
  onBack,
  onSubmit,
}: Step3Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const totalPrice = servicePrice + (addonPrice || 0);

  const formattedDate = new Date(selectedDate + "T12:00:00").toLocaleDateString("en-CA", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({ name: name.trim(), phone: phone.trim(), email: email.trim() });
    } catch (err: any) {
      setError(err.message || "Failed to create booking. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">
        Your Details & Confirm
      </h2>
      <p className="text-text-secondary mb-8">Almost done — just a few details and you're booked.</p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-5">
          {/* Name */}
          <div>
            <label htmlFor="book-name" className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <User className="w-4 h-4 text-gold" />
              Full Name *
            </label>
            <input
              id="book-name"
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full bg-bg-card border border-border rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="book-phone" className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <Phone className="w-4 h-4 text-gold" />
              Phone Number *
            </label>
            <input
              id="book-phone"
              type="tel"
              required
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="+1 403 555 1234"
              className="w-full bg-bg-card border border-border rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
            />
          </div>

          {/* Email (optional) */}
          <div>
            <label htmlFor="book-email" className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <Mail className="w-4 h-4 text-gold" />
              Email <span className="text-text-muted">(optional)</span>
            </label>
            <input
              id="book-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="john@example.com"
              className="w-full bg-bg-card border border-border rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
              {error}
            </div>
          )}

          <p className="text-text-muted text-xs">
            We'll send a confirmation to your phone. Your info is only used for booking.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-3.5 border border-border text-white rounded-lg hover:border-gold hover:text-gold transition-colors order-2 sm:order-1"
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-3.5 bg-gold text-bg font-bold text-lg rounded-lg hover:bg-gold-light transition-all disabled:opacity-70 disabled:cursor-wait order-1 sm:order-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Booking...
                </>
              ) : (
                "Confirm Booking ✓"
              )}
            </button>
          </div>
        </form>

        {/* Summary Card */}
        <div className="lg:col-span-2">
          <div className="bg-bg-card border border-gold/20 rounded-xl p-6 sticky top-32">
            <h3 className="font-heading text-lg font-bold text-gold mb-5">Booking Summary</h3>

            <div className="space-y-4 mb-6 pb-6 border-b border-border">
              <div className="flex items-start gap-3">
                <Scissors className="w-4 h-4 text-gold mt-0.5" />
                <div>
                  <p className="text-white font-medium">{serviceName}</p>
                  {addonName && (
                    <p className="text-text-secondary text-sm">+ {addonName}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-gold" />
                <p className="text-white">{formattedDate}</p>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold" />
                <p className="text-white">{selectedTime} · {serviceDuration} min</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-text-secondary font-medium">Total</span>
              <div className="flex items-center gap-1 text-gold text-2xl font-bold">
                <DollarSign className="w-5 h-5" />
                <span>{totalPrice}</span>
              </div>
            </div>

            <p className="text-text-muted text-xs mt-4">Payment at the shop. Cash & card accepted.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
