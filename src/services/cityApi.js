export async function fetchCities(city) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5&language=es&format=json`
  );

  return response.json();
}