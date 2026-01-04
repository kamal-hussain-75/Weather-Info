
import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
import './infoBox.css';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import ThermostatIcon from '@mui/icons-material/Thermostat';


let link_url="https://plus.unsplash.com/premium_photo-1675715923850-b5be1d5d71a7?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const Hot_URL="https://images.unsplash.com/photo-1561473880-3b8b12de0a71?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const Cold_URL="https://plus.unsplash.com/premium_photo-1663051379019-fbc8825e5b29?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const Rainy_URL="https://plus.unsplash.com/premium_photo-1670002344425-f274ee445f76?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

function infoBox({info}) {

    return (
        <div>
            
     <div className='card-container'>
     <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 200 }}
        image={
          (info.temp>=20 && info.humidity<=80)? Hot_URL :   (info.temp<20 && info.humidity<80)? Cold_URL : (info.humidity>=80 && info.temp<20)?Rainy_URL:link_url
        }
        title="green iguana"
      />
      <CardContent className='card-bottom'>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}&nbsp;&nbsp;{
          (info.temp>=20 && info.humidity<=80)? <SunnyIcon/> :   (info.temp<20 && info.humidity<80)? <AcUnitIcon/>: (info.humidity>=80 && info.temp<20)?<ThunderstormIcon/>:<ThermostatIcon/>
        }
          
        </Typography>
        <Typography variant="body2"  color='text.secondary'  component={"span"} >
          <p>Temperature = {info.temp}&deg;C</p>
          <p>Humadity = {info.humidity}</p>
           <p>Min Temp= {info.minTemp}&deg;C</p>
          <p>Max Temp = {info.maxTemp}&deg;C</p>
          
          <p>The weather can be described as {info.weather} and feels like {info.feelsLike}&deg;C`</p>
    
        </Typography>
      </CardContent>
      
    </Card>
    </div>
        </div>
    );
    
}

export default infoBox;