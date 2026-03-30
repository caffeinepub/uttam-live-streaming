import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-white/95 backdrop-blur-sm shadow-2xl border-4 border-nepal-red">
        <CardContent className="p-8 md:p-12 text-center space-y-8">
          {/* Cricket ball decoration */}
          <div className="flex justify-center">
            <img 
              src="/assets/generated/nepal-cricket-ball.dim_400x400.png" 
              alt="Cricket Ball"
              className="w-32 h-32 animate-bounce"
            />
          </div>

          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-nepal-blue">
              🇳🇵 Welcome to Nepal Cricket Game 🇳🇵
            </h1>
            <p className="text-xl text-gray-700">
              Play a thrilling 6-ball cricket match!
            </p>
          </div>

          {/* Game rules */}
          <div className="bg-gradient-to-r from-nepal-blue/10 to-nepal-red/10 rounded-lg p-6 space-y-3 text-left">
            <div className="flex items-center gap-2 text-nepal-blue font-semibold text-lg">
              <Trophy className="w-5 h-5" />
              <span>How to Play:</span>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-nepal-red font-bold">•</span>
                <span>Click "Bowl" to play each ball (6 balls total)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-nepal-red font-bold">•</span>
                <span>Score runs: 0, 1, 2, 3, 4, or 6</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-nepal-red font-bold">•</span>
                <span>Watch out for wickets (W)!</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-nepal-red font-bold">•</span>
                <span>Beat the opponent's score to win!</span>
              </li>
            </ul>
          </div>

          {/* Start button */}
          <Button 
            onClick={onStart}
            size="lg"
            className="w-full md:w-auto px-12 py-6 text-2xl font-bold bg-gradient-to-r from-nepal-blue to-nepal-red hover:from-nepal-blue/90 hover:to-nepal-red/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Start Game
          </Button>

          {/* Equipment decoration */}
          <div className="flex justify-center pt-4">
            <img 
              src="/assets/generated/cricket-equipment-transparent.dim_200x200.png" 
              alt="Cricket Equipment"
              className="w-24 h-24 opacity-60"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
