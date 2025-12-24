import { BehaviorProvider } from './context/BehaviorContext';
import { StickmanAvatar } from './components/StickmanAvatar';
import { useActivityDetector } from './hooks/useActivityDetector';
import { useReminderSystem } from './hooks/useReminderSystem';
import './App.css';

// Inner component that uses the behavior hooks
const InnerApp = () => {
  // Initialize behavior detection systems
  useActivityDetector();
  useReminderSystem();

  return (
    <div className="app-container">
      <div className="no-drag">
        <StickmanAvatar />
      </div>
    </div>
  );
};

function App() {
  return (
    <BehaviorProvider>
      <InnerApp />
    </BehaviorProvider>
  );
}

export default App;
