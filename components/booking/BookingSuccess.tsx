"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, MapPin, Phone, CalendarPlus, Scissors, Calendar, Clock, DollarSign, Home } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { createBookingCalendarEvent } from "@/lib/ics";

interface BookingSuccessProps {
  booking: {
    id: string;
    customerName: string;
    serviceName: string;
    servicePrice: number;
    serviceDuration: number;
    appointmentDate: string;
    appointmentTime: string;
    formattedDate: string;
    whatsappNotified: boolean;
    smsNotified: boolean;
  };
}

export default function BookingSuccess({ booking }: BookingSuccessProps) {
  const handleAddToCalendar = () => {
    const icsContent = createBookingCalendarEvent({
      serviceName: booking.serviceName,
      date: booking.appointmentDate,
      time: booking.appointmentTime,
      durationMinutes: booking.serviceDuration,
      price: booking.servicePrice,
    });

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `jb-barbershop-${booking.appointmentDate}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      {/* Success Icon */}
      <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-gold-lg animate-pulse">
        <CheckCircle2 className="w-10 h-10 text-bg" />
      </div>

      <h2 className="font-heading text-3xl md:text-4xl font-black text-white mb-3">
        Booking Confirmed!
      </h2>
      <p className="text-text-secondary text-lg mb-8">
        You're all set, {booking.customerName}. We look forward to seeing you!
      </p>

      {/* Booking Details Card */}
      <div className="bg-bg-card border border-gold/30 rounded-xl p-8 text-left mb-8">
        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 text-sm font-medium">Confirmed</span>
          <span className="ml-auto text-text-muted text-sm">ID: {booking.id}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <Scissors className="w-5 h-5 text-gold mt-0.5" />
            <div>
              <p className="text-text-muted text-sm">Service</p>
              <p className="text-white font-medium">{booking.serviceName}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <DollarSign className="w-5 h-5 text-gold mt-0.5" />
            <div>
              <p className="text-text-muted text-sm">Price</p>
              <p className="text-gold font-bold text-xl">${booking.servicePrice}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-gold mt-0.5" />
            <div>
              <p className="text-text-muted text-sm">Date</p>
              <p className="text-white font-medium">{booking.formattedDate}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-gold mt-0.5" />
            <div>
              <p className="text-text-muted text-sm">Time</p>
              <p className="text-white font-medium">{booking.appointmentTime}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Address Block */}
      <div className="bg-bg-card border border-border rounded-xl p-6 flex items-center gap-4 mb-8 text-left">
        <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
          <MapPin className="w-6 h-6 text-gold" />
        </div>
        <div>
          <p className="text-white font-medium">{BUSINESS.address.street}</p>
          <p className="text-text-secondary text-sm">
            {BUSINESS.address.city}, {BUSINESS.address.province} {BUSINESS.address.postal}
          </p>
        </div>
        <a
          href={BUSINESS.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-gold text-sm font-medium hover:text-gold-light transition-colors shrink-0"
        >
          Get Directions →
        </a>
      </div>

      {/* Notification Status */}
      <div className="flex flex-wrap justify-center gap-3 mb-8 text-sm">
        {booking.whatsappNotified && (
          <span className="flex items-center gap-1.5 bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" /> WhatsApp sent to owner
          </span>
        )}
        {booking.smsNotified && (
          <span className="flex items-center gap-1.5 bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" /> SMS confirmation sent
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleAddToCalendar}
          className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gold text-bg font-bold rounded-lg hover:bg-gold-light transition-all"
        >
          <CalendarPlus className="w-5 h-5" />
          Add to Calendar
        </button>

        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex items-center justify-center gap-2 px-8 py-3.5 border border-border text-white rounded-lg hover:border-gold hover:text-gold transition-colors"
        >
          <Phone className="w-5 h-5" />
          Call Us
        </a>

        <Link
          href="/"
          className="flex items-center justify-center gap-2 px-8 py-3.5 border border-border text-white rounded-lg hover:border-gold hover:text-gold transition-colors"
        >
          <Home className="w-5 h-5" />
          Go Home
        </Link>
      </div>

      {/* Footer Note */}
      <p className="text-text-muted text-sm mt-8">
        Payment is collected at the shop. Cash and card accepted. 
        Need to reschedule? Call us at{" "}
        <a href={`tel:${BUSINESS.phoneTel}`} className="text-gold">{BUSINESS.phoneFormatted}</a>.
      </p>
    </div>
  );
}
