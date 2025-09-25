import { supabase } from "../supabaseClient";

function Header({ user }) {
  return (
    <header className="relative bg-white/60 backdrop-blur-xl border-b border-white/20 px-6 py-6 shadow-lg shadow-indigo-500/5">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
            <span className="text-2xl">💧</span>
          </div>
          <div>
            <h1 className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              HydroTracker
            </h1>
            <p className="text-sm text-gray-600">Coffee vs Water Balance</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700">Welcome back!</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
          <button
            onClick={() => supabase.auth.signOut()}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-white bg-white/70 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 backdrop-blur-sm rounded-xl border border-white/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
