import React, { useEffect,useRef } from 'react';
import { Search, Sun,Droplets,
  Wind, } from 'lucide-react'; 
  import weatherImg from "../assets/flood.png";
  import speed from "../assets/windy.png";
  import { useState } from 'react';
  import rain_icon from '../assets/rain.png'
  import drizzle_icon from '../assets/drizzle.png'
  import humidity_icon from '../assets/humidity.png'
  import wind_icons from '../assets/wind.png'
  import clear_icon from '../assets/clear.png'
  import cloud_icon from '../assets/cloud.png'
  import snow_icon from '../assets/snow.png'

  

const Home = () => {
  const inputRef=useRef()
  const[weatherData,setWeatherData]=useState(false);
  
  const allIcons={
    "01d":clear_icon,
    "01n":clear_icon,
    "02d":cloud_icon,
    "02n":cloud_icon,
    "03d":cloud_icon,
    "03n":cloud_icon,
    "04d":drizzle_icon,
    "04n":drizzle_icon,
    "09d":rain_icon,
    "09n":rain_icon,
    "10d":rain_icon,
    "10n":rain_icon,
    "13d":snow_icon,
    "13n":snow_icon,


  }

  const search= async(city)=>{
    if(city===""){
      alert("Enter city name");
      return;
    }
    try{
      const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response =await fetch(url);
      const data =await response.json();

      if (!response.ok){
        alert(data.message);
        return;
      }
      
      const icon=allIcons[data.weather[0].icon] || clear_icon;

      setWeatherData({
        humidity:data.main.humidity,
        windSpeed:data.wind.speed,
        temperature:Math.floor(data.main.temp),
        location:data.name,
        icon:icon
      })
    }
    catch(error){
      setWeatherData(false);
      console.error("error in fetching UI");

    }

  }
  useEffect(()=>{
    search("damak")
  },[])
  return (
    <div className='w-full min-h-screen bg-pink-400 flex flex-col items-center justify-start pt-10 sm:pt-16 md:pt-20 lg:pt-24 p-4 sm:p-8'>
      <h1 className='text-center  font-bold p-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white'>
        Weather App
      </h1>

      <div className='w-full max-w-md min-h-[420px] bg-blue-400 rounded-2xl px-3 py-5 flex flex-col mt-2'>
        <div className='flex items-center gap-2'>
          <input ref={inputRef}
            type='text'
            className='flex-1 text-center text-lg sm:text-xl py-2 rounded-xl bg-white'
            placeholder='search....'
          />

          <button onClick={()=>search(inputRef.current.value)} className='bg-white px-4 sm:px-6 py-2 rounded-xl shrink-0'>
            <Search />
          </button>
        </div>
        {weatherData?<><div className='flex items-center justify-center my-4'>
         <img
              src={weatherData.icon}
                  alt="Weather"
                       className="w-20 h-20 "
                                      />
        </div>

        <div className='flex justify-center p-10 gap-2 flex-col'>
          <h3 className='text-5xl  font-bold text-white text-center'>{weatherData.temperature}°C</h3>
          <h3 className='text-2xl  font-bold text-white text-center'>{weatherData.location}</h3>
          
        </div>
        <div className='items-center flex gap-2 justify-start  '>
           <img
              src={weatherImg}
                  alt="Weather"
                       className="w-10 h-10 "
                                      />
                                      <div className='flex flex-col'>
                                      <h2 className='text-center justify-between text-3xl font-bold '>{weatherData.humidity}%</h2>
                                      <h2 className='text-center justify-between  font-bold text-sm'>Humidity</h2>
                                     </div>
                                     
                                     <div className='flex justify-center items-center w-full h-full f '>
                                      <img
              src={speed}
                  alt="Weather"
                       className="w-10 h-10  "
                                      />
                                      <div className='flex flex-col'>
                                      <h1 className='text-center justify-between text-3xl font-bold '>{weatherData.windSpeed}km/h</h1>
                                      <h1 className='text-center justify-between text-sm font-bold '>Wind Speed</h1>
                                      </div>

                                     </div>

        </div></>:<></>}

       




      </div>
    </div>
  );
};

export default Home;