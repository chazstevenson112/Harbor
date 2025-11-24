import React from 'react';
import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import LobbyMode from './pages/LobbyMode';
import { Home, LayoutDashboard, Stethoscope } from 'lucide-react';

const NavLink: React.FC<{ to: string; icon: React.ElementType; label: string }> = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors ${
        isActive ? 'text-brand-blue bg-white/5' : 'text-slate-500 hover:text-slate-300'
      }`}
    >
      <Icon size={20} className="mb-1" />
      <span className="text-[10px] uppercase tracking-wider font-semibold">{label}</span>
    </Link>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  // Hide nav on landing page for immersion, show on app pages
  const showNav = location.pathname !== '/'; 

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        {children}
      </main>
      
      {showNav && (
        <nav className="fixed bottom-0 left-0 right-0 glass-panel border-t border-white/10 px-6 py-3 flex justify-around items-center z-50 md:hidden">
           <NavLink to="/" icon={Home} label="Home" />
           <NavLink to="/dashboard" icon={LayoutDashboard} label="Overview" />
           <NavLink to="/visit/123/lobby" icon={Stethoscope} label="Visit" />
        </nav>
      )}

      {/* Desktop Quick Nav for Demo Purposes */}
      <div className="fixed top-4 right-4 z-[100] hidden md:flex space-x-4">
        <Link to="/" className="text-xs font-mono text-slate-500 hover:text-white">Public</Link>
        <Link to="/dashboard" className="text-xs font-mono text-slate-500 hover:text-white">App</Link>
        <Link to="/visit/123/lobby" className="text-xs font-mono text-slate-500 hover:text-white">Lobby</Link>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/visit/:id/lobby" element={<LobbyMode />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;