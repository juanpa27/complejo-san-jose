"use client";

import { useEffect, useRef } from "react";
import { Clock, Calendar, Info } from "lucide-react";
import { getContent } from "@/lib/content";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Hours() {
  const sectionRef = useRef<HTMLElement>(null);
  const content = getContent();
  const hoursContent = content.content.hours;
  const hours = content.hours;

  const schedule = [
    {
      icon: Clock,
      label: hours.weekdays.label,
      time: hours.weekdays.time,
      highlight: false,
    },
    {
      icon: Calendar,
      label: hours.weekend.label,
      time: hours.weekend.time,
      highlight: true,
    },
    {
      icon: Info,
      label: "Feriados",
      time: hours.special,
      highlight: false,
    },
  ];

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          ".hours-card",
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: ".hours-card",
              start: "top 85%",
            },
          }
        );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="horarios"
      ref={sectionRef}
      className="relative scroll-mt-20 py-24 bg-arena overflow-hidden"
    >
      {/* Decorative wave at top */}
      <div className="absolute top-0 left-0 right-0 h-20 overflow-hidden transform rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            fill="#0a5f78"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-agua/10 rounded-full text-agua-oscura text-sm font-medium mb-4">
            {hoursContent.badge}
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-tinta mb-4 text-balance">
            {hoursContent.title}{" "}
            <span className="text-agua">{hoursContent.titleHighlight}</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
            {hoursContent.subtitle}
          </p>
        </div>

        {/* Schedule cards */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          {schedule.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`hours-card relative p-8 rounded-2xl text-center transition-shadow duration-300 ${
                  item.highlight
                    ? "bg-agua text-white shadow-lg"
                    : "bg-white shadow-md hover:shadow-lg"
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                    item.highlight
                      ? "bg-white/15"
                      : "bg-agua"
                  }`}
                >
                  <Icon className={`w-8 h-8 text-white`} />
                </div>

                {/* Label */}
                <h3
                  className={`text-lg font-semibold mb-2 ${
                    item.highlight ? "text-white" : "text-tinta"
                  }`}
                >
                  {item.label}
                </h3>

                {/* Time */}
                <p
                  className={`text-xl font-semibold ${
                    item.highlight ? "text-white" : "text-agua"
                  }`}
                >
                  {item.time}
                </p>

                {/* Highlight badge */}
                {item.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white rounded-full text-xs font-semibold text-agua-oscura shadow-md">
                    Horario extendido
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
