function QuickLogButtons({ drinkTypes, onLogDrink }) {
  return (
    <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-500/10 border border-white/20 p-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Quick Log Drinks
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {drinkTypes.map((drink) => (
          <button
            key={drink.id}
            onClick={() => onLogDrink(drink.id)}
            className={`group relative p-6 text-center rounded-2xl border-2 transition-all duration-300 hover:scale-110 hover:rotate-1 active:scale-95 ${
              drink.category === "coffee"
                ? "bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 hover:border-amber-300 hover:shadow-2xl hover:shadow-amber-500/25"
                : "bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/25"
            }`}
          >
            <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">
              {drink.icon}
            </div>
            <div
              className={`font-bold text-lg mb-1 ${
                drink.category === "coffee" ? "text-amber-800" : "text-blue-800"
              }`}
            >
              {drink.name}
            </div>
            <div
              className={`text-sm font-medium ${
                drink.category === "coffee" ? "text-amber-600" : "text-blue-600"
              }`}
            >
              {drink.volume_ml}ml
            </div>

            {/* Hover effect overlay */}
            <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickLogButtons;
