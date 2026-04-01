import { Clock, CheckCircle2, Code } from 'lucide-react';

const RecentActivity = () => {
  const activities = [
    { 
      title: 'Two Sum', 
      difficulty: 'Easy', 
      time: '2 hours ago',
      status: 'completed',
      language: 'JavaScript'
    },
    { 
      title: 'Binary Tree Traversal', 
      difficulty: 'Medium', 
      time: '5 hours ago',
      status: 'completed',
      language: 'Python'
    },
    { 
      title: 'Dynamic Programming Challenge', 
      difficulty: 'Hard', 
      time: '1 day ago',
      status: 'completed',
      language: 'C++'
    },
  ];

  const difficultyColors = {
    Easy: 'text-green-500 bg-green-500/10 border-green-500/30',
    Medium: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30',
    Hard: 'text-red-500 bg-red-500/10 border-red-500/30',
  };

  return (
    <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold">Recent Activity</h3>
        <Clock className="w-4 h-4 text-gray-400" />
      </div>
      
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors border border-gray-800"
          >
            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate">{activity.title}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={`text-[10px] px-2 py-0.5 rounded border ${difficultyColors[activity.difficulty as keyof typeof difficultyColors]}`}>
                  {activity.difficulty}
                </span>
                <span className="text-[10px] text-gray-500 flex items-center gap-1">
                  <Code className="w-3 h-3" />
                  {activity.language}
                </span>
              </div>
            </div>
            <span className="text-[10px] text-gray-500 whitespace-nowrap">{activity.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
