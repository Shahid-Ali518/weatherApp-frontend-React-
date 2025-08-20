import { useEffect, useState } from 'react'
import ApiService from '../service/ApiService';
import './WeatherResponse.css';

const WeatherResponse = ({ query }) => {

    const [weatherLocation, setWeatherLocation] = useState(null);
    const [weatherCurrent, setWeatherCurrent] = useState(null);
    const [weatherAstro, setWeatherAstro] = useState(null);
    const [weatherAirQuality, setWeatherAirQuality] = useState(null);
    const [weatherResponse, setWeatherResponse] = useState(null);
    const [defaultLocation, setDefaultLocation] = useState(null);
    // const [query, setQuery] = useState(query);
    const [error, setError] = useState('');


    // use-effect to fetch weather response from api
    useEffect(() => {

        const fetchWeatherResponse = async () => {

            if (query === null) {
                setError("Set Some Location to see Weather Details.");
                setTimeout(() => {
                    setError('');
                }, 5000);

                return;
            }

            else {
                try {

                    const response = await ApiService.getWeatherInfo(query);

                    console.log(response)

                    if (response.statusCode === 200) {

                        setWeatherResponse(response.weatherResponseDTO);
                        setWeatherLocation(response.weatherResponseDTO.locationDTO);
                        setWeatherCurrent(response.weatherResponseDTO.currentDTO);
                        setWeatherAstro(response.weatherResponseDTO.currentDTO.astroDTO);
                        setWeatherAirQuality(response.weatherResponseDTO.currentDTO.airQualityDTO);

                    }
                    else {
                        setError("No Service available right now. Please try again later!");
                        setTimeout(() => {
                            setError("");
                        }, 5000);
                    }


                }
                catch (error) {
                    setError(error?.message?.data?.message || error.message);
                    setTimeout(() => {
                        setError('');
                    }, 5000); // set timeout 5 seconds
                }
            }
        }

        fetchWeatherResponse();

    }, [query])


    return (

        <>
            {query ?

                (

                    <div className="container" >
                        <div className="error-message">
                            {error && <p>{error}</p>}
                        </div>

                        <div className="weather-container">

                            {/* Left column - Astro Info */}
                            <div className="weather-card">
                                <h3>🌅 Astro Information</h3>
                                <div className="weather-astro">
                                    {weatherAstro && (
                                        <div className="astro-items">
                                            <p><span className="property">🌄 Sunrise:</span> {weatherAstro.sunrise}</p>
                                            <p><span className="property">🌆 Sunset:</span> {weatherAstro.sunset}</p>
                                            <p><span className="property">🌙 Moonrise:</span> {weatherAstro.moonrise}</p>
                                            <p><span className="property">🌌 Moonset:</span> {weatherAstro.moonset}</p>
                                            <p><span className="property">Moon Illumination:</span> {weatherAstro.moonIllumination}%</p>
                                            <p><span className="property">🌗 Moon Phase:</span> {weatherAstro.moonPhase}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Center column - Current + Location */}
                            <div className="weather-card">
                                <h3>🌤 Current Weather</h3>
                                <div className="weather-current" id='current'>
                                    {weatherCurrent && (
                                        <div className="current-items">

                                            <div className="temp-box">

                                                <p className='temperature'>🌡{weatherCurrent.temperature}°C</p>
                                                <p className='location'>📍{weatherLocation.name}, {weatherLocation.region}, {weatherLocation.country}</p>

                                            </div>

                                            <div className="current-item-box">
                                                <div className="current-left-items">
                                                    <p><span className="property">💧 Humidity:</span> {weatherCurrent.humidity}%</p>
                                                    <p><span className="property">☁ Cloud Cover:</span> {weatherCurrent.cloudCover}%</p>
                                                    <p><span className="property">🔆 UV Index:</span> {weatherCurrent.uvIndex}</p>
                                                    <p><span className="property">👁 Visibility: </span>{weatherCurrent.visibility} km</p>
                                                    <p><span className="property">📅 Daytime:</span> {weatherCurrent.isDay ? "Yes" : "No"}</p>
                                                </div>

                                                <div className="current-right-items">
                                                    <p><span className="property">💨 Wind Speed:</span> {weatherCurrent.windSpeed} km/h</p>
                                                    <p><span className="property">🧭 Wind-Direction:</span> {weatherCurrent.windDir} ({weatherCurrent.windDegree}°)</p>
                                                    <p><span className="property">🌬 Pressure: </span>{weatherCurrent.pressure} mb</p>
                                                    <p><span className="property">🌧 Precipitation:</span> {weatherCurrent.preCip} mm</p>
                                                    <p><span className="property">🌐 Lat/Lon: </span>{weatherLocation.lat}, {weatherLocation.lon}</p>
                                                </div>
                                            </div>

                                            <p><span className="property">🕒 Local Time: </span>{weatherLocation.localtime} (UTC {weatherLocation.utcOffset})</p>

                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right column - Air Quality */}
                            <div className="weather-card">
                                <h3>🌫 Air Quality</h3>
                                <div className="weather-air">
                                    {weatherAirQuality && (
                                        <div className="air-items">
                                            <p><span className="property">🟤 CO:</span> {weatherAirQuality.co} μg/m³</p>
                                            <p><span className="property">🟡 NO₂:</span> {weatherAirQuality.no2} μg/m³</p>
                                            <p><span className="property">🟢 O₃:</span> {weatherAirQuality.o3} μg/m³</p>
                                            <p><span className="property">🟠 SO₂:</span> {weatherAirQuality.so2} μg/m³</p>
                                            <p><span className="property">⚪ PM25:</span> {weatherAirQuality.pm25} μg/m³</p>
                                            <p><span className="property">⚫ PM10:</span> {weatherAirQuality.pm10} μg/m³</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div >
                )
                :

                (
                    <p className="enter-city-message">🔍 Enter city to check weather</p>
                )
            }

        </>
    );





}

    export default WeatherResponse;
