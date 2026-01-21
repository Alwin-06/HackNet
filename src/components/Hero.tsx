import React from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  return (
    <section className="relative pt-16 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Are You{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Industry Ready?
              </span>
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Analyze your tech stack and discover what top skills you need next. 
              Get personalized insights based on real industry job requirements.
            </p>

            {/* Stats */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600">10K+</div>
                <div className="text-sm text-gray-600">Students Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-purple-600">500+</div>
                <div className="text-sm text-gray-600">Companies Tracked</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-green-600">94%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-10">
              <button
                onClick={onGetStarted}
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center space-x-2 mx-auto lg:mx-0"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <p className="mt-4 text-sm text-gray-500">
                Free analysis • No signup required • Instant results
              </p>
            </div>
          </div>

          {/* Illustration */}
          <div className="mt-12 lg:mt-0 relative">
            <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 lg:p-12">
              {/* Placeholder illustration */}
              <div className="relative">
                <div className="w-full h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-32 h-32 text-blue-500" />
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-3 animate-float">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-3 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                </div>
              </div>
              
              {/* Skill badges */}
              <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm font-medium text-gray-700">
                React
              </div>
              <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm font-medium text-gray-700">
                Python
              </div>
              <div className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm font-medium text-gray-700">
                SQL
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-200/30 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;