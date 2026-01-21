import React from 'react';
import { Trophy, TrendingUp, BookOpen, ExternalLink } from 'lucide-react';

const Results = ({ results, selectedSkills }) => {
  if (!results) return null;

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Your Industry Readiness Analysis
          </h2>
          <p className="text-lg text-gray-600">
            Based on your skills: {selectedSkills.join(', ')}
          </p>
        </div>

        {/* Readiness Score */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray={`${results.readinessScore}, 100`}
                  className={getScoreColor(results.readinessScore)}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-bold ${getScoreColor(results.readinessScore)}`}>
                  {results.readinessScore}%
                </span>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Industry Readiness Score</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {results.readinessScore >= 80
                ? 'Excellent! You\'re well-prepared for most industry positions.'
                : results.readinessScore >= 60
                ? 'Good foundation! A few more skills will make you highly competitive.'
                : 'Getting started! Focus on building core skills in your chosen field.'
              }
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Top Matching Roles */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center space-x-2 mb-6">
              <Trophy className="w-6 h-6 text-yellow-500" />
              <h3 className="text-xl font-bold text-gray-900">Top 3 Job Roles You Match</h3>
            </div>
            
            <div className="space-y-4">
              {results.matchingRoles.map((role, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors duration-200">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{role.role}</h4>
                      <p className="text-sm text-gray-600">{role.company}</p>
                    </div>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm font-medium">
                      {role.match}
                    </span>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1 transition-colors duration-200">
                    <span>View Similar Jobs</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Skills to Learn */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center space-x-2 mb-6">
              <BookOpen className="w-6 h-6 text-blue-500" />
              <h3 className="text-xl font-bold text-gray-900">Top 3 Skills to Learn Next</h3>
            </div>
            
            <div className="space-y-4">
              {results.skillsToLearn.map((skillData, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors duration-200">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{skillData.skill}</h4>
                      <span className={`inline-block px-2 py-1 rounded-lg text-xs font-medium ${
                        skillData.priority === 'High' 
                          ? 'bg-red-100 text-red-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {skillData.priority} Priority
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-green-600 font-medium flex items-center">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        {skillData.demandIncrease}
                      </div>
                      <p className="text-xs text-gray-500">demand growth</p>
                    </div>
                  </div>
                  <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center space-x-1 transition-colors duration-200">
                    <span>Find Learning Resources</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-12 space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
            Save Analysis Results
          </button>
          <button className="w-full sm:w-auto bg-white border border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-200">
            Analyze Different Skills
          </button>
        </div>
      </div>
    </section>
  );
};

export default Results;