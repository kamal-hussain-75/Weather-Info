


import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

function testBox() {
    let[city, setCity]=useState('');

//   second API method
async function getWeatherByCity(city) {      
  // Step 1: City से latitude / longitude लो
  const geoURL =`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
  let geoRes = await fetch(geoURL);
  let geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    console.error("City not found!");
    return;
  }

  let lat = geoData.results[0].latitude;
  let lon = geoData.results[0].longitude;

  // Step 2: Weather API call करो
  const weatherURL =`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

  let weatherRes = await fetch(weatherURL);
  let weatherData = await weatherRes.json();

//   self
    console.log(weatherData);


  // Step 3: Console में data दिखाओ
  console.log(`City: ${city}`);
  console.log(`Current Temp: ${weatherData.current.temperature_2m} °C`);
  console.log(`Humidity: ${weatherData.current.relative_humidity_2m} %`);
  console.log(`Max Temp: ${weatherData.daily.temperature_2m_max[0]} °C`);
  console.log(`Min Temp: ${weatherData.daily.temperature_2m_min[0]} °C`);
}
  

    let handleChange=(evt)=>{
        setCity(evt.target.value);
    };

    let handleSubmit=(evt)=>{
        evt.preventDefault();
        console.log(city);
        setCity('');
        getWeatherByCity(city);
    };

    return (
        <>
        <h3>Weather 2 search box</h3>
        <form onSubmit={handleSubmit}>
         <TextField id="city"
          label="City name"
         variant="outlined" 
         required 
         value={city}
         onChange={handleChange}
         />
         <br></br>
         <Button variant="contained" type='submit' className="btnn">Search</Button>
        </form>
        </>
    );
}

export default testBox;


