function StatsCards({ coffee, water, hydrationStreak }) {
  return (
    <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-500/10 border border-white/20 p-8 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-2xl"></div>

      {/* Header with Streak Badge */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Today's Hydration Status
        </h2>
        {hydrationStreak > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-bold rounded-full shadow-lg animate-pulse">
            <span>🔥</span>
            <span>{hydrationStreak} day streak!</span>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Coffee Counter - No Progress Bar */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl border border-amber-200/50 text-center group-hover:scale-105 transition-transform duration-300">
            <div className="text-5xl mb-4 filter drop-shadow-lg">☕</div>
            <h3 className="text-xl font-bold text-amber-800 mb-2">
              Coffee Today
            </h3>
            <p className="text-4xl font-black text-amber-900 mb-4">
              {coffee}
              <span className="text-xl text-amber-700">ml</span>
            </p>
            <div className="flex items-center justify-center gap-2 text-amber-700">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="text-sm font-medium">Tracking your intake</span>
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Water with Progress Bar and Target */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-200/50 text-center group-hover:scale-105 transition-transform duration-300">
            <div className="text-5xl mb-4 filter drop-shadow-lg">💧</div>
            <h3 className="text-xl font-bold text-blue-800 mb-2">
              Water Intake
            </h3>
            <p className="text-4xl font-black text-blue-900 mb-2">
              {water}
              <span className="text-xl text-blue-700">ml</span>
            </p>
            <div className="w-full bg-blue-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all duration-700 shadow-lg"
                style={{ width: `${Math.min((water / 2000) * 100, 100)}%` }}
              ></div>
            </div>
            <p className="text-sm text-blue-700 mt-2">Target: 2000ml</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsCards;
