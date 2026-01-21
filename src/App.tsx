import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SkillAnalyzer from './components/SkillAnalyzer';
import Results from './components/Results';
import AlumniPaths from './components/AlumniPaths';
import UpskillingHistory from './components/UpskillingHistory';
import Footer from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [analysisResults, setAnalysisResults] = useState(null);

  const handleAnalyze = (skills) => {
    setSelectedSkills(skills);
    // Simulate analysis with mock results
    const mockResults = {
      readinessScore: Math.floor(Math.random() * 40) + 60, // 60-100%
      matchingRoles: [
        { role: 'Frontend Developer', match: '92%', company: 'Tech Corp' },
        { role: 'Full Stack Engineer', match: '87%', company: 'StartupXYZ' },
        { role: 'UI/UX Developer', match: '83%', company: 'Design Studio' }
      ],
      skillsToLearn: [
        { skill: 'TypeScript', priority: 'High', demandIncrease: '+23%' },
        { skill: 'Docker', priority: 'Medium', demandIncrease: '+18%' },
        { skill: 'GraphQL', priority: 'Medium', demandIncrease: '+15%' }
      ]
    };
    setAnalysisResults(mockResults);
    setCurrentView('results');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div>
            <Hero onGetStarted={() => setCurrentView('analyze')} />
            <AlumniPaths />
          </div>
        );
      case 'analyze':
        return <SkillAnalyzer onAnalyze={handleAnalyze} />;
      case 'results':
        return <Results results={analysisResults} selectedSkills={selectedSkills} />;
      case 'history':
        return <UpskillingHistory />;
      case 'alumni':
        return <AlumniPaths showAll={true} />;
      default:
        return (
          <div>
            <Hero onGetStarted={() => setCurrentView('analyze')} />
            <AlumniPaths />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="pt-16">
        {renderCurrentView()}
      </main>
      <Footer />
    </div>
  );
}

export default App;