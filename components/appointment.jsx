"use client"
import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Appointment() {
  const [open, setOpen] = useState(false);

  // Helper to load Calendly script if not present
  const loadCalendlyScript = useCallback(() => {
    return new Promise((resolve) => {
      if (window.Calendly) {
        resolve();
        return;
      }
      // Check if script is already in the DOM
      if (document.getElementById("calendly-widget-script")) {
        // Wait for it to load
        const script = document.getElementById("calendly-widget-script");
        script.addEventListener("load", resolve);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.id = "calendly-widget-script";
      script.onload = resolve;
      document.body.appendChild(script);
    });
  }, []);

  useEffect(() => {
    if (open) {
      loadCalendlyScript().then(() => {
        // Wait for the modal DOM to be ready
        setTimeout(() => {
          const calendlyDiv = document.getElementById("calendly-modal-widget");
          if (window.Calendly && calendlyDiv) {
            calendlyDiv.innerHTML = ""; // Clear any previous widget
            window.Calendly.initInlineWidget({
              url: "https://calendly.com/cheng-hermogeno/30min",
              parentElement: calendlyDiv,
              prefill: {},
              utm: {},
            });
          }
        }, 0);
      });
    }
    // Clean up Calendly widget on close
    return () => {
      const calendlyDiv = document.getElementById("calendly-modal-widget");
      if (calendlyDiv) calendlyDiv.innerHTML = "";
    };
  }, [open, loadCalendlyScript]);

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left: Image */}
          <div className="hidden md:block">
            <img
              src="/modern-dental-office-with-comfortable-patient-chai.png"
              alt="Modern dental office with comfortable patient chair"
              className="rounded-lg shadow-lg w-full h-[500px] object-cover"
            />
          </div>
          {/* Mobile image on top */}
          <div className="md:hidden mb-8">
            <img
              src="/modern-dental-office-with-comfortable-patient-chai.png"
              alt="Modern dental office with comfortable patient chair"
              className="rounded-lg shadow-lg w-full h-64 object-cover"
            />
          </div>
          {/* Right: Booking Card */}
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Schedule Your Appointment</h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Ready to take the first step towards better oral health? Book your appointment today.
              </p>
            </div>
            <Card className="bg-card border-border flex flex-col justify-between h-full">
              <CardContent className="flex flex-col flex-1 justify-end space-y-4 mt-4">
                <p className="text-sm text-muted-foreground text-center">
                  You will be scheduled through Calendly and your appointment will be automatically added to your calendar.
                </p>
               
                <div className="flex flex-col gap-2 mt-auto">
                  <Button className="w-full bg-primary hover:bg-secondary text-primary-foreground" onClick={() => setOpen(true)}>
                    Book Appointment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full relative p-4">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl font-bold"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <div id="calendly-modal-widget" style={{ minWidth: '320px', height: '700px' }} />
          </div>
        </div>
      )}
    </section>
  );
}
