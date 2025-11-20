import React from 'react';
import { Grid } from '@mui/material';
import { getWeekDays } from '../../utilities/DatetimeUtils';
import { weatherIcon } from '../../utilities/IconsUtils';
import WeeklyForecastItem from './WeeklyForecastItem';
import ErrorBox from '../Reusable/ErrorBox';
import UnfedForecastItem from './UnfedForecastItem';
import DayWeatherDetails from './DayWeatherDetails';
import Layout from '../Reusable/Layout';
import { formatTemperature } from '../../utilities/TemperatureUtils';

const WeeklyForecast = ({ data, temperatureUnit }) => {
  const forecastDays = getWeekDays();

  const noDataProvided =
    !data ||
    Object.keys(data).length === 0 ||
    !data.list ||
    data.list.length === 0;

  let content = (
    <div className="w-full">
      <ErrorBox type="error" />
    </div>
  );

  if (!noDataProvided)
    content = (
      <Grid
        item
        container
        xs={12}
        className="flex w-full flex-col gap-1"
      >
        {data.list.map((item, idx) => {
          return (
            <Grid
              item
              key={idx}
              xs={12}
              className="flex w-full items-center rounded-lg py-[2px] bg-[linear-gradient(0deg,rgba(255,255,255,.05)_0%,rgba(171,203,222,.05)_100%)] shadow-[rgba(0,0,0,0.05)_0px_10px_15px_-3px,rgba(0,0,0,0.05)_0px_4px_6px_-2px]"
            >
              <DayWeatherDetails
                day={forecastDays[idx]}
                src={weatherIcon(`${item.icon}`)}
                description={item.description}
              />

              <Grid
                container
                className="flex flex-col items-center justify-center"
              >
                <WeeklyForecastItem
                  type="temperature"
                  value={formatTemperature(item.temp, temperatureUnit)}
                  color="black"
                />
                <WeeklyForecastItem
                  type="clouds"
                  value={item.clouds + ' %'}
                  color="black"
                />
              </Grid>

              <Grid
                container
                className="flex flex-col items-center justify-center"
              >
                <WeeklyForecastItem
                  type="wind"
                  value={item.wind + ' m/s'}
                  color="green"
                />
                <WeeklyForecastItem
                  type="humidity"
                  value={item.humidity + ' %'}
                  color="green"
                />
              </Grid>
            </Grid>
          );
        })}
        {data.list.length === 5 && (
          <Grid
            item
            xs={12}
            className="flex w-full items-center rounded-lg py-[2px] bg-[linear-gradient(0deg,rgba(255,255,255,.05)_0%,rgba(171,203,222,.05)_100%)] shadow-[rgba(0,0,0,0.05)_0px_10px_15px_-3px,rgba(0,0,0,0.05)_0px_4px_6px_-2px]"
          >
            <UnfedForecastItem
              day={forecastDays[5]}
              value={formatTemperature(NaN, temperatureUnit)}
              src={weatherIcon('unknown.png')}
            />
          </Grid>
        )}
      </Grid>
    );

  return (
    <Layout
      title="WEEKLY FORECAST"
      content={content}
      mb=".8rem"
      className="flex flex-col items-center justify-center pt-12"
    />
  );
};

export default WeeklyForecast;
