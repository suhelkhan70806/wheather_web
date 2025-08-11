$(document).ready(function() {
    const apiKey = '4268abf6558f2347a310dc56334cbf7c'; // Replace with your OpenWeatherMap API key
    const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

    $('#getWeatherBtn').click(function() {
        const city = $('#cityInput').val();
        if (city) {
            $.ajax({
                url: apiUrl + city + '&appid=' + apiKey,
                method: 'GET',
                success: function(data) {
                    if (data.cod === 200) { // Check if the response is successful
                        const weather = `
                            <h2>${data.name}, ${data.sys.country}</h2>
                            <p>Temperature: ${data.main.temp}°C</p>
                            <p>Weather: ${data.weather[0].description}</p>
                            <p>Humidity: ${data.main.humidity}%</p>
                            <p>Wind Speed: ${data.wind.speed} m/s</p>
                            <p>Pressure: ${data.main.pressure} hPa</p>
                            <p>Visibility: ${data.visibility} m</p>
                            <p>Cloudiness: ${data.clouds.all}%</p>
                            <p>Sunrise: ${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</p>
                            <p>Sunset: ${new Date(data.sys.sunset * 1000).toLocaleTimeString()}</p>
                            <p>Weather Icon: <img src="https://openweathermap.org/img/w/${data.weather[0].icon}.png" alt="Weather Icon"></p>
                            <p>Weather Data Last Updated: ${new Date(data.dt * 1000).toLocaleString()}</p>
                        `;
                        $('#weatherInfo').html(weather);
                    } else {
                        $('#weatherInfo').html('<p>City not found. Please try again.</p>');
                    }
                },
                error: function(jqXHR, textStatus, errorThrown) {
                    console.error('Error fetching weather data:', textStatus, errorThrown);
                    $('#weatherInfo').html('<p>Error fetching weather data. Please try again later.</p>');
                }
            });
        } else {
            $('#weatherInfo').html('<p>Please enter a city name.</p>');
        }
    });
});