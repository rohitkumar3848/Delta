import React, { useState } from 'react'
import SearchBox from './SearchBox'
import { InfoBox } from './InfoBox'

export default function () {
    const [weatherInfo,setWeatherInfo]=useState(
        {
            city:"Delhi",
            feelsLike: 25.18,
            humidity: 36,
            temp: 25.62,
            tempMax: 26.05,
            tempMin: 25.62,
            weather: "haze"  
        }
    );
    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    }

  return (
    <div style={{textAlign:'center'}}>
        <h2>Weather APP</h2>   
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/> 
    </div>
  )
}
