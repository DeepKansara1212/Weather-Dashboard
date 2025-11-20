import { Grid } from '@mui/material';
import React from 'react';
import AirConditions from './AirConditions/AirConditions';
import DailyForecast from './Forecast/DailyForecast';
import Details from './Details/Details';

const TodayWeather = ({ data, forecastList, temperatureUnit }) => {
  return (
    <Grid container sx={{ padding: '3rem 0rem 0rem' }}>
      <Details data={data} temperatureUnit={temperatureUnit} />
      <AirConditions data={data} temperatureUnit={temperatureUnit} />
      <DailyForecast
        data={data}
        forecastList={forecastList}
        temperatureUnit={temperatureUnit}
      />
    </Grid>
  );
};

export default TodayWeather;
