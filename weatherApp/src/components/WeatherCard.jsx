import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import "../App.css";

const WeatherApp = () => {

    const [city, setCity] = useState("")
    const [weather, setWeather] = useState("")
    const navigate = useNavigate();

    // Function to set the value of the entered city or country to city state
    function handleInput(event) {
        setCity(event.target.value)
    }

    // function to fetch data from api and then setting the response from the api to the weather state
    function handleSearch() {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${"a4a71466fb8638cb93edd1907591ffb1"}`).then((result) => {
            if (!result.ok) {
                navigate('/PageNotFound')
            }
            result.json().then((resp) => {
                setWeather(resp)
                setCity("")
            })
        })
    }

    // Function to convert the UNIX timestamp into local time
    const convertToLocalTime = (timestamp) => {
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString();
    };

    const getBackgroundImage = () => {
        if (weather && weather.weather[0].description) {
            const description = weather.weather[0].description;

            switch (description) {
                case "clear sky":
                    return "images/cs.jpg";
                case "few clouds":
                    return "images/fc.jpg";
                case "scattered clouds":
                    return "images/sc.jpg";
                case "broken clouds":
                    return "images/bc.jpg";
                case "shower rain":
                    return "images/sr.jpg";
                case "rain":
                    return "images/r.jpg";
                case "thunderstorm":
                    return "images/ts.jpg";
                case "snow":
                    return "images/s.jpg";
                case "mist":
                    return "images/m.jpg";
                default:
                    return "images/cs.jpg";
            }
        }
        return "images/cs.jpg";
    };

    return (
        <>
            <div
                className="font-serif h-screen"
                style={{ backgroundImage: `url(${getBackgroundImage()})`, backgroundSize: "cover" }}
            >
                <div className="flex justify-center">

                    <div className="border-solid border-4 border-blue-300 rounded-lg sm:w-[650px] md:w-[800px] lg:w-[1000px] xl:w-[1200px] bg-gradient-to-b from-slate-300 via-blue-100 to-blue-400 mt-20  ">

                        {/* Main Heading */}
                        <h1 className="text-5xl font-bold underline text-blue-900 text-center my-10">Weather App</h1>

                        <div className="flex justify-center my-14 text-3xl ">

                            {/* Input box to input city or country */}
                            <input type="text" onChange={handleInput} placeholder="Enter the city" className=" text-center rounded-lg ring-4 focus:ring-4 focus:ring-blue-500 focus:outline-none placeholder-purple-300 text-purple-600" value={city} />

                            {/* Button to search the city or country by calling the handleSearch function on click */}
                            <button onClick={handleSearch} className="text-slate-600 border-4 ml-4 border-blue-500 rounded-lg bg-blue-200 hover:border-blue-500 hover:bg-slate-100">Search</button>

                        </div>
                        {weather ? (
                            <div className="flex items-center flex-col">
                                <h2 className="text-3xl font-extrabold mt-6 ">{weather.name}'s Weather</h2>

                                <img src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}.png`} alt="Weather icon" className="size-28 mt-6" />

                                <h3 className="text-3xl text-orange-500 font-extrabold mb-6">{weather.weather[0].description}</h3>
                                <div className="grid grid-flow-col grid-rows-2 gap-16 my-10 sm: text-2xl md:text-3xl">

                                    <h3><span className="text-blue-900 font-extrabold">Temperature :</span> <span className="text-pink-700 font-bold">{Math.floor(weather.main.temp - 273.15)}&deg;C</span></h3>

                                    <h3><span className="text-blue-900 font-extrabold">Sunrise:</span> <span className="text-pink-700 font-bold">{convertToLocalTime(weather.sys.sunrise)}</span></h3>

                                    <h3><span className="text-blue-900 font-extrabold">Humidity :</span> <span className="text-pink-700 font-bold">{weather.main.humidity}%</span></h3>

                                    <h3><span className="text-blue-900 font-extrabold">Sunset:</span> <span className="text-pink-700 font-bold">{convertToLocalTime(weather.sys.sunset)}</span></h3>
                                </div>
                            </div>
                        ) : (
                            <h1 className="text-center my-10 text-2xl font-bold">Please enter a city to get data.....</h1>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

export default WeatherApp;
