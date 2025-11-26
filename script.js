
async function handleFetchClick() {
    const lat = document.getElementById('latitude-input').value;
    const lon = document.getElementById('longitude-input').value;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;

        // Mostrar datos
        document.getElementById('temp-display').textContent = temp.toFixed(1);
        document.getElementById('wind-display').textContent = wind.toFixed(1);
        document.getElementById('weather-result').classList.remove('hidden');

        console.log(`Temp: ${temp}°C, Wind: ${wind} km/h`);
    } catch (error) {
        console.error("Error al obtener datos:", error);
        alert("No se pudo obtener el clima. Revisa la consola.");
    }
}
