import React from 'react';
import { UserPlus, Brain, TrendingUp, Award } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <UserPlus className="w-8 h-8" />,
      title: "Sign Up & Personalize",
      description: "Create your profile and set personalized fitness and wellness goals that match your lifestyle and preferences.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Recommends Your Plan",
      description: "Our AI creates custom workout routines and Indian diet plans based on your goals, preferences, and cultural food choices.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Track Your Progress",
      description: "Monitor your fitness journey with detailed analytics, meal tracking, and mental wellness insights all in one dashboard.",
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Earn Rewards & Stay Consistent",
      description: "AR posture correction, mindfulness tools, and gamified rewards keep you motivated and consistent every day.",
      color: "text-violet-600",
      bgColor: "bg-violet-50"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            How It
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
              {' '}Works
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started with your personalized fitness and wellness journey in just four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                <div className="text-center">
                  <div className={`inline-flex p-4 rounded-xl ${step.bgColor} ${step.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {step.icon}
                  </div>
                  
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-purple-300 to-indigo-300 transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;