import React from "react";

export const CTA: React.FC = () => {
  return (
    <section className="section-padding py-20 bg-slate-950">
      <div className="container-max">
        <div className="relative rounded-2xl p-12 md:p-20 bg-white text-slate-950 overflow-hidden">
          {/* Decorative icon */}
          <div className="absolute top-6 left-6 text-4xl opacity-10">⬡</div>

          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Superpowers starting $9.99/month.
              <br />
              Free for 7 days.
            </h2>

            <div className="flex gap-4 justify-center flex-wrap mt-8">
              <button className="px-8 py-3 bg-slate-950 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors">
                Get started now
              </button>
              <button className="px-8 py-3 bg-slate-100 text-slate-950 rounded-lg font-semibold hover:bg-slate-200 transition-colors">
                More about Setapp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
