import { Sun, Moon } from 'lucide-react'

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <div className="flex justify-between items-center mb-10">
      <div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          WeatherSphere
        </h1>

        <p className="text-slate-300 mt-2">
          Clima global en tiempo real
        </p>
      </div>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-5 py-3 rounded-2xl bg-white/10 border border-white/10 flex gap-2 items-center"
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        Tema
      </button>
    </div>
  )
}