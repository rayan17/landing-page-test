import React from "react";

// Floating app icon component
const FloatingIcon: React.FC<{
  label: string;
  color: string;
  top: string;
  left: string;
  delay: number;
}> = ({ label, color, top, left, delay }) => (
  <div
    className={`absolute text-center transition-transform hover:scale-110`}
    style={{
      top,
      left,
      animation: `float ${3 + delay * 0.5}s ease-in-out infinite`,
      animationDelay: `${delay * 0.2}s`,
    }}
  >
    <div
      className={`${color} rounded-lg p-3 mb-2 text-2xl font-bold text-white shadow-lg transform -rotate-12`}
    >
      {label.charAt(0)}
    </div>
    <div className="text-xs font-semibold text-white bg-slate-800/80 px-2 py-1 rounded whitespace-nowrap">
      {label}
    </div>
  </div>
);

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 section-padding overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-slate-700/10 rounded-full blur-3xl"></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(-12deg); }
          50% { transform: translateY(-20px) rotate(-12deg); }
        }
      `}</style>

      {/* Floating app icons */}
      <FloatingIcon
        label="WORK WISE"
        color="bg-orange-400"
        top="10%"
        left="5%"
        delay={0}
      />
      <FloatingIcon
        label="BOOST TEAMWORK"
        color="bg-blue-400"
        top="35%"
        left="8%"
        delay={1}
      />
      <FloatingIcon
        label="STAY SECURE"
        color="bg-sky-300"
        top="55%"
        left="15%"
        delay={2}
      />

      <FloatingIcon
        label="FIX WIFI!"
        color="bg-yellow-300"
        top="12%"
        left="82%"
        delay={1.5}
      />
      <FloatingIcon
        label="POLISH YOUR MAC"
        color="bg-blue-300"
        top="38%"
        left="85%"
        delay={0.5}
      />
      <FloatingIcon
        label="MANAGE YOUR MAC"
        color="bg-pink-300"
        top="58%"
        left="80%"
        delay={2.5}
      />
      <FloatingIcon
        label="CODE EASIER"
        color="bg-orange-300"
        top="75%"
        left="88%"
        delay={1}
      />

      <div className="container-max">
        <div className="text-center max-w-3xl mx-auto">
          {/* Logo Icon */}
          <div className="mb-8 text-5xl">⬡</div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
            Dozens of apps.
            <br />
            One subscription.
          </h1>

          <div className="text-5xl md:text-6xl font-bold mb-8 text-white">
            $<span className="text-5xl">9.99</span>
          </div>

          <p className="text-lg text-slate-300 mb-8">
            Power up your workflow with Setapp: a<br />
            small way to get apps.
          </p>

          <div className="flex gap-4 justify-center flex-wrap mb-8">
            <button className="btn-primary flex items-center gap-2">
              Try free for 7 days
            </button>
            <div className="flex gap-2 items-center">
              <button className="w-12 h-12 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                🍎
              </button>
              <button className="w-12 h-12 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                G
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
