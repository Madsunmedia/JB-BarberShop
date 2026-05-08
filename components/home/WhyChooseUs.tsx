import React from "react";
import { Award, Clock, DollarSign } from "lucide-react";

const FEATURES = [
  {
    icon: <Award className="w-8 h-8 text-gold" />,
    title: "Master Barbers",
    description: "Jeet and our team bring years of expertise in precision fades, classic cuts, and premium grooming. We guarantee sharp results every time."
  },
  {
    icon: <Clock className="w-8 h-8 text-gold" />,
    title: "Walk-ins Welcome",
    description: "No stress, just show up or book ahead. We're open 7 days a week to ensure you can always look your best on your schedule."
  },
  {
    icon: <DollarSign className="w-8 h-8 text-gold" />,
    title: "Affordable Prices",
    description: "Premium quality grooming at prices that don't break the bank. Enjoy luxury service and a welcoming atmosphere without the premium price tag."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-bg-card border-y border-border">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose <span className="text-gold">JB Barbershop</span>
          </h2>
          <div className="gold-divider mb-6" aria-hidden="true" />
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            We're Lethbridge's top choice for men's grooming because we combine traditional techniques with modern style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {FEATURES.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-8 rounded-lg border border-border bg-bg hover:border-gold/30 hover:shadow-card-hover transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
