const Profilerighttop = () => {
  const radius = 45;
  const stroke = 5;
  const circumference = 2 * Math.PI * radius;

  // Example counts
  const easy = 20;
  const medium = 15;
  const hard = 10;

  const total = easy + medium + hard;

  // Convert to percentages
  const easyPercent = easy / total;
  const mediumPercent = medium / total;
  const hardPercent = hard / total;

  // Convert to stroke lengths
  const easyLength = circumference * easyPercent;
  const mediumLength = circumference * mediumPercent;
  const hardLength = circumference * hardPercent;

  return (
    <div className="flex items-center gap-8">
      {/* LEFT: CIRCLE */}
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 100 100" className="w-32 h-32">
          {/* Background */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#1f2937"
            strokeWidth={stroke}
            fill="none"
          />

          {/* EASY */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#22c55e"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${easyLength} ${circumference}`}
            strokeDashoffset="0"
            transform="rotate(-90 50 50)"
            strokeLinecap="round"
          />

          {/* MEDIUM */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#eab308"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${mediumLength} ${circumference}`}
            strokeDashoffset={-easyLength}
            transform="rotate(-90 50 50)"
            strokeLinecap="round"
          />

          {/* HARD */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#ef4444"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${hardLength} ${circumference}`}
            strokeDashoffset={-(easyLength + mediumLength)}
            transform="rotate(-90 50 50)"
            strokeLinecap="round"
          />

          {/* CENTER */}
          <text
            x="50"
            y="50"
            dominantBaseline="middle"
            textAnchor="middle"
            className="fill-white text-base font-bold"
          >
            {total}
          </text>
        </svg>
        <p className="text-xs text-gray-400 mt-2">Total Solved</p>
      </div>

      {/* RIGHT: STATS */}
      <div className="flex flex-col gap-2.5">
        <div className="border border-green-500/50 rounded-lg px-5 py-2 bg-green-500/5 hover:bg-green-500/10 transition-colors">
          <p className="text-green-500 text-[10px] font-semibold uppercase tracking-wide">Easy</p>
          <p className="text-white font-bold text-sm">{easy}<span className="text-gray-500 text-xs">/46</span></p>
        </div>

        <div className="border border-yellow-500/50 rounded-lg px-5 py-2 bg-yellow-500/5 hover:bg-yellow-500/10 transition-colors">
          <p className="text-yellow-500 text-[10px] font-semibold uppercase tracking-wide">Medium</p>
          <p className="text-white font-bold text-sm">{medium}<span className="text-gray-500 text-xs">/65</span></p>
        </div>

        <div className="border border-red-500/50 rounded-lg px-5 py-2 bg-red-500/5 hover:bg-red-500/10 transition-colors">
          <p className="text-red-500 text-[10px] font-semibold uppercase tracking-wide">Hard</p>
          <p className="text-white font-bold text-sm">{hard}<span className="text-gray-500 text-xs">/55</span></p>
        </div>
      </div>
    </div>
  );
};

export default Profilerighttop;