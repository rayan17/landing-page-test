import React from "react";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";
import { Hero } from "./components/sections/Hero";
import { Features } from "./components/sections/Features";
import { Testimonial } from "./components/sections/Testimonial";
import { Testimonials } from "./components/sections/Testimonials";
import { Benefits } from "./components/sections/Benefits";
import { CTA } from "./components/sections/CTA";
import "./index.css";

function App() {
  return (
    <React.Fragment>
      <Header />
      <main className="min-h-screen bg-slate-950">
        <Hero />
        <Features />
        <Testimonial />
        <Testimonials />
        <Benefits />
        <CTA />
      </main>
      <Footer />
    </React.Fragment>
  );
}

export default App;
