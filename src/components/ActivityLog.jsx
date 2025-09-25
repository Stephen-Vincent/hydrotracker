function ActivityLog({ logs, onLogDrink, onDeleteDrink }) {
  return (
    <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-500/10 border border-white/20 p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Today's Activity</h3>
        <div className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium rounded-full">
          {logs.length} entries
        </div>
      </div>

      {logs.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-6 opacity-50">🎯</div>
          <p className="text-xl font-medium text-gray-500 mb-2">
            Ready to start your day?
          </p>
          <p className="text-gray-400">
            Log your first drink to begin tracking your hydration journey!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {logs.map((log, index) => {
            const timeAgo = Math.floor(
              (Date.now() - new Date(log.logged_at).getTime()) / (1000 * 60)
            );
            const isRecent = timeAgo < 5;

            return (
              <div
                key={log.id}
                className="group flex items-center justify-between p-5 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/30 hover:bg-white/80 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <span className="text-xl">{log.drink_types.icon}</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-800 text-lg">
                      {log.drink_types.name}
                    </span>
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="text-sm font-medium">
                        {log.drink_types.volume_ml}ml
                      </span>
                      <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                      <span className="text-sm">
                        {new Date(log.logged_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {isRecent && (
                        <>
                          <span className="w-1 h-1 bg-green-400 rounded-full animate-pulse"></span>
                          <span className="text-xs text-green-600 font-medium">
                            just now
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Log Another Button */}
                  <button
                    onClick={() => onLogDrink(log.drink_type_id)}
                    className="flex items-center justify-center w-9 h-9 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
                    title="Log another"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 4v16m8-8H4"
                      ></path>
                    </svg>
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => onDeleteDrink(log.id)}
                    className="flex items-center justify-center w-9 h-9 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
                    title="Delete entry"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      ></path>
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ActivityLog;
