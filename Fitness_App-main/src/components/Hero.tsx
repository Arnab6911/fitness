import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Your AI-Powered
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600">
              {' '}Fitness & Wellness{' '}
            </span>
            Companion
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Gamified workouts, AR posture correction, Indian diet assistant, and mental wellness tools - 
            all in one beautifully designed app that understands your culture and motivates your journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="group bg-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl">
              <span>Start Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group bg-white text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-gray-200 hover:border-purple-300 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl">
              <Play className="w-5 h-5 text-purple-600" />
              <span>Explore Features</span>
            </button>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500 p-1 rounded-2xl shadow-2xl">
              <div className="bg-white rounded-xl p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-purple-600">10K+</div>
                    <div className="text-gray-600">Active Users</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-indigo-600">50+</div>
                    <div className="text-gray-600">Workout Types</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-pink-600">200+</div>
                    <div className="text-gray-600">Indian Recipes</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-purple-600">95%</div>
                    <div className="text-gray-600">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;