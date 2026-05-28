import { Search, MapPin } from 'lucide-react'

export default function SearchBar({
  city,
  setCity,
  suggestions,
  fetchSuggestions,
  searchWeather,
}) {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 mb-8 border border-white/10">
      <div className="flex flex-col lg:flex-row gap-4 relative">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-4 opacity-60" />

          <input
            value={city}
            onChange={(e) => fetchSuggestions(e.target.value)}
            type="text"
            placeholder="Buscar ciudad..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-900/50 border border-slate-700 text-white"
          />

          {suggestions.length > 0 && (
            <div className="absolute w-full mt-2 bg-slate-900 rounded-2xl overflow-hidden z-50 border border-slate-700">
              {suggestions.map((item, index) => (
                <button
                  key={index}
                  onClick={() => searchWeather(item.name)}
                  className="w-full px-5 py-4 text-left hover:bg-slate-800 flex justify-between"
                >
                  <div>
                    <p>{item.name}</p>
                    <p className="text-sm text-slate-400">
                      {item.country}
                    </p>
                  </div>

                  <MapPin size={18} />
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={() => searchWeather(city)}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold"
        >
          Buscar
        </button>
      </div>
    </div>
  )
}