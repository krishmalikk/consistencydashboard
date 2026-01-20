import { useStore } from './store/useStore';
import { Layout } from './components/layout';
import { Dashboard } from './components/Dashboard';
import { CalendarView } from './components/calendar';
import { InternshipTracker } from './components/internships';
import { MusicDashboard } from './components/music';
import { ReflectionPanel } from './components/reflections';
import { Settings } from './components/Settings';

function App() {
  const { activeView } = useStore();

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'calendar':
        return <CalendarView />;
      case 'internships':
        return <InternshipTracker />;
      case 'music':
        return <MusicDashboard />;
      case 'reflections':
        return <ReflectionPanel />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return <Layout>{renderView()}</Layout>;
}

export default App;
