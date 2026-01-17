import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  color: string;
}

export const Testimonial: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials: Testimonial[] = [
    {
      quote:
        "Musicians like Jason use Setapp to push the limits of their creativity, dancing through text for more time to play.",
      author: "Jason Howell",
      role: "Musician",
      color: "bg-purple-600",
    },
    {
      quote:
        "Setapp helped me streamline my workflow and save hours every week.",
      author: "Sarah Chen",
      role: "Designer",
      color: "bg-blue-600",
    },
    {
      quote: "The best investment for developers who want productivity tools.",
      author: "Mike Johnson",
      role: "Developer",
      color: "bg-indigo-600",
    },
  ];

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const currentTestimonial = testimonials[currentSlide];

  return (
    <section className="section-padding py-20 bg-slate-950">
      <div className="container-max">
        <div
          className={`${currentTestimonial.color} rounded-2xl p-12 relative overflow-hidden min-h-96 flex items-center`}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center w-full">
            <div>
              <p className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-8">
                "{currentTestimonial.quote}"
              </p>
              <p className="text-white/90 font-semibold">
                {currentTestimonial.author}
              </p>
              <p className="text-white/70 text-sm">{currentTestimonial.role}</p>
            </div>

            {/* Video/Image placeholder */}
            <div className="relative">
              <div className="bg-white/10 rounded-xl aspect-square flex items-center justify-center backdrop-blur">
                <button className="w-20 h-20 rounded-full bg-white hover:bg-slate-100 flex items-center justify-center transition-colors">
                  <Play size={40} className="text-slate-900 fill-slate-900" />
                </button>
              </div>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <ChevronRight size={20} className="text-white" />
          </button>
        </div>

        {/* Dots navigation */}
        <div className="flex gap-2 justify-center mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentSlide ? "bg-white w-8" : "bg-slate-600"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
