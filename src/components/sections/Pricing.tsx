import React from "react";
import { Check } from "lucide-react";

interface PricingTierProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const PricingCard: React.FC<PricingTierProps> = ({
  name,
  price,
  description,
  features,
  highlighted,
}) => (
  <div
    className={`rounded-2xl p-8 transition-all ${
      highlighted
        ? "bg-gradient-to-br from-indigo-600/20 to-pink-600/20 border-2 border-indigo-600 scale-105"
        : "card-dark"
    }`}
  >
    <h3 className="text-2xl font-bold mb-2">{name}</h3>
    <p className="text-slate-400 mb-6">{description}</p>

    <div className="mb-8">
      <span className="text-5xl font-bold">${price}</span>
      <span className="text-slate-400">/month</span>
    </div>

    <button
      className={`w-full mb-8 ${highlighted ? "btn-primary" : "btn-secondary"}`}
    >
      Get Started
    </button>

    <ul className="space-y-4">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-center gap-3">
          <Check size={20} className="text-indigo-400 flex-shrink-0" />
          <span className="text-slate-300">{feature}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const Pricing: React.FC = () => {
  const tiers = [
    {
      name: "Starter",
      price: "29",
      description: "Perfect for individuals",
      features: [
        "Up to 5 dashboards",
        "5 GB storage",
        "Basic analytics",
        "Email support",
        "Community access",
      ],
    },
    {
      name: "Professional",
      price: "79",
      description: "For growing teams",
      features: [
        "Unlimited dashboards",
        "100 GB storage",
        "Advanced analytics",
        "Priority support",
        "Custom integrations",
        "Team collaboration",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "199",
      description: "For large organizations",
      features: [
        "Everything in Pro",
        "Unlimited storage",
        "Custom AI models",
        "24/7 phone support",
        "Dedicated account manager",
        "SLA guarantee",
      ],
    },
  ];

  return (
    <section id="pricing" className="section-padding py-20">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Always flexible to scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <PricingCard key={idx} {...tier} />
          ))}
        </div>
      </div>
    </section>
  );
};
