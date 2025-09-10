import React from 'react';
import { Smartphone, Activity, Utensils, Brain } from 'lucide-react';

const Screenshots = () => {
  const mockups = [
    {
      title: "Fitness Dashboard",
      description: "Track your daily progress, streaks, and achievements",
      icon: <Activity className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Indian Diet Tracker",
      description: "Log your thali and get nutritional breakdown",
      icon: <Utensils className="w-6 h-6" />,
      color: "from-pink-500 to-pink-600"
    },
    {
      title: "AR Workout Guide",
      description: "Real-time posture correction and form feedback",
      icon: <Smartphone className="w-6 h-6" />,
      color: "from-indigo-500 to-indigo-600"
    },
    {
      title: "Wellness Center",
      description: "Meditation, sleep tracking, and mental health tools",
      icon: <Brain className="w-6 h-6" />,
      color: "from-violet-500 to-violet-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Beautiful
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
              {' '}App Experience
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a look at our intuitive interface designed to make fitness and wellness accessible and enjoyable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockups.map((mockup, index) => (
            <div key={index} className="group">
              <div className="relative bg-gray-900 rounded-3xl p-4 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                <div className="aspect-[9/16] bg-white rounded-2xl overflow-hidden">
                  <div className={`h-full bg-gradient-to-br ${mockup.color} p-6 relative`}>
                    <div className="absolute top-6 left-6 right-6">
                      <div className="flex items-center justify-between text-white mb-8">
                        <div className="flex items-center space-x-2">
                          {mockup.icon}
                          <span className="font-semibold">{mockup.title}</span>
                        </div>
                        <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="bg-white/20 h-4 rounded-full"></div>
                        <div className="bg-white/20 h-8 rounded-lg"></div>
                        <div className="bg-white/20 h-6 rounded-lg w-3/4"></div>
                        <div className="bg-white/20 h-12 rounded-xl"></div>
                        <div className="bg-white/20 h-4 rounded-full w-1/2"></div>
                      </div>
                    </div>
                    
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="bg-white/20 h-12 rounded-xl"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-center mt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{mockup.title}</h3>
                <p className="text-gray-600">{mockup.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Screenshots;