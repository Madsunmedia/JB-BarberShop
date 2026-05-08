"use client";

import React from "react";
import { Clock, DollarSign, CheckCircle2, Plus } from "lucide-react";


interface Step1Props {
  services: any[];
  selectedServiceId: string | null;
  addonSelected: boolean;
  onSelectService: (id: string) => void;
  onToggleAddon: () => void;
  onNext: () => void;
}

export default function Step1Service({
  services,
  selectedServiceId,
  addonSelected,
  onSelectService,
  onToggleAddon,
  onNext,
}: Step1Props) {
  // Exclude ear/nose wax from main grid (it's the addon)
  const ADDON_SERVICE = services.find(s => s.id === "ear-nose-wax" || s.name.includes("Ear"));
  const mainServices = services.filter(s => s.id !== "ear-nose-wax" && !s.name.includes("Ear"));
  const selectedService = services.find(s => s.id === selectedServiceId);

  return (
    <div>
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">
        Choose Your Service
      </h2>
      <p className="text-text-secondary mb-8">Select the service you'd like to book.</p>

      {/* Service Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {mainServices.map(service => {
          const isSelected = selectedServiceId === service.id;
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className={`relative text-left p-5 rounded-lg border-2 transition-all duration-200 group ${
                isSelected
                  ? "border-gold bg-gold/10 shadow-gold"
                  : "border-border bg-bg-card hover:border-gold/40"
              }`}
            >
              {/* Selected Check */}
              {isSelected && (
                <div className="absolute top-3 right-3">
                  <CheckCircle2 className="w-5 h-5 text-gold" />
                </div>
              )}

              {/* Category */}
              <span className="text-xs text-gold/70 font-medium uppercase tracking-wider">
                {service.category}
              </span>

              {/* Name */}
              <h3 className={`font-heading text-lg font-bold mt-1 mb-2 pr-6 ${
                isSelected ? "text-gold" : "text-white group-hover:text-gold"
              } transition-colors`}>
                {service.name}
              </h3>

              {/* Duration & Price */}
              <div className="flex items-center gap-4 mt-auto">
                <div className="flex items-center gap-1 text-text-secondary text-sm">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{service.duration} min</span>
                </div>
                <div className="flex items-center gap-0.5 text-gold font-bold text-lg">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>{service.price}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Addon Option */}
      {selectedServiceId && ADDON_SERVICE && (
        <div className="mb-8 p-4 bg-bg-card border border-border rounded-lg">
          <button
            onClick={onToggleAddon}
            className={`flex items-center gap-3 w-full text-left ${
              addonSelected ? "text-gold" : "text-text-secondary hover:text-white"
            } transition-colors`}
          >
            <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
              addonSelected ? "bg-gold border-gold" : "border-border"
            }`}>
              {addonSelected ? (
                <CheckCircle2 className="w-4 h-4 text-bg" />
              ) : (
                <Plus className="w-4 h-4 text-border" />
              )}
            </div>
            <div className="flex-1">
              <span className="font-medium text-white">Add {ADDON_SERVICE.name}</span>
              <span className="text-sm text-text-secondary ml-2">
                +${ADDON_SERVICE.price} · {ADDON_SERVICE.duration} min
              </span>
            </div>
          </button>
        </div>
      )}

      {/* Summary & Next */}
      {selectedService && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-bg-card border border-gold/20 rounded-lg">
          <div>
            <p className="text-white font-medium">{selectedService.name}</p>
            <p className="text-text-secondary text-sm">
              {selectedService.duration + (addonSelected ? ADDON_SERVICE.duration : 0)} min ·{" "}
              <span className="text-gold font-bold">
                ${selectedService.price + (addonSelected ? ADDON_SERVICE.price : 0)}
              </span>
              {addonSelected && (
                <span className="text-text-muted ml-1">(incl. {ADDON_SERVICE.name})</span>
              )}
            </p>
          </div>
          <button
            onClick={onNext}
            className="px-8 py-3 bg-gold text-bg font-bold rounded-lg hover:bg-gold-light transition-all w-full sm:w-auto text-center"
          >
            Choose Date & Time →
          </button>
        </div>
      )}
    </div>
  );
}
