import React, { useState } from 'react';
import { MapPin, Calendar, ExternalLink, Filter } from 'lucide-react';
import { alumniData } from '../utils/mockData.ts';

const AlumniPaths = ({ showAll = false }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const displayData = showAll ? alumniData : alumniData.slice(0, 6);

  const filters = [
    { id: 'all', label: 'All Paths' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'data', label: 'Data Science' }
  ];

  const filteredData = selectedFilter === 'all' 
    ? displayData 
    : displayData.filter(alumni => alumni.category === selectedFilter);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Alumni Career Paths
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover how our alumni transformed their skills into successful careers. 
            Get inspired by their journeys and learn what skills helped them succeed.
          </p>
        </div>

        {/* Filters */}
        {showAll && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <Filter className="w-5 h-5 text-gray-400 self-center mr-2" />
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  selectedFilter === filter.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}

        {/* Alumni Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredData.map((alumni, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold">{alumni.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{alumni.name}</h3>
                    <p className="text-blue-100 text-sm">{alumni.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-blue-100">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{alumni.company}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{alumni.experience}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {alumni.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-lg font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Journey */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Career Journey</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{alumni.journey}</p>
                </div>

                {/* Salary Growth */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-xs text-gray-500">Salary Growth</p>
                    <p className="text-lg font-bold text-green-600">{alumni.salaryGrowth}</p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1 transition-colors duration-200">
                    <span>View Profile</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        {!showAll && (
          <div className="text-center mt-12">
            <button className="bg-white border border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-200">
              View More Career Paths
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AlumniPaths;