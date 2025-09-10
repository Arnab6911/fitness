import React from 'react';
import { 
  Trophy, 
  Camera, 
  Brain, 
  Utensils, 
  Target, 
  Heart,
  Gamepad2,
  Eye
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Gamification & Rewards",
      description: "Daily streaks, badges, levels, leaderboards, discount coupons, vouchers, and redeemable coins that make fitness fun and rewarding.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "AR/VR Workouts",
      description: "Real-time posture correction via camera with voice guidance in your language. 'Thoda left haath upar uthao' - personalized coaching that feels natural.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Mental + Physical Wellness",
      description: "Guided meditation, stress-relief exercises, sleep tracker, and journaling tools that nurture both body and mind for complete wellness.",
      color: "text-violet-600",
      bgColor: "bg-violet-50"
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "AI Indian Diet Assistant 🍲",
      description: "Indian thali-based calorie & nutrition breakdown for roti, dal, sabzi, chawal, and more. Real food for real people, not just western salads.",
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Custom Workout Plans",
      description: "Personalized yoga, cardio, pilates, and strength training programs adapted to your fitness level, preferences, and cultural context.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Progress Tracking",
      description: "Comprehensive dashboard with diet tracking, workout progress, mental wellness metrics, and smart reminders to keep you motivated.",
      color: "text-fuchsia-600",
      bgColor: "bg-fuchsia-50"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Features That
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
              {' '}Transform Lives
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need for complete fitness and wellness, designed specifically for your lifestyle and culture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
            >
              <div className={`inline-flex p-3 rounded-xl ${feature.bgColor} ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;