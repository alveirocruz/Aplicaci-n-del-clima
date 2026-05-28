export default function Forecast({ daily, getWeatherEmoji }) {
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-5">
        Pronóstico 7 días
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {daily.time.slice(0, 7).map((day, index) => (
          <div
            key={index}
            className="bg-slate-900/40 rounded-2xl p-4 text-center"
          >
            <p className="mb-2">{day}</p>

            <div className="text-4xl mb-2">
              {getWeatherEmoji(daily.weather_code[index])}
            </div>

            <h4 className="text-xl font-bold text-cyan-400">
              {daily.temperature_2m_max[index]}°
            </h4>

            <p className="text-slate-400">
              {daily.temperature_2m_min[index]}°
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}