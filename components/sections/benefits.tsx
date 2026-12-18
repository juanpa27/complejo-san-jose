"use client";

import { useEffect, useRef } from "react";
import { Building2, Car, Users, Shield, MapPin } from "lucide-react";
import { getContent } from "@/lib/content";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Configuración UI: iconos para cada beneficio
const benefitsIcons = [Building2, Car, Users, Shield, MapPin];

export function Benefits() {
  const content = getContent();
  const { benefits: benefitsContent } = content.content;
  const benefits = content.benefits;
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // Animate items
        itemsRef.current.forEach((item, index) => {
          gsap.fromTo(
            item,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
              },
            }
          );
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="beneficios" ref={sectionRef} className="relative scroll-mt-20 py-24 bg-arena overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-agua/10 rounded-full text-agua-oscura text-sm font-medium mb-4">
            {benefitsContent.badge}
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-tinta mb-4 text-balance">
            {benefitsContent.title}{" "}
            <span className="text-caaguazu">{benefitsContent.titleHighlight}</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
            {benefitsContent.subtitle}
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefitsIcons[index];
            return (
              <div
                key={index}
                ref={(el) => {
                  if (el) itemsRef.current[index] = el;
                }}
                className="group relative"
              >
                <div className="relative bg-white p-8 rounded-2xl border border-black/5 hover:shadow-md transition-shadow duration-300">
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className="w-14 h-14 bg-agua rounded-xl flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-tinta mb-2 group-hover:text-agua transition-colors">
                    {benefit.split(":")[0]}
                  </h3>
                  <p className="text-gray-600">{benefit.split(":")[1] || benefit}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
