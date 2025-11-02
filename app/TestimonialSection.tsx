"use client";

import Carousel, { CarouselItem } from "@/components/Carousel"; 
import { FiCircle, FiCode, FiFileText, FiLayers, FiLayout } from "react-icons/fi";

const TESTIMONIALS: CarouselItem[] = [
  {
    id: 1,
    title: "John Doe",
    description: "EnableNow transformed our workflow. The team was professional and proactive.",
    icon: <FiFileText className="h-5 w-5 text-white" />,
  },
  {
    id: 2,
    title: "Jane Smith",
    description: "The solutions delivered were top-notch. Our productivity has doubled!",
    icon: <FiCircle className="h-5 w-5 text-white" />,
  },
  {
    id: 3,
    title: "Michael Brown",
    description: "Amazing experience working with EnableNow. They really understand business needs.",
    icon: <FiLayers className="h-5 w-5 text-white" />,
  },
  {
    id: 4,
    title: "Sarah Wilson",
    description: "Highly recommend them. Creative solutions and reliable delivery.",
    icon: <FiLayout className="h-5 w-5 text-white" />,
  },
  {
    id: 5,
    title: "David Lee",
    description: "A talented team that brings visions to reality. Excellent communication!",
    icon: <FiCode className="h-5 w-5 text-white" />,
  },
];

export default function TestimonialSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-20 flex flex-col md:flex-row items-center gap-12">
      {/* Left side text */}
      <div className="md:w-1/2 flex flex-col justify-center">
        <h2 className="text-4xl font-bold text-white mb-4">What our clients say</h2>
        <p className="text-lg text-zinc-400">
          Our clients trust us to deliver exceptional solutions. Here's what they have to say about working with EnableNow.
        </p>
      </div>

      {/* Right side carousel */}
      <div className="md:w-1/2 flex justify-center">
        <Carousel
          items={TESTIMONIALS}
          baseWidth={320}
          autoplay={true}
          autoplayDelay={4000}
          pauseOnHover={true}
          loop={true}
          round={false}
        />
      </div>
    </section>
  );
}
