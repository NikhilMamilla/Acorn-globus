import { useState } from 'react';
import './index.css';
import LandingPage from './components/layout/LandingPage';
import DashboardLayout from './components/layout/DashboardLayout';
import MainDashboard from './components/layout/MainDashboard';

function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  if (!showDashboard) {
    return <LandingPage onOpenDashboard={() => setShowDashboard(true)} />;
  }

  return (
    <DashboardLayout>
      <MainDashboard />
    </DashboardLayout>
  );
}

export default App;
