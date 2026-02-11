import { useRef, useEffect } from 'react';
import { Game } from 'phaser';
import StartGame from './game/main';
import { EventBus } from './game/EventBus';

function App() {
  const gameRef = useRef<Game | null>(null);

  useEffect(() => {
    if (!gameRef.current) {
      gameRef.current = StartGame('game-container');
    }

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
      EventBus.removeAllListeners();
    };
  }, []);

  return (
    <div id="app">
      <div id="game-container"></div>
    </div>
  );
}

export default App;
