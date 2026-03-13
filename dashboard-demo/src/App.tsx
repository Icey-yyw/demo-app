import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Campaigns } from './pages/Campaigns';
import { Analytics } from './pages/Analytics';
import { Materials } from './pages/Materials';
import { Settings } from './pages/Settings';
import { Radar } from './pages/Radar';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="materials" element={<Materials />} />
          <Route path="settings" element={<Settings />} />
          <Route path="radar" element={<Radar />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
