import React from "react";

export const Benefits: React.FC = () => {
  return (
    <section className="section-padding py-20 bg-slate-950">
      <div className="container-max">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Your Setapp journey.</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Type in your task into Setapp search and get instant app
            recommendations.
          </p>
        </div>

        {/* Three step process */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
              1
            </div>
            <h3 className="text-lg font-bold mb-2">Choose Your Plan</h3>
            <p className="text-slate-400 text-sm">
              Start with our free 7-day trial
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
              2
            </div>
            <h3 className="text-lg font-bold mb-2">Discover Apps</h3>
            <p className="text-slate-400 text-sm">
              Browse 240+ premium Mac apps
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
              3
            </div>
            <h3 className="text-lg font-bold mb-2">Be Productive</h3>
            <p className="text-slate-400 text-sm">
              Boost your Mac productivity
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
