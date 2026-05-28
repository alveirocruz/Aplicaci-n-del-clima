import Forecast from './Forecast'
import { Wind, Droplets, Thermometer } from 'lucide-react'

export default function WeatherCard({ weather, getWeatherEmoji }) {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-4xl font-bold mb-2">
            {weather.city}
          </h2>

          <p className="text-slate-300">
            {weather.country}
          </p>
        </div>

        <div className="text-right">
          <div className="text-6xl mb-2">
            {getWeatherEmoji(weather.daily.weather_code[0])}
          </div>

          <div className="text-5xl font-bold text-cyan-400">
            {weather.current.temperature_2m}°C
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-900/40 rounded-2xl p-5">
          <div className="flex gap-2 items-center mb-2">
            <Wind size={18} />
            <span>Viento</span>
          </div>

          <h3 className="text-2xl font-bold">
            {weather.current.wind_speed_10m} km/h
          </h3>
        </div>

        <div className="bg-slate-900/40 rounded-2xl p-5">
          <div className="flex gap-2 items-center mb-2">
            <Droplets size={18} />
            <span>Humedad</span>
          </div>

          <h3 className="text-2xl font-bold">
            {weather.current.relative_humidity_2m}%
          </h3>
        </div>

        <div className="bg-slate-900/40 rounded-2xl p-5">
          <div className="flex gap-2 items-center mb-2">
            <Thermometer size={18} />
            <span>Máxima</span>
          </div>

          <h3 className="text-2xl font-bold">
            {weather.daily.temperature_2m_max[0]}°C
          </h3>
        </div>
      </div>
      <Forecast daily={weather.daily} getWeatherEmoji={getWeatherEmoji} />
    </div>
  )
}