import { useEffect } from 'react';
import './styles/global.css';
import './App.css';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

function App() {
  const { isPlaying, toggle } = useAnimation(true);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [toggle]);

  return (
    <main className="app">
      <h1 className="title">🐱 댄싱 캣</h1>
      <DancingCat isPlaying={isPlaying} />
      <AnimationControls isPlaying={isPlaying} onToggle={toggle} />
      <p className="keyboard-hint">스페이스바로도 제어할 수 있어요</p>
    </main>
  );
}

export default App;
