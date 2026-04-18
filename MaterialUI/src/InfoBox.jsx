import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

export const InfoBox = ({info}) => {
    const INIT_URL="https://images.firstpost.com/uploads/2022/09/Weather-Update-Delhi-NCR-Weather-Forecast-Weather-IMD-India-Monsoon-Monsoon-2022-1.png?im=FitAndFill=(596,314)";
    const COLD_URL="https://cdn.sanity.io/images/eztzxh9q/production/1ef0437c50e71acef0832204afa7d12612b718f5-2120x1414.jpg?w=1080&q=75&fit=clip&auto=format";
    const RAIN_URL="https://offloadmedia.feverup.com/secretsandiego.com/wp-content/uploads/2022/03/13025520/shutterstock_1195674502-1024x683.jpg";
    const HOT_URL="https://live-production.wcms.abc-cdn.net.au/75aeb3fbe1449a755b02a8e5b7fe3cbb?impolicy=wcms_crop_resize&cropH=1688&cropW=3000&xPos=0&yPos=0&width=862&height=485";
    return (
    <div className='InfoBox'>
        <Card sx={{ maxWidth: 345 }}>
        <CardActionArea>
        <CardMedia
          component="img"
          height="200"
          image={info.humidity>80?RAIN_URL:info.temp>25?HOT_URL:COLD_URL}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="span">
            <p>{info.city}&nbsp;{info.humidity>80?<ThunderstormIcon/>:info.temp>25?<WbSunnyIcon/>:<AcUnitIcon/>}</p>
          </Typography>
          <Typography variant="body2" color="text.secondary"  component="span">
          <p>Temprature - {info.temp}&deg;C</p>
          <p>Humidity - {info.humidity}</p>
          <p>Min Temo - {info.tempMin}&deg;C</p>
          <p>Max Temp - {info.tempMax}&deg;C</p>
          <p>The weather can be described as ${info.weather} and feels like ${info.feelsLike}&deg;C</p>
          </Typography>
        </CardContent>
        </CardActionArea>
        </Card>
    </div>
  )
}
