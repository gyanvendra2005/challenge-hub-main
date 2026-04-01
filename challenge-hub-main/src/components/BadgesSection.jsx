import { Trophy, Target, Flame, Star, Crown, Zap } from 'lucide-react';

const BadgesSection = () => {
  const badges = [
    { icon: Trophy, name: 'First Blood', description: 'Solved first problem', unlocked: true, color: 'text-yellow-500' },
    { icon: Flame, name: '7 Day Streak', description: '7 days in a row', unlocked: true, color: 'text-orange-500' },
    { icon: Star, name: '50 Problems', description: 'Solved 50 challenges', unlocked: true, color: 'text-blue-500' },
    { icon: Target, name: 'Accuracy Pro', description: '90% success rate', unlocked: true, color: 'text-green-500' },
    { icon: Crown, name: 'Top 100', description: 'Reached top 100', unlocked: false, color: 'text-purple-500' },
    { icon: Zap, name: 'Speed Demon', description: 'Fast solver', unlocked: false, color: 'text-cyan-500' },
  ];

  return (
    <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
      <h3 className="text-sm font-bold mb-4">Achievements</h3>
      
      <div className="grid grid-cols-3 gap-3">
        {badges.map((badge, index) => {
          const Icon = badge.icon;
          return (
            <div 
              key={index}
              className={`flex flex-col items-center p-3 rounded-lg border transition-all hover:scale-105 ${
                badge.unlocked 
                  ? 'bg-gray-800/50 border-gray-700 cursor-pointer' 
                  : 'bg-gray-900 border-gray-800 opacity-40'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                badge.unlocked ? `bg-${badge.color.split('-')[1]}-500/20` : 'bg-gray-800'
              }`}>
                <Icon className={`w-5 h-5 ${badge.unlocked ? badge.color : 'text-gray-600'}`} />
              </div>
              <p className="text-[10px] font-semibold text-center">{badge.name}</p>
              <p className="text-[9px] text-gray-500 text-center mt-0.5">{badge.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BadgesSection;
