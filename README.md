# 🌍 WeatherSphere

Aplicación moderna del clima desarrollada con React, Vite, Tailwind CSS y Open-Meteo API.

WeatherSphere permite consultar el clima en tiempo real de múltiples ciudades del mundo, visualizar pronósticos extendidos, almacenar historial de búsquedas y mostrar información meteorológica en una interfaz moderna y responsive.

---

# 🚀 Características Principales

✅ Clima actual en tiempo real  
✅ Pronóstico de 7 días  
✅ Historial de búsquedas  
✅ Búsqueda de múltiples ciudades  
✅ Autocompletado de ciudades  
✅ Diseño moderno y responsive  
✅ Modo oscuro / claro  
✅ Guardado en localStorage  
✅ Tarjetas dinámicas del clima  
✅ Íconos meteorológicos  
✅ Integración con APIs reales  

---

# 🛠 Tecnologías Utilizadas

## Frontend
- React
- JavaScript
- HTML5
- CSS3
- Tailwind CSS

## Herramientas
- Vite
- Lucide React

## APIs
- Open-Meteo API
- Open-Meteo Geocoding API

---

# 📂 Estructura del Proyecto

```bash
weather-app/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCard.jsx
│   │   ├── Forecast.jsx
│   │   └── History.jsx
│   │
│   ├── services/
│   │   ├── weatherApi.js
│   │   └── cityApi.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md