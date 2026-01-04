
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';


function SearchBox({updateInfo}) {
    let[city, setCity]=useState('');
     let[error, setError]=useState(false);

 
  const API_URL="https://api.openweathermap.org/data/2.5/weather";
  const API_KEY="aa4db709a86b8dee5294d99dd1427b66";

    let getWeatherByCity=async()=>{

        try{

             let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let data=await response.json();
      

        let result={
            city: city,
            temp: data.main.temp,
            humidity: data.main.humidity,
            minTemp: data.main.temp_min,
            maxTemp: data.main.temp_max,
            feelsLike: data.main.feels_like,
            weather: data.weather[0].description
        }
        console.log(result);
        return result;
     }
     catch(err){
        throw err;
     }
};
        

       

    let handleChange=(evt)=>{
        setCity(evt.target.value);
    };

    let handleSubmit=async(evt)=>{
        try{
        evt.preventDefault();
        console.log(city);
        setCity('');
        let newInfo=await getWeatherByCity();
        updateInfo(newInfo);
        }
        catch(err){
            setError(true);
            
        }
       
    };

    return (
        <div>
       
        <form onSubmit={handleSubmit}>
         <TextField id="city"
          label="City name"
         variant="outlined" 
         required 
         value={city}
         onChange={handleChange}
         />
         <br></br>
         <Button variant="contained" type='submit' style={{marginTop:"10px"}}>Search</Button>
         {error && <p style={{color:"red"}}>No such place exist!</p>}
        </form>
       
        </div>
    );
}

export default SearchBox;
    



//   let getWeather=async()=>{
//         let response=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
//         let data=await response.json();
//         console.log(data);
//     }


//   async function getWeatherByCity(city) {
//   // Step 1: Get coordinates
//   const geoURL =` https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
//   let geoRes = await fetch(geoURL);
//   let geoData = await geoRes.json();

//   if (!geoData.results || geoData.results.length === 0) {
//     console.error("City not found!");
//     return;
//   }

//   let lat = geoData.results[0].latitude;
//   let lon = geoData.results[0].longitude;

//   // Step 2: Get weather
//   const weatherURL =`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current-temperature_2m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min& timezone-auto`;
//   let weatherRes = await fetch(weatherURL);
//   let weatherData = await weatherRes.json();
//   console.log(weatherData);

//   // Step 3: Show result
//   console.log(`Temperature in ${city}: ${weatherData.current.temperature_2m} °C`);
//   console.log(`lat: ${lat}, lon: ${lon}`);
// }