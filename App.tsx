
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './views/LandingPage';
import Onboarding from './views/Onboarding';
import Dashboard from './views/Dashboard';
import Analysis from './views/Analysis';
import Journal from './views/Journal';
import FoodLog from './views/FoodLog';
import Programs from './views/Programs';
import Settings from './views/Settings';
import Disclaimer from './views/Disclaimer';
import Sidebar from './components/Sidebar';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isDisclaimerAccepted, setIsDisclaimerAccepted] = useState(false);

  const handleFinishOnboarding = (profile: UserProfile) => {
    setUser({
      ...profile,
      constitution: {
        vata: 40,
        pitta: 45,
        kapha: 15,
        dominant: 'Pitta-Vata'
      }
    });
  };

  return (
    <Router>
      <div className="flex min-h-screen">
        {user && isDisclaimerAccepted && <Sidebar user={user} />}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route 
              path="/disclaimer" 
              element={<Disclaimer onAccept={() => setIsDisclaimerAccepted(true)} />} 
            />
            <Route 
              path="/onboarding" 
              element={<Onboarding onComplete={handleFinishOnboarding} />} 
            />
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard user={user} /> : <Navigate to="/" />} 
            />
            <Route 
              path="/analysis" 
              element={user ? <Analysis user={user} /> : <Navigate to="/" />} 
            />
            <Route 
              path="/journal" 
              element={user ? <Journal /> : <Navigate to="/" />} 
            />
            <Route 
              path="/food-log" 
              element={user ? <FoodLog user={user} /> : <Navigate to="/" />} 
            />
            <Route 
              path="/programs" 
              element={user ? <Programs /> : <Navigate to="/" />} 
            />
            <Route 
              path="/settings" 
              element={user ? <Settings user={user} /> : <Navigate to="/" />} 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
