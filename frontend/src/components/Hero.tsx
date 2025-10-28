import React from 'react';
import { ArrowRight, Zap, Users, Target } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                All-in-One
                <span className="text-blue-600 block">Engineering</span>
                Solutions
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                From practical fixes to advanced R&D — we solve engineering problems fast across all disciplines. One platform, all solutions.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Zap className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900">Rapid Solutions</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <span className="font-medium text-gray-900">Expert Teams</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <span className="font-medium text-gray-900">Proven Results</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 flex items-center justify-center group"
              >
                Explore Services
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-200 text-center"
              >
                Submit a Problem
              </a>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Problem in. Solution out.</h3>
                <div className="space-y-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">9 Engineering Disciplines</h4>
                    <p className="text-sm opacity-90">Hardware • Software • Systems • AI/ML</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Rapid Team Formation</h4>
                    <p className="text-sm opacity-90">Right experts for every challenge</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">From Basic to Bleeding-Edge</h4>
                    <p className="text-sm opacity-90">Practical fixes to advanced R&D</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 rounded-full p-3 animate-bounce">
              <Zap className="w-6 h-6 text-yellow-800" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-green-400 rounded-full p-3 animate-pulse">
              <Target className="w-6 h-6 text-green-800" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;