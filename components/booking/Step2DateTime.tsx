"use client";

import React, { useEffect, useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, CalendarDays, Loader2 } from "lucide-react";

interface Step2Props {
  serviceDuration: number;
  selectedDate: string | null;
  selectedTime: string | null;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const DAYS_AHEAD = parseInt(process.env.NEXT_PUBLIC_BOOKING_ADVANCE_DAYS || "30");
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function Step2DateTime({
  serviceDuration,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  onNext,
  onBack,
}: Step2Props) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return { year: today.getFullYear(), month: today.getMonth() };
  });
  const [slots, setSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  // Build the calendar grid
  const calendarDays = useMemo(() => {
    const { year, month } = currentMonth;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + DAYS_AHEAD);

    const days: Array<{
      date: string;
      day: number;
      isToday: boolean;
      isPast: boolean;
      isFuture: boolean;
      disabled: boolean;
    }> = [];

    // Empty leading cells
    for (let i = 0; i < firstDay; i++) {
      days.push({ date: "", day: 0, isToday: false, isPast: true, isFuture: false, disabled: true });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(year, month, d);
      dateObj.setHours(0, 0, 0, 0);
      const dateStr = `${year}-${(month + 1).toString().padStart(2, "0")}-${d.toString().padStart(2, "0")}`;
      const isToday = dateObj.getTime() === today.getTime();
      const isPast = dateObj < today;
      const isFuture = dateObj > maxDate;

      days.push({
        date: dateStr,
        day: d,
        isToday,
        isPast,
        isFuture,
        disabled: isPast || isFuture,
      });
    }

    return days;
  }, [currentMonth]);

  // Fetch slots when date changes
  useEffect(() => {
    if (!selectedDate) {
      setSlots([]);
      return;
    }

    setLoading(true);
    setIsClosed(false);
    onSelectTime(""); // clear previously selected time

    fetch(`/api/booking/availability?date=${selectedDate}&duration=${serviceDuration}`)
      .then(res => res.json())
      .then(data => {
        if (data.closed) {
          setIsClosed(true);
          setSlots([]);
        } else {
          setSlots(data.slots || []);
        }
      })
      .catch(err => {
        console.error("Failed to load availability:", err);
        setSlots([]);
      })
      .finally(() => setLoading(false));
  }, [selectedDate, serviceDuration]); // eslint-disable-line react-hooks/exhaustive-deps

  const goToPreviousMonth = () => {
    setCurrentMonth(prev => {
      if (prev.month === 0) return { year: prev.year - 1, month: 11 };
      return { year: prev.year, month: prev.month - 1 };
    });
  };

  const goToNextMonth = () => {
    setCurrentMonth(prev => {
      if (prev.month === 11) return { year: prev.year + 1, month: 0 };
      return { year: prev.year, month: prev.month + 1 };
    });
  };

  // Format selected date for display
  const formattedDate = selectedDate
    ? new Date(selectedDate + "T12:00:00").toLocaleDateString("en-CA", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div>
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">
        Choose Date & Time
      </h2>
      <p className="text-text-secondary mb-8">Pick when you'd like to come in.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <div className="bg-bg-card border border-border rounded-xl p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={goToPreviousMonth}
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <h3 className="font-heading text-xl font-bold text-white">
              {MONTH_NAMES[currentMonth.month]} {currentMonth.year}
            </h3>
            <button
              onClick={goToNextMonth}
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAY_NAMES.map(day => (
              <div key={day} className="text-center text-xs font-medium text-text-muted py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((cell, idx) => {
              if (cell.day === 0) {
                return <div key={idx} className="aspect-square" />;
              }

              const isSelected = selectedDate === cell.date;

              return (
                <button
                  key={idx}
                  disabled={cell.disabled}
                  onClick={() => onSelectDate(cell.date)}
                  className={`aspect-square rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center ${
                    cell.disabled
                      ? "text-text-muted/30 cursor-not-allowed"
                      : isSelected
                        ? "bg-gold text-bg font-bold shadow-gold"
                        : cell.isToday
                          ? "bg-gold/20 text-gold border border-gold/30 hover:bg-gold/30"
                          : "text-white hover:bg-bg-elevated hover:text-gold"
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots */}
        <div className="bg-bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <CalendarDays className="w-5 h-5 text-gold" />
            <h3 className="font-heading text-xl font-bold text-white">
              {formattedDate || "Select a date"}
            </h3>
          </div>

          {!selectedDate && (
            <div className="text-center py-16 text-text-muted">
              <CalendarDays className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>Pick a date from the calendar to see available times.</p>
            </div>
          )}

          {selectedDate && loading && (
            <div className="text-center py-16 text-gold">
              <Loader2 className="w-8 h-8 mx-auto animate-spin mb-4" />
              <p>Loading available times...</p>
            </div>
          )}

          {selectedDate && !loading && isClosed && (
            <div className="text-center py-16 text-text-muted">
              <p className="text-lg font-medium">We're closed on this day.</p>
              <p className="text-sm mt-2">Please select another date.</p>
            </div>
          )}

          {selectedDate && !loading && !isClosed && slots.length === 0 && (
            <div className="text-center py-16 text-text-muted">
              <p className="text-lg font-medium">No available slots.</p>
              <p className="text-sm mt-2">Try a different date.</p>
            </div>
          )}

          {selectedDate && !loading && !isClosed && slots.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[320px] overflow-y-auto pr-1">
              {slots.map(slot => {
                const isSelected = selectedTime === slot;
                return (
                  <button
                    key={slot}
                    onClick={() => onSelectTime(slot)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isSelected
                        ? "bg-gold text-bg font-bold shadow-gold"
                        : "bg-bg border border-border text-white hover:border-gold/50 hover:text-gold"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 p-6 bg-bg-card border border-border rounded-lg">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-border text-white rounded-lg hover:border-gold hover:text-gold transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!selectedDate || !selectedTime}
          className="px-8 py-3 bg-gold text-bg font-bold rounded-lg hover:bg-gold-light transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Enter Details →
        </button>
      </div>
    </div>
  );
}
