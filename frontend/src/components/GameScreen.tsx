import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { BallResult } from '../App';

interface GameScreenProps {
  onGameEnd: (finalScore: number, opponentScore: number) => void;
  ballResults: BallResult[];
  setBallResults: (results: BallResult[]) => void;
}

const POSSIBLE_OUTCOMES = [0, 1, 2, 3, 4, 6, 'W'] as const;

const COMMENTARIES = {
  0: ['Dot ball!', 'No run!', 'Defended well!', 'Maiden ball!'],
  1: ['Single taken!', 'One run!', 'Quick single!', 'Rotates the strike!'],
  2: ['Two runs!', 'Good running!', 'Couple of runs!', 'Well placed!'],
  3: ['Three runs!', 'Excellent running!', 'Triple!', 'Great placement!'],
  4: ['FOUR! Boundary!', 'What a shot!', 'Four runs!', 'Cracking boundary!'],
  6: ['SIX! Maximum!', 'Out of the park!', 'Huge six!', 'Monster hit!'],
  W: ['OUT! Wicket falls!', 'Bowled!', 'Caught out!', 'Wicket!']
};

const EMOJIS = {
  0: '⚪',
  1: '1️⃣',
  2: '2️⃣',
  3: '3️⃣',
  4: '🔥',
  6: '🚀',
  W: '❌'
};

export function GameScreen({ onGameEnd, ballResults, setBallResults }: GameScreenProps) {
  const [currentBall, setCurrentBall] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [lastResult, setLastResult] = useState<number | 'W' | null>(null);

  const handleBowl = () => {
    if (currentBall > 6 || isAnimating) return;

    setIsAnimating(true);
    
    // Random outcome
    const outcome = POSSIBLE_OUTCOMES[Math.floor(Math.random() * POSSIBLE_OUTCOMES.length)];
    const commentaryOptions = COMMENTARIES[outcome];
    const commentary = commentaryOptions[Math.floor(Math.random() * commentaryOptions.length)];
    const emoji = EMOJIS[outcome];

    setLastResult(outcome);

    // Update score if not a wicket
    let newScore = totalScore;
    if (outcome !== 'W') {
      newScore = totalScore + outcome;
      setTotalScore(newScore);
    }

    // Add to results
    const newResult: BallResult = { outcome, commentary, emoji };
    setBallResults([...ballResults, newResult]);

    // Animation delay
    setTimeout(() => {
      setIsAnimating(false);
      setLastResult(null);

      // Check if innings complete
      if (currentBall === 6) {
        // Generate opponent score
        const opponent = Math.floor(Math.random() * 32) + 5; // 5-36
        setTimeout(() => {
          onGameEnd(newScore, opponent);
        }, 500);
      } else {
        setCurrentBall(currentBall + 1);
      }
    }, 1500);
  };

  const progress = (currentBall - 1) / 6 * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* Score Display */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-4 border-nepal-blue">
          <CardHeader className="bg-gradient-to-r from-nepal-blue to-nepal-red text-white">
            <CardTitle className="text-center text-4xl font-bold">
              🇳🇵 Nepal Cricket Team 🇳🇵
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            {/* Current Score */}
            <div className="text-center space-y-2">
              <div className="text-6xl md:text-8xl font-bold text-nepal-blue animate-pulse">
                {totalScore}
              </div>
              <div className="text-2xl text-gray-600">
                Ball {currentBall > 6 ? 6 : currentBall} of 6
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <Progress value={progress} className="h-3" />
              <div className="flex justify-between text-sm text-gray-500">
                <span>Start</span>
                <span>End of Over</span>
              </div>
            </div>

            {/* Last Result Animation */}
            {lastResult !== null && (
              <div className={`text-center py-8 ${
                lastResult === 'W' ? 'animate-shake' : 'animate-bounce'
              }`}>
                <div className={`text-8xl ${
                  lastResult === 6 ? 'text-nepal-red' :
                  lastResult === 4 ? 'text-orange-500' :
                  lastResult === 'W' ? 'text-red-600' :
                  'text-nepal-blue'
                }`}>
                  {EMOJIS[lastResult]}
                </div>
              </div>
            )}

            {/* Bowl Button */}
            <div className="flex justify-center pt-4">
              <Button
                onClick={handleBowl}
                disabled={currentBall > 6 || isAnimating}
                size="lg"
                className="px-16 py-8 text-3xl font-bold bg-gradient-to-r from-nepal-blue to-nepal-red hover:from-nepal-blue/90 hover:to-nepal-red/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnimating ? '🏏 Bowling...' : currentBall > 6 ? 'Over Complete!' : '🏏 Bowl'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Commentary Box */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-xl border-2 border-nepal-blue/30">
          <CardHeader>
            <CardTitle className="text-nepal-blue">📢 Live Commentary</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-48">
              <div className="space-y-3">
                {ballResults.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Click "Bowl" to start the match!
                  </p>
                ) : (
                  ballResults.map((result, index) => (
                    <div key={index}>
                      <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <span className="text-3xl">{result.emoji}</span>
                        <div className="flex-1">
                          <div className="font-semibold text-nepal-blue">
                            Ball {index + 1}
                          </div>
                          <div className="text-gray-700">{result.commentary}</div>
                        </div>
                        <div className={`font-bold text-xl ${
                          result.outcome === 'W' ? 'text-red-600' :
                          result.outcome === 6 ? 'text-nepal-red' :
                          result.outcome === 4 ? 'text-orange-500' :
                          'text-nepal-blue'
                        }`}>
                          {result.outcome === 'W' ? 'W' : `+${result.outcome}`}
                        </div>
                      </div>
                      {index < ballResults.length - 1 && <Separator className="my-2" />}
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
