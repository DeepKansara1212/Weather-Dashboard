export const TemperatureUnit = {
  CELSIUS: 'celsius',
  FAHRENHEIT: 'fahrenheit',
};

const toFahrenheit = (value) => (value * 9) / 5 + 32;

export const formatTemperature = (value, unit = TemperatureUnit.CELSIUS) => {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'N/A';
  }

  const roundedValue =
    unit === TemperatureUnit.FAHRENHEIT
      ? Math.round(toFahrenheit(value))
      : Math.round(value);

  const suffix = unit === TemperatureUnit.FAHRENHEIT ? '°F' : '°C';
  return `${roundedValue} ${suffix}`;
};

