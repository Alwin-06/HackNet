import React, { useState } from 'react';
import { Calendar, TrendingUp, Award, Clock } from 'lucide-react';
import { historyData } from '../utils/mockData';

const UpskillingHistory = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const periods = [
    { id: 'all', label: 'All Time' },
    { id: '6months', label: 'Last 6 Months' },
    { id: '1year', label: 'Last Year' },
    { id: '2years', label: 'Last 2 Years' }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Your Upskilling Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Track your skill development progress over time and see how your industry readiness has evolved.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">12</div>
            <div className="text-sm text-gray-600">Analyses Completed</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">+23%</div>
            <div className="text-sm text-gray-600">Readiness Improvement</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">8</div>
            <div className="text-sm text-gray-600">Skills Learned</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">18</div>
            <div className="text-sm text-gray-600">Months Active</div>
          </div>
        </div>

        {/* Period Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {periods.map((period) => (
            <button
              key={period.id}
              onClick={() => setSelectedPeriod(period.id)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                selectedPeriod === period.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600 shadow-sm'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-8 text-center">Skill Development Timeline</h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            
            {/* Timeline items */}
            <div className="space-y-8">
              {historyData.map((item, index) => (
                <div key={index} className="relative flex items-start">
                  {/* Timeline dot */}
                  <div className={`w-4 h-4 rounded-full border-4 border-white shadow-lg z-10 ${
                    item.type === 'analysis' ? 'bg-blue-500' : 
                    item.type === 'skill' ? 'bg-green-500' : 'bg-purple-500'
                  }`}></div>
                  
                  {/* Content */}
                  <div className="ml-6 bg-gray-50 rounded-xl p-6 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <span className="text-sm text-gray-500 mt-1 sm:mt-0">{item.date}</span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                    
                    {/* Skills or metrics */}
                    <div className="flex flex-wrap gap-2">
                      {item.skills?.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-lg font-medium"
                        >
                          {skill}
                        </span>
                      )) || (
                        <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                          item.score >= 80 ? 'bg-green-100 text-green-700' :
                          item.score >= 60 ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          Readiness Score: {item.score}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Button */}
        <div className="text-center mt-8">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
            Export Progress Report
          </button>
        </div>
      </div>
    </section>
  );
};

export default UpskillingHistory;