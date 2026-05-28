export default function History({ history, searchWeather }) {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-4">
        Historial de búsquedas
      </h3>

      <div className="flex flex-wrap gap-3">
        {history.map((item, index) => (
          <button
            key={index}
            onClick={() => searchWeather(item)}
            className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/20"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}