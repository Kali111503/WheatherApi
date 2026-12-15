async function getWeather() {

    let city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    try {

        // Step 1: Get latitude and longitude of city
        let geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
        );

        let geoData = await geoResponse.json();

        if (!geoData.results) {
            document.getElementById("result").innerHTML =
                "City not found";
            return;
        }

        let latitude = geoData.results[0].latitude;
        let longitude = geoData.results[0].longitude;
        let cityName = geoData.results[0].name;

        // Step 2: Get weather using latitude and longitude
        let weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        let weatherData = await weatherResponse.json();

        // Step 3: Display weather
        let temperature = weatherData.current.temperature_2m;
        let humidity = weatherData.current.relative_humidity_2m;
        let windSpeed = weatherData.current.wind_speed_10m;

        document.getElementById("result").innerHTML = `
            <h2>${cityName}</h2>

            <p>🌡️ Temperature: ${temperature} °C</p>

            <p>💧 Humidity: ${humidity}%</p>

            <p>💨 Wind Speed: ${windSpeed} km/h</p>
        `;

    } catch (error) {

        console.log(error);

        document.getElementById("result").innerHTML =
            "Something went wrong!";
    }
}