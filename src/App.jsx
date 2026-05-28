import { useEffect, useState } from 'react'

import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import History from './components/History'

import { fetchWeather } from './services/weatherApi'
import { fetchCities } from './services/cityApi'

export default function App() {
  const [city, setCity] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [weatherCards, setWeatherCards] = useState([])
  const [history, setHistory] = useState([])
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem('weather-history')) || []

    setHistory(savedHistory)
  }, [])

  async function fetchSuggestions(value) {
    setCity(value)

    if (value.length < 2) {
      setSuggestions([])
      return
    }

    try {
      const data = await fetchCities(value)

      setSuggestions(data.results || [])
    } catch (error) {
      console.error(error)
    }
  }

  async function searchWeather(selectedCity) {
    try {
      const geoData = await fetchCities(selectedCity)

      if (!geoData.results || geoData.results.length === 0) {
        alert('Ciudad no encontrada')
        return
      }

      const location = geoData.results[0]

      const weatherData = await fetchWeather(
        location.latitude,
        location.longitude
      )

      const weatherObject = {
        id: Date.now(),
        city: location.name,
        country: location.country,
        current: weatherData.current,
        daily: weatherData.daily,
      }

      setWeatherCards((prev) => [weatherObject, ...prev])

      const newHistory = [
        selectedCity,
        ...history.filter((c) => c !== selectedCity),
      ].slice(0, 8)

      setHistory(newHistory)

      localStorage.setItem(
        'weather-history',
        JSON.stringify(newHistory)
      )

      setSuggestions([])
      setCity('')
    } catch (error) {
      console.error(error)
      alert('Error obteniendo clima')
    }
  }

  function getWeatherEmoji(code) {
    if (code === 0) return '☀️'
    if (code <= 3) return '🌤️'
    if (code <= 61) return '🌧️'
    if (code <= 71) return '❄️'
    return '⛈️'
  }

  return (
    <div
      className={`min-h-screen p-6 transition-all duration-500 ${
        darkMode
          ? 'bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white'
          : 'bg-gradient-to-br from-sky-100 via-cyan-100 to-blue-200 text-black'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <SearchBar
          city={city}
          setCity={setCity}
          suggestions={suggestions}
          fetchSuggestions={fetchSuggestions}
          searchWeather={searchWeather}
        />

        <History
          history={history}
          searchWeather={searchWeather}
        />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {weatherCards.map((weather) => (
            <WeatherCard
              key={weather.id}
              weather={weather}
              getWeatherEmoji={getWeatherEmoji}
            />
          ))}
        </div>

        {weatherCards.length === 0 && (
          <div className="text-center mt-24">
            <div className="text-8xl mb-6">🌍</div>

            <h2 className="text-4xl font-bold mb-4">
              Explora el clima mundial
            </h2>

            <p className="text-slate-300 text-lg">
              Busca ciudades del mundo y consulta clima,
              pronósticos e historial meteorológico.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}