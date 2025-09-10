import React from 'react';
import { Check, Star, Crown } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      period: "forever",
      description: "Perfect for getting started with basic fitness tracking",
      features: [
        "Basic workout tracking",
        "Simple calorie counter",
        "5 workout videos",
        "Community access",
        "Progress tracking"
      ],
      cta: "Start Free",
      popular: false,
      color: "border-purple-200"
    },
    {
      name: "Premium",
      price: "₹299",
      period: "per month",
      description: "Complete fitness and wellness solution for serious users",
      features: [
        "AR workout guidance & posture correction",
        "AI Indian diet assistant",
        "Unlimited workout plans",
        "Mental wellness tools",
        "Gamification & rewards system",
        "Personal progress analytics",
        "Priority customer support",
        "Offline workout downloads"
      ],
      cta: "Start Premium",
      popular: true,
      color: "border-purple-500"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Simple
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
              {' '}Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your fitness journey. Start free and upgrade when you're ready for advanced features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div key={index} className={`relative bg-white p-8 rounded-2xl border-2 ${plan.color} shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'scale-105' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Crown className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 ml-1">/{plan.period}</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 ${
                plan.popular 
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 shadow-lg hover:shadow-xl' 
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            🔒 Secure payments • Cancel anytime • 7-day money-back guarantee
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <span>💳 All major cards accepted</span>
            <span>🏛️ UPI & Net Banking</span>
            <span>📱 EMI options available</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;