import { useState } from "react";
import { supabase } from "../supabaseClient";

// Modern auth component
function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      // Try to sign up if login fails
      await supabase.auth.signUp({ email, password });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative overflow-hidden flex items-center justify-center px-4">
      {/* Matching background shapes from main app */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-indigo-400/5 to-purple-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-md w-full space-y-8 z-10">
        {/* Modern Header */}
        <div className="text-center space-y-4">
          {/* App Logo */}
          <div className="flex items-center justify-center mt-4">
            <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl shadow-2xl shadow-indigo-500/25 mb-2">
              <span className="text-3xl">💧</span>
            </div>
          </div>

          {/* App Title */}
          <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              HydroTracker
            </h1>
            <p className="text-lg font-medium text-gray-700">
              Coffee vs Water Balance
            </p>
            <p className="text-gray-500 mt-2">
              Sign in to start your hydration journey
            </p>
          </div>
        </div>

        {/* Glassmorphic Form Card */}
        <div className="bg-white/70 backdrop-blur-xl py-10 px-8 shadow-2xl shadow-indigo-500/10 rounded-3xl border border-white/20 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-2xl"></div>

          <form onSubmit={handleLogin} className="relative space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-bold text-gray-800"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-5 py-4 bg-white/60 backdrop-blur-sm border border-white/30 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all duration-300 placeholder-gray-400 text-gray-800 font-medium shadow-lg shadow-gray-500/5 hover:bg-white/80"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-bold text-gray-800"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-5 py-4 bg-white/60 backdrop-blur-sm border border-white/30 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all duration-300 placeholder-gray-400 text-gray-800 font-medium shadow-lg shadow-gray-500/5 hover:bg-white/80"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl transform ${
                loading
                  ? "bg-gray-400 cursor-not-allowed text-white scale-95"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105 active:scale-95 hover:-translate-y-1"
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing you in...</span>
                </div>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span>Get Started</span>
                  <svg
                    className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    ></path>
                  </svg>
                </span>
              )}
            </button>
          </form>

          <div className="mt-8 text-center relative">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-gray-300"></div>
              <span className="text-sm font-medium text-gray-500">
                New here?
              </span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-gray-300"></div>
            </div>
            <p className="text-sm font-medium text-gray-600 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              Don't worry! We'll create your account automatically 🚀
            </p>
          </div>
        </div>

        {/* Modern Footer */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-8 text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium">Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium">Fast</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium">Private</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
            Track your daily coffee and water intake to build healthier
            hydration habits
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;
