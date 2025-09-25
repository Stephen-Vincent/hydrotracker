import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import Auth from "./components/Auth";
import Header from "./components/Header";
import HealthAlert from "./components/HealthAlert";
import StatsCards from "./components/StatsCards";
import QuickLogButtons from "./components/QuickLogButtons";
import ActivityLog from "./components/ActivityLog.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [drinkTypes, setDrinkTypes] = useState([]);
  const [todayLogs, setTodayLogs] = useState([]);
  const [hydrationStreak, setHydrationStreak] = useState(0);

  // Check if user is logged in
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load data when user logs in
  useEffect(() => {
    if (user) {
      loadDrinkTypes();
      loadTodayLogs();
      loadHydrationStreak();
    }
  }, [user]);

  // Update streak when logs change
  useEffect(() => {
    if (user && todayLogs.length > 0) {
      loadHydrationStreak();
    }
  }, [todayLogs]);

  // Load available drink options from database
  const loadDrinkTypes = async () => {
    const { data, error } = await supabase
      .from("drink_types")
      .select("*")
      .order("id");

    if (error) {
      console.error("Error loading drink types:", error);
    } else {
      setDrinkTypes(data || []);
    }
  };

  // Load today's logs
  const loadTodayLogs = async () => {
    const today = new Date().toISOString().split("T")[0];

    const { data, error } = await supabase
      .from("drink_logs")
      .select(
        `
        *,
        drink_types (name, category, volume_ml, icon)
      `
      )
      .gte("logged_at", `${today}T00:00:00`)
      .lte("logged_at", `${today}T23:59:59`)
      .order("logged_at", { ascending: false });

    if (error) {
      console.error("Error loading logs:", error);
    } else {
      setTodayLogs(data || []);
    }
  };

  // Calculate hydration streak
  const loadHydrationStreak = async () => {
    const { data, error } = await supabase
      .from("drink_logs")
      .select(
        `
        logged_at,
        drink_types (category, volume_ml)
      `
      )
      .eq("drink_types.category", "water")
      .gte(
        "logged_at",
        new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
      )
      .order("logged_at", { ascending: false });

    if (error || !data) {
      setHydrationStreak(0);
      return;
    }

    // Group by date and calculate daily water totals
    const dailyTotals = {};
    data.forEach((log) => {
      const date = new Date(log.logged_at).toISOString().split("T")[0];
      dailyTotals[date] = (dailyTotals[date] || 0) + log.drink_types.volume_ml;
    });

    // Count consecutive days with 1500ml+ water
    let streak = 0;
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = checkDate.toISOString().split("T")[0];

      if (dailyTotals[dateStr] >= 1500) {
        streak++;
      } else {
        break;
      }
    }

    setHydrationStreak(streak);
  };

  // Log a drink entry
  const logDrink = async (drinkTypeId) => {
    const { error } = await supabase.from("drink_logs").insert([
      {
        user_id: user.id,
        drink_type_id: drinkTypeId,
        logged_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      console.error("Error logging drink:", error);
    } else {
      loadTodayLogs();
    }
  };

  // Delete a drink entry
  const deleteDrink = async (logId) => {
    const { error } = await supabase
      .from("drink_logs")
      .delete()
      .eq("id", logId);

    if (error) {
      console.error("Error deleting drink:", error);
    } else {
      loadTodayLogs();
    }
  };

  // Calculate today's totals
  const getTodayTotals = () => {
    const coffee = todayLogs
      .filter((log) => log.drink_types.category === "coffee")
      .reduce((total, log) => total + log.drink_types.volume_ml, 0);

    const water = todayLogs
      .filter((log) => log.drink_types.category === "water")
      .reduce((total, log) => total + log.drink_types.volume_ml, 0);

    return { coffee, water };
  };

  // Health status checker
  const getHealthStatus = () => {
    const { coffee, water } = getTodayTotals();
    const currentHour = new Date().getHours();

    if (coffee > 1200) {
      return {
        type: "coffee-high",
        severity: "warning",
        message: "Consider moderating coffee intake",
        detail:
          "You've had quite a bit of coffee today. Consider switching to water for better hydration balance.",
      };
    }

    if (currentHour >= 14 && water < 1000) {
      return {
        type: "water-low",
        severity: "info",
        message: "Time to hydrate more",
        detail:
          "It's afternoon and your water intake is low. Consider increasing your water consumption.",
      };
    }

    if (coffee > 500 && water < 500) {
      return {
        type: "balance",
        severity: "warning",
        message: "Balance your hydration",
        detail:
          "You've had more coffee than water today. Try having a glass of water between coffees.",
      };
    }

    if (water >= 1500 && coffee <= 800) {
      return {
        type: "good",
        severity: "success",
        message: "Great hydration balance!",
        detail:
          "You're maintaining a healthy balance of water and moderate coffee intake.",
      };
    }

    return null;
  };

  // Get time-based insights
  const getTimeInsights = () => {
    const currentHour = new Date().getHours();
    const { coffee, water } = getTodayTotals();

    if (currentHour < 10) {
      if (water === 0) {
        return {
          message: "Start your day with hydration",
          detail:
            "Consider having a glass of water before your first coffee to jumpstart your metabolism.",
          icon: "🌅",
        };
      }
    }

    if (currentHour >= 10 && currentHour < 12) {
      if (coffee > 700 && water < 300) {
        return {
          message: "Balance your morning intake",
          detail:
            "You've had some coffee this morning. A glass of water would help maintain hydration balance.",
          icon: "⚖️",
        };
      }
    }

    if (currentHour >= 14 && currentHour < 17) {
      if (coffee > 1000) {
        return {
          message: "Consider switching to water",
          detail:
            "Afternoon caffeine might affect your sleep later. Water can help maintain energy naturally.",
          icon: "🕐",
        };
      }
      if (water < 1000) {
        return {
          message: "Afternoon hydration check",
          detail:
            "Your body needs consistent hydration throughout the day. How about some water?",
          icon: "💧",
        };
      }
    }

    if (currentHour >= 17) {
      if (water >= 1500 && coffee <= 600) {
        return {
          message: "Great hydration today!",
          detail:
            "You've maintained good water intake and moderate coffee consumption. Well done!",
          icon: "✨",
        };
      }
    }

    return null;
  };

  if (!user) {
    return <Auth />;
  }

  const { coffee, water } = getTodayTotals();
  const healthStatus = getHealthStatus();
  const timeInsight = getTimeInsights();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
      </div>

      <Header user={user} />

      <main className="relative max-w-4xl mx-auto px-6 py-8 space-y-8">
        <HealthAlert status={healthStatus} insight={timeInsight} />

        <StatsCards
          coffee={coffee}
          water={water}
          hydrationStreak={hydrationStreak}
        />

        <QuickLogButtons drinkTypes={drinkTypes} onLogDrink={logDrink} />

        <ActivityLog
          logs={todayLogs}
          onLogDrink={logDrink}
          onDeleteDrink={deleteDrink}
        />
      </main>
    </div>
  );
}

export default App;
