import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Review {
  text: string;
  author: string;
  handle: string;
  color: string;
  icon: string;
}

export const Testimonials: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const reviews: Review[] = [
    {
      text: "Have been using Setapp for almost two years, and I have to say it's the best and the most cost-effective way of having apps on Mac.",
      author: "Arash Pourabhi",
      handle: "@ArashPourabhi",
      color: "bg-purple-700",
      icon: "🐦",
    },
    {
      text: "My favorite apps from @SetappUpdates: CleanMyMac X, Paste, MindNode, Swift Publisher.",
      author: "Maurizio Sanchez",
      handle: "@MaurizioS",
      color: "bg-amber-600",
      icon: "✂️",
    },
    {
      text: "For those of you that wonder why I discover/get all the awesome apps for my Mac that I use, a lot of them are Setapp!",
      author: "Meredith Sweet",
      handle: "@MeredithSweet",
      color: "bg-purple-800",
      icon: "👍",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="section-padding py-20 bg-slate-950">
      <div className="container-max">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Setapp in your words.</h2>
          <p className="text-slate-400">
            What you say about how Setapp powers you up.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, idx) => {
              const isVisible =
                idx === currentSlide ||
                idx === (currentSlide + 1) % reviews.length ||
                idx === (currentSlide + 2) % reviews.length;

              return (
                <div
                  key={idx}
                  className={`${review.color} rounded-2xl p-8 text-white transition-all duration-500 ${
                    isVisible
                      ? "opacity-100 visible"
                      : "opacity-0 absolute invisible"
                  }`}
                >
                  <p className="text-lg leading-relaxed mb-6">{review.text}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{review.author}</p>
                      <p className="text-sm text-white/70">{review.handle}</p>
                    </div>
                    <span className="text-2xl">{review.icon}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute -left-16 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors hidden lg:flex"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute -right-16 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors hidden lg:flex"
          >
            <ChevronRight size={20} className="text-white" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex gap-2 justify-center mt-12">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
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
