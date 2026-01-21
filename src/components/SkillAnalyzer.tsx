import React, { useState } from 'react';
import { Search, X, Plus } from 'lucide-react';
import { availableSkills } from '../utils/mockData';

const SkillAnalyzer = ({ onAnalyze }) => {
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSkills = availableSkills.filter(skill =>
    skill.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !selectedSkills.includes(skill)
  );

  const addSkill = (skill) => {
    if (!selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill]);
      setSearchTerm('');
      setShowSuggestions(false);
    }
  };

  const removeSkill = (skillToRemove) => {
    setSelectedSkills(selectedSkills.filter(skill => skill !== skillToRemove));
  };

  const handleAnalyze = () => {
    if (selectedSkills.length > 0) {
      onAnalyze(selectedSkills);
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Enter Your Current Tech Stack
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select the technologies, frameworks, and tools you're comfortable working with. 
            We'll analyze your skillset against current industry demands.
          </p>
        </div>

        {/* Skill Input Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          {/* Search Input */}
          <div className="relative mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for skills (e.g., React, Python, AWS...)"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            
            {/* Suggestions Dropdown */}
            {showSuggestions && searchTerm && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 max-h-48 overflow-y-auto z-10">
                {filteredSkills.slice(0, 8).map((skill, index) => (
                  <button
                    key={skill}
                    onClick={() => addSkill(skill)}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center space-x-2 transition-colors duration-200"
                  >
                    <Plus className="w-4 h-4 text-gray-400" />
                    <span>{skill}</span>
                  </button>
                ))}
                {filteredSkills.length === 0 && (
                  <div className="px-4 py-3 text-gray-500">No skills found</div>
                )}
              </div>
            )}
          </div>

          {/* Selected Skills */}
          {selectedSkills.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Selected Skills:</h3>
              <div className="flex flex-wrap gap-2">
                {selectedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium"
                  >
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="ml-2 text-blue-500 hover:text-blue-700 transition-colors duration-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Popular Skills */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Popular Skills:</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'Python', 'JavaScript', 'SQL', 'AWS', 'Node.js', 'Java', 'Docker'].map((skill) => (
                <button
                  key={skill}
                  onClick={() => addSkill(skill)}
                  disabled={selectedSkills.includes(skill)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedSkills.includes(skill)
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  + {skill}
                </button>
              ))}
            </div>
          </div>

          {/* Analyze Button */}
          <div className="text-center">
            <button
              onClick={handleAnalyze}
              disabled={selectedSkills.length === 0}
              className={`px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300 ${
                selectedSkills.length > 0
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              Analyze My Readiness ({selectedSkills.length} skills)
            </button>
            
            {selectedSkills.length === 0 && (
              <p className="mt-3 text-sm text-gray-500">
                Please select at least one skill to continue
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillAnalyzer;