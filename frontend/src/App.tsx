import { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { GameScreen } from './components/GameScreen';
import { ResultScreen } from './components/ResultScreen';
import { Toaster } from '@/components/ui/sonner';

export type GameState = 'welcome' | 'playing' | 'result';

export interface BallResult {
  outcome: number | 'W';
  commentary: string;
  emoji: string;
}

function App() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [nepalScore, setNepalScore] = useState(0);
  const [ballResults, setBallResults] = useState<BallResult[]>([]);
  const [opponentScore, setOpponentScore] = useState(0);

  const startGame = () => {
    setGameState('playing');
    setNepalScore(0);
    setBallResults([]);
    setOpponentScore(0);
  };

  const endGame = (finalScore: number, opponent: number) => {
    setNepalScore(finalScore);
    setOpponentScore(opponent);
    setGameState('result');
  };

  const resetGame = () => {
    setGameState('welcome');
    setNepalScore(0);
    setBallResults([]);
    setOpponentScore(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-red-900 relative overflow-hidden">
      {/* Stadium background */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: 'url(/assets/generated/stadium-background.dim_1200x600.png)' }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {gameState === 'welcome' && <WelcomeScreen onStart={startGame} />}
        {gameState === 'playing' && (
          <GameScreen 
            onGameEnd={endGame}
            ballResults={ballResults}
            setBallResults={setBallResults}
          />
        )}
        {gameState === 'result' && (
          <ResultScreen 
            nepalScore={nepalScore}
            opponentScore={opponentScore}
            onPlayAgain={resetGame}
          />
        )}
      </div>

      <Toaster />
    </div>
  );
}

export default App;
