
import SearchBox from "./searchBox";
import Info from './InfoBox';
import { useState } from "react";

function weatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
           city: "Delhi",
            temp: 25.5,
            humidity: 47,
        
            minTemp: 25.5,
            maxTemp: 26.6,
            feelsLike: 24.8,
            weather: "haze",
    });

    let updateInfo=(newInfo)=>{
      setWeatherInfo(newInfo);
    }

  return (
    <div className="weathApp">
      <h2>Weather App</h2>
      <SearchBox updateInfo={updateInfo}/>
        <Info info={weatherInfo}/>
    </div>
  );
}
export default weatherApp;