import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Award, Frown } from 'lucide-react';

interface ResultScreenProps {
  nepalScore: number;
  opponentScore: number;
  onPlayAgain: () => void;
}

export function ResultScreen({ nepalScore, opponentScore, onPlayAgain }: ResultScreenProps) {
  const result = 
    nepalScore > opponentScore ? 'win' :
    nepalScore < opponentScore ? 'lose' :
    'draw';

  const resultConfig = {
    win: {
      title: '🎉 Nepal Wins! 🎉',
      icon: Trophy,
      color: 'text-green-600',
      bgGradient: 'from-green-500/20 to-nepal-blue/20',
      message: 'Congratulations! Nepal has won the match!',
      emoji: '🏆'
    },
    lose: {
      title: '😔 Nepal Loses',
      icon: Frown,
      color: 'text-red-600',
      bgGradient: 'from-red-500/20 to-gray-500/20',
      message: 'Better luck next time!',
      emoji: '💔'
    },
    draw: {
      title: '🤝 Match Draw',
      icon: Award,
      color: 'text-yellow-600',
      bgGradient: 'from-yellow-500/20 to-nepal-blue/20',
      message: 'What a close match!',
      emoji: '🤝'
    }
  };

  const config = resultConfig[result];
  const Icon = config.icon;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-white/95 backdrop-blur-sm shadow-2xl border-4 border-nepal-blue">
        <CardHeader className={`bg-gradient-to-r ${config.bgGradient} border-b-4 border-nepal-blue/20`}>
          <CardTitle className="text-center space-y-4">
            <div className="flex justify-center">
              <Icon className={`w-20 h-20 ${config.color} animate-bounce`} />
            </div>
            <h2 className={`text-5xl font-bold ${config.color}`}>
              {config.title}
            </h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 md:p-12 space-y-8">
          {/* Result emoji */}
          <div className="text-center text-8xl animate-pulse">
            {config.emoji}
          </div>

          {/* Scores */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-nepal-blue/10 to-nepal-red/10 rounded-lg p-6">
              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">🇳🇵 Nepal</div>
                  <div className="text-5xl font-bold text-nepal-blue">{nepalScore}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-400">VS</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">Opponent</div>
                  <div className="text-5xl font-bold text-gray-700">{opponentScore}</div>
                </div>
              </div>
            </div>

            {/* Result message */}
            <div className="text-center">
              <p className="text-2xl text-gray-700 font-semibold">
                {config.message}
              </p>
              {result === 'win' && (
                <p className="text-lg text-gray-600 mt-2">
                  Nepal won by {nepalScore - opponentScore} runs!
                </p>
              )}
              {result === 'lose' && (
                <p className="text-lg text-gray-600 mt-2">
                  Nepal lost by {opponentScore - nepalScore} runs.
                </p>
              )}
            </div>
          </div>

          {/* Play Again Button */}
          <div className="flex justify-center pt-4">
            <Button
              onClick={onPlayAgain}
              size="lg"
              className="px-12 py-6 text-2xl font-bold bg-gradient-to-r from-nepal-blue to-nepal-red hover:from-nepal-blue/90 hover:to-nepal-red/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Play Again
            </Button>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 pt-4">
            © 2025. Built with love using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-nepal-blue hover:underline font-semibold"
            >
              caffeine.ai
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
