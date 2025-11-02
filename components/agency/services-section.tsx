"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Palette,
  MonitorSmartphone,
  Layers,
  PenTool,
  Compass,
  Rocket,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Service {
  title: string;
  icon: React.ReactNode;
  description: string;
  bullets: string[];
  accentColor: string;
}

interface ServiceCardProps {
  service: Service;
  isActive: boolean;
  index: number;
  totalItems: number;
  currentIndex: number;
}

const services: Service[] = [
  {
    title: "Web Applications",
    icon: <Layers size={24} />,
    description:
      "Scalable, secure, and fast web apps with modern stacks and best practices.",
    bullets: ["Next.js App Router", "APIs & integrations", "Auth & dashboards"],
    accentColor: "bg-blue-500",
  },
  {
    title: "Websites",
    icon: <MonitorSmartphone size={24} />,
    description: "High-performance, SEO-friendly marketing sites that convert.",
    bullets: ["Responsive design", "Shadcn UI system", "Accessibility first"],
    accentColor: "bg-green-500",
  },
  {
    title: "UI/UX & Graphic Design",
    icon: <Palette size={24} />,
    description:
      "User-centered interfaces, brand systems, and production-ready assets.",
    bullets: ["Wireframes to hi-fi", "Design systems", "Logos & assets"],
    accentColor: "bg-purple-500",
  },
  {
    title: "WordPress Sites",
    icon: <Compass size={24} />,
    description:
      "Flexible WordPress builds with modern performance and custom themes.",
    bullets: ["Custom themes", "Headless WP options", "SEO ready"],
    accentColor: "bg-orange-500",
  },
  {
    title: "Product Design",
    icon: <PenTool size={24} />,
    description:
      "From concept to polished experience with rapid iteration cycles.",
    bullets: ["Prototyping", "User testing", "Design tokens"],
    accentColor: "bg-teal-500",
  },
  {
    title: "Launch & Optimization",
    icon: <Rocket size={24} />,
    description:
      "Deploy, monitor, and iterate for speed, stability, and growth.",
    bullets: ["Vercel deploys", "Analytics & A/B", "Performance budgets"],
    accentColor: "bg-red-500",
  },
];

function ServiceCard({
  service,
  isActive,
  index,
  totalItems,
  currentIndex,
}: ServiceCardProps) {
  // Wrap positions using modulo for infinite scroll effect
  let position = (index - currentIndex + totalItems) % totalItems;

  // Adjust so the shortest path is used (left/right)
  if (position > totalItems / 2) {
    position -= totalItems;
  }

  const absPosition = Math.abs(position);

  // Scale & opacity based on position
  const scale = Math.max(0.7, 1 - absPosition * 0.2);
  const opacity = Math.max(0.3, 1 - absPosition * 0.3);
  const zIndex = totalItems - absPosition;

  // Translate cards left/right
  let translateX = position * 110;
  let translateZ = -absPosition * 60;
  if (absPosition > 0) {
    translateX = Math.sign(position) * (80 + absPosition * 30);
  }

  return (
    <div
      className="absolute transition-all duration-500 ease-out w-80 h-96"
      style={{
        transform: `translateX(${translateX}px) translateZ(${translateZ}px) scale(${scale})`,
        opacity,
        zIndex,
        filter: `blur(${Math.min(2, absPosition * 0.5)}px)`,
      }}
    >
      <div
        className={`relative h-full w-full rounded-2xl border bg-card/80 backdrop-blur-md 
          p-6 transition-all duration-300 transform-gpu
          ${
            isActive
              ? "shadow-2xl ring-2 ring-primary/30"
              : "shadow-md border-border/50"
          }`}
      >
        <div className="relative z-10 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`p-3 rounded-xl bg-muted flex items-center justify-center ${
                isActive ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {service.icon}
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              {service.title}
            </h3>
          </div>

          <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">
            {service.description}
          </p>

          <ul className="space-y-2">
            {service.bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${service.accentColor}`}
                />
                {bullet}
              </li>
            ))}
          </ul>

          {/* <div
            className={`absolute bottom-0 left-0 h-1 ${service.accentColor} transition-all duration-300 
              ${isActive ? "w-full" : "w-0"}`}
          /> */}
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAutoRotating || isHovering) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoRotating, isHovering]);

  const nextService = (): void => {
    setIsAutoRotating(false);
    setCurrentIndex((prev) => (prev + 1) % services.length);
    setTimeout(() => setIsAutoRotating(true), 10000);
  };

  const prevService = (): void => {
    setIsAutoRotating(false);
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
    setTimeout(() => setIsAutoRotating(true), 10000);
  };

  const goToService = (index: number): void => {
    setIsAutoRotating(false);
    setCurrentIndex(index);
    setTimeout(() => setIsAutoRotating(true), 10000);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 relative overflow-hidden">
      {/* Section header */}
      <div className="relative z-10 mb-16 text-center">
        <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
          <div className="h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></div>
          Our Services
        </div>
        <h2 className="text-3xl font-bold leading-tight md:text-5xl mb-4">
          Digital Excellence Through <br />
          Creative Innovation
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          We craft digital experiences that blend cutting-edge technology with
          stunning design
        </p>
      </div>

      {/* Carousel */}
      <div
        className="relative flex justify-center items-center min-h-[500px]"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        ref={carouselRef}
      >
        <div className="relative w-full h-96 flex items-center justify-center">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              isActive={index === currentIndex}
              index={index}
              totalItems={services.length}
              currentIndex={currentIndex}
            />
          ))}
        </div>

        {/* Navigation */}
        <button
          onClick={prevService}
          className="absolute left-4 md:left-10 p-3 rounded-full bg-background/80 border border-border/50 hover:border-primary/50 transition-all duration-300 backdrop-blur-sm hover:scale-110 z-20"
          aria-label="Previous service"
          type="button"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={nextService}
          className="absolute right-4 md:right-10 p-3 rounded-full bg-background/80 border border-border/50 hover:border-primary/50 transition-all duration-300 backdrop-blur-sm hover:scale-110 z-20"
          aria-label="Next service"
          type="button"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-12">
        {services.map((_, index) => (
          <button
            key={index}
            onClick={() => goToService(index)}
            className={`relative h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-8 bg-primary"
                : "w-3 bg-border hover:bg-primary/50"
            }`}
            aria-label={`Go to service ${index + 1}`}
            type="button"
          >
            {index === currentIndex && (
              <div className="absolute inset-0 rounded-full bg-primary animate-pulse"></div>
            )}
          </button>
        ))}
      </div>

      {/* Title under carousel */}
      <div className="text-center mt-8">
        <div className="inline-block mb-2">
          <span className="text-sm text-muted-foreground mr-2">
            0{currentIndex + 1}
          </span>
          <span className="text-sm text-muted-foreground">
            / 0{services.length}
          </span>
        </div>
        <h3 className="text-2xl font-bold">{services[currentIndex].title}</h3>
      </div>
    </div>
  );
}
