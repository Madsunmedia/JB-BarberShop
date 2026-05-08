"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Scissors, Calendar, UserCheck, CheckCircle2 } from "lucide-react";
import Step1Service from "@/components/booking/Step1Service";
import Step2DateTime from "@/components/booking/Step2DateTime";
import Step3Details from "@/components/booking/Step3Details";
import BookingSuccess from "@/components/booking/BookingSuccess";

type BookingResult = {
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

const STEPS = [
  { id: 1, label: "Service", icon: Scissors },
  { id: 2, label: "Date & Time", icon: Calendar },
  { id: 3, label: "Confirm", icon: UserCheck },
];

export default function BookingWizard({ dbServices }: { dbServices: any[] }) {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [addonSelected, setAddonSelected] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);

  const ADDON = dbServices.find(s => s.id === "ear-nose-wax" || s.name.includes("Ear")); // Fallback if ID differs

  // Auto-select service from URL param
  useEffect(() => {
    if (preselectedService) {
      const found = dbServices.find(s => s.id === preselectedService);
      if (found) {
        setSelectedServiceId(found.id);
      }
    }
  }, [preselectedService, dbServices]);

  const selectedService = dbServices.find(s => s.id === selectedServiceId);
  const totalDuration = (selectedService?.duration || 30) + (addonSelected && ADDON ? ADDON.duration : 0);
  const totalPrice = (selectedService?.price || 0) + (addonSelected && ADDON ? ADDON.price : 0);
  const serviceName = selectedService
    ? addonSelected && ADDON
      ? `${selectedService.name} + ${ADDON.name}`
      : selectedService.name
    : "";

  const handleSubmit = async (details: { name: string; phone: string; email: string }) => {
    const res = await fetch("/api/booking/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: details.name,
        customerPhone: details.phone,
        customerEmail: details.email || null,
        serviceId: selectedServiceId,
        serviceName,
        servicePrice: totalPrice,
        serviceDuration: totalDuration,
        appointmentDate: selectedDate,
        appointmentTime: selectedTime,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Booking failed");
    }

    setBookingResult(data.booking);
    setCurrentStep(4); // success
  };

  // If booking is confirmed, show success screen
  if (currentStep === 4 && bookingResult) {
    return (
      <section className="section-padding bg-bg min-h-[80vh]">
        <div className="container-custom">
          <BookingSuccess booking={bookingResult} />
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="pt-12 pb-6 bg-bg">
        <div className="container-custom">
          <h1 className="font-heading text-3xl md:text-4xl font-black text-white text-center mb-2">
            Book Your <span className="text-gold">Appointment</span>
          </h1>
          <p className="text-text-secondary text-center max-w-xl mx-auto">
            Three quick steps and you're booked. Walk-ins welcome too!
          </p>
        </div>
      </section>

      <section className="py-8 bg-bg">
        <div className="container-custom max-w-2xl">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" aria-hidden="true" />
            <div
              className="absolute top-5 left-0 h-0.5 bg-gold transition-all duration-500"
              style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
              aria-hidden="true"
            />

            {STEPS.map(step => {
               const StepIcon = step.icon;
               const isActive = currentStep === step.id;
               const isComplete = currentStep > step.id;

               return (
                 <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                   <div
                     className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                       isComplete
                         ? "bg-gold text-bg"
                         : isActive
                           ? "bg-gold text-bg shadow-gold"
                           : "bg-bg-card border-2 border-border text-text-muted"
                     }`}
                   >
                     {isComplete ? (
                       <CheckCircle2 className="w-5 h-5" />
                     ) : (
                       <StepIcon className="w-5 h-5" />
                     )}
                   </div>
                   <span
                     className={`text-xs font-medium ${
                       isActive || isComplete ? "text-gold" : "text-text-muted"
                     }`}
                   >
                     {step.label}
                   </span>
                 </div>
               );
            })}
          </div>
        </div>
      </section>

      <section className="pb-20 bg-bg">
        <div className="container-custom">
          {currentStep === 1 && (
            <Step1Service
              services={dbServices}
              selectedServiceId={selectedServiceId}
              addonSelected={addonSelected}
              onSelectService={setSelectedServiceId}
              onToggleAddon={() => setAddonSelected(prev => !prev)}
              onNext={() => setCurrentStep(2)}
            />
          )}

          {currentStep === 2 && (
            <Step2DateTime
              serviceDuration={totalDuration}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onSelectDate={setSelectedDate}
              onSelectTime={(time) => setSelectedTime(time || null)}
              onNext={() => setCurrentStep(3)}
              onBack={() => setCurrentStep(1)}
            />
          )}

          {currentStep === 3 && selectedService && selectedDate && selectedTime && (
            <Step3Details
              serviceName={serviceName}
              servicePrice={totalPrice}
              serviceDuration={totalDuration}
              addonName={addonSelected && ADDON ? ADDON.name : undefined}
              addonPrice={addonSelected && ADDON ? ADDON.price : undefined}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onBack={() => setCurrentStep(2)}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </section>
    </>
  );
}
