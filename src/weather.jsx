// import { useState } from "react"
// import axios from "axios"
// function Weather() {

//     const [city, setcity] = useState("")

//     const [weather,setweather] = useState("")
//     const [temp,settemp] = useState("")
//     const [desc,setdesc] = useState("")

//     function handlecity(evt) {
//         setcity(evt.target.value)
//     }
//     function getWeather() {

//         var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city},&appid=da9c99512527cd90cf509cf8046ac2b5`);


//         weatherData.then(function (success) {
//             console.log(success.data);
//             setweather(success.data.weather[0].main)
//             setdesc(success.data.weather[0].description)
//             settemp(success.data.main.temp)
//         });

//     }
//     return (
//         <div className="min-h-screen flex items-center justify-center bg-black p-4">
//             <div className="bg-green-300 p-6 rounded w-full max-w-screen-md">
//                 <h1 className="text-2xl sm:text-3xl font-medium text-red-600 mb-2">
//                     Weather Report
//                 </h1>
//                 <p className="text-black mb-4">
//                     I can give you a weather report about your city!
//                 </p>

//                 {/* Flex container for input + button */}
//                 <div className="flex flex-col sm:flex-row gap-2">
//                     <input
//                         type="text"
//                         placeholder="Enter the city..."
//                         onChange={handlecity}
//                         className="border p-2 border-black bg-slate-100 flex-1 rounded"
//                     />
//                     <button
//                         className="bg-black p-2 border border-black text-white rounded hover:bg-gray-800 transition"
//                         onClick={getWeather}>

//                         Get Report
//                     </button>
//                 </div>
//                 <div className="flex flex-col mt-4 space-y-1">
//                     <h1><b>Weather:</b>{weather}</h1>
//                     <p><b>Temperature:</b>{temp}</p>
//                     <p><b>Description:</b>{desc}</p>
//                 </div>

//             </div>
//         </div>

//     );
// }

// export default Weather;



import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temp, setTemp] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCity = (evt) => setCity(evt.target.value);

  const getWeather = () => {
    if (!city) return alert("Please enter a city!");
    setLoading(true);

    axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},&appid=da9c99512527cd90cf509cf8046ac2b5&units=metric`
    )
      .then((res) => {
        setWeather(res.data.weather[0].main);
        setDesc(res.data.weather[0].description);
        setTemp(res.data.main.temp);
      })
      .catch(() => {
        alert("City not found!");
        setWeather("");
        setDesc("");
        setTemp("");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-400 to-blue-200 p-4 overflow-hidden">

    
      <span className="absolute top-10 left-5 text-3xl animate-bounce-slow">☀️</span>
      <span className="absolute top-1/4 right-10 text-4xl animate-spin-slow">🌧️</span>
      <span className="absolute bottom-20 left-20 text-3xl animate-bounce-slow">⛅</span>
      <span className="absolute bottom-10 right-5 text-2xl animate-pulse">🌈</span>

      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 w-full max-w-md shadow-2xl transform hover:scale-105 transition-transform duration-300 relative z-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center animate-bounce">
          Weather Now 🌤️
        </h1>
        <p className="text-center text-lg my-4">
          Type the city name to get the weather report 🌤️
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={handleCity}
            className="border p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
          <button
            onClick={getWeather}
            className="bg-indigo-500 text-white p-2 rounded-lg hover:bg-indigo-600 active:scale-95 transition-transform"
          >
            {loading ? "Loading..." : "Check"}
          </button>
        </div>

        {weather && (
          <div className="flex flex-col space-y-2 text-center text-gray-800">
            <h2 className="text-2xl font-semibold">{weather}</h2>
            <p className="text-lg">{temp}°C</p>
            <p className="capitalize">{desc}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
