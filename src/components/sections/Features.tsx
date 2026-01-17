import React from "react";
import { ChevronRight } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  features: string[];
  gradient: string;
  circleColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  features,
  gradient,
  circleColor,
}) => (
  <div className={`${gradient} rounded-2xl p-8 relative overflow-hidden`}>
    <h3 className="text-2xl font-bold mb-2 text-white">{title}</h3>
    <p className="text-sm text-white/80 mb-6">{description}</p>

    <div className="space-y-3 mb-8">
      {features.map((feature, idx) => (
        <div key={idx} className="flex items-center gap-2 text-white text-sm">
          <div className="w-2 h-2 rounded-full bg-white/60"></div>
          <span>{feature}</span>
        </div>
      ))}
    </div>

    {/* Large decorative circle */}
    <div
      className={`absolute -bottom-8 -right-8 w-32 h-32 ${circleColor} rounded-full opacity-30`}
    ></div>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section className="section-padding py-20 bg-slate-950">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">What you get on Setapp.</h2>
            <p className="text-slate-400">
              With a single monthly subscription at $9.99 you get 240+ apps for
              your Mac.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <FeatureCard
            title="Keep your Mac clean"
            description="Remove junk, scan for malware, wipe email attachments"
            icon="🧹"
            features={[
              "Smart Scan",
              "System Junk",
              "Mail Attachments",
              "Large Old Files",
              "Privacy Scanner",
            ]}
            gradient="bg-gradient-to-br from-pink-500 to-pink-600"
            circleColor="bg-pink-400"
          />

          <FeatureCard
            title="Write code"
            description="Create applications in more than 25 languages"
            icon="💻"
            features={[
              "Code Editor",
              "Syntax Highlighting",
              "Git Integration",
              "Terminal Access",
              "Extensions",
            ]}
            gradient="bg-gradient-to-br from-slate-600 to-slate-700"
            circleColor="bg-slate-400"
          />

          <FeatureCard
            title="Join meetings in a click"
            description="Quickly access links to your meetings from menu bar"
            icon="📞"
            features={[
              "Meeting Links",
              "Calendar Integration",
              "One-Click Join",
              "Quick Access",
              "Notifications",
            ]}
            gradient="bg-gradient-to-br from-indigo-600 to-blue-700"
            circleColor="bg-indigo-400"
          />
        </div>

        <div className="text-center">
          <button className="text-white hover:text-indigo-400 transition-colors flex items-center justify-center gap-2 mx-auto">
            <span>View all superpowers</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};
