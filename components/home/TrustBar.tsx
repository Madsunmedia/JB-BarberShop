import React from "react";
import { TRUST_SIGNALS } from "@/lib/constants";

export default function TrustBar() {
  return (
    <section className="bg-bg-card border-y border-border py-6" aria-label="Trust signals">
      <div className="container-custom">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {TRUST_SIGNALS.map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-sm sm:text-base transition-transform hover:-translate-y-1 duration-300">
              <span aria-hidden="true" className="text-lg">{item.icon}</span>
              <span className="text-text-secondary font-medium tracking-wide">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
