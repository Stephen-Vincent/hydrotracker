function HealthAlert({ status, insight }) {
  if (!status && !insight) return null;

  return (
    <>
      {/* Health Status Alert */}
      {status && (
        <div
          className={`bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border transition-all duration-500 p-6 ${
            status.severity === "warning"
              ? "border-orange-200 shadow-orange-500/10"
              : status.severity === "success"
              ? "border-green-200 shadow-green-500/10"
              : "border-blue-200 shadow-blue-500/10"
          }`}
        >
          <div className="flex items-start gap-4">
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full ${
                status.severity === "warning"
                  ? "bg-orange-100"
                  : status.severity === "success"
                  ? "bg-green-100"
                  : "bg-blue-100"
              }`}
            >
              {status.severity === "warning"
                ? "⚠️"
                : status.severity === "success"
                ? "✅"
                : "💡"}
            </div>
            <div className="flex-1">
              <h3
                className={`font-bold text-lg mb-1 ${
                  status.severity === "warning"
                    ? "text-orange-800"
                    : status.severity === "success"
                    ? "text-green-800"
                    : "text-blue-800"
                }`}
              >
                {status.message}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {status.detail}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Time-Based Insights */}
      {insight && (
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-purple-200 shadow-purple-500/10 transition-all duration-500 p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-full text-lg">
              {insight.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1 text-purple-800">
                {insight.message}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {insight.detail}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default HealthAlert;
