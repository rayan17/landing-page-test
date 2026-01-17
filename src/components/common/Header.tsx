import React from "react";
import { Menu, X } from "lucide-react";

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="fixed w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <nav className="container-max section-padding py-4 flex items-center justify-between">
        <div className="text-2xl font-bold gradient-text">Dashboard</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <a
            href="#features"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Pricing
          </a>
          <a
            href="#testimonial"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Testimonial
          </a>
          <button className="btn-secondary">Sign In</button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 p-4 flex flex-col gap-4">
          <a
            href="#features"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Pricing
          </a>
          <a
            href="#testimonial"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Testimonial
          </a>
          <button className="btn-secondary w-full">Sign In</button>
        </div>
      )}
    </header>
  );
};
