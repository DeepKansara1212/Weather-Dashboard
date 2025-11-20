import React, { useEffect, useRef, useState } from 'react';
import {
  Autocomplete,
  Box,
  CircularProgress,
  TextField,
  IconButton,
  Tooltip,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { fetchCities } from '../../api/OpenWeatherService';
import { addToFavorites, removeFromFavorites, isFavorite } from '../../utilities/FavoritesUtils';

const Search = ({ onSearchChange }) => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [options, setOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const debounceRef = useRef();

  useEffect(() => {
    if (!inputValue || inputValue.trim().length < 2) {
      setOptions([]);
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      setIsLoading(true);

      try {
        const citiesList = await fetchCities(inputValue.trim());
        const cityOptions =
          citiesList?.data?.map((city) => ({
            value: `${city.latitude} ${city.longitude}`,
            label: `${city.name}, ${city.countryCode}`,
          })) ?? [];
        setOptions(cityOptions);
      } catch (error) {
        console.error(error);
        setOptions([]);
      } finally {
        setIsLoading(false);
      }
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [inputValue]);

  const handleChange = (_event, newValue) => {
    setSelectedCity(newValue);
    if (newValue) {
      onSearchChange(newValue);
    }
  };

  const handleFavoriteClick = (option, event) => {
    event.stopPropagation();
    if (!option || !option.value) return;

    const isFav = isFavorite(option.value);
    if (isFav) {
      removeFromFavorites(option.value);
    } else {
      const result = addToFavorites(option);
      if (!result.success && result.message.includes('Maximum')) {
        alert(result.message);
      }
    }
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  return (
    <Autocomplete
      value={selectedCity}
      onChange={handleChange}
      options={options}
      getOptionLabel={(option) => option?.label ?? ''}
      isOptionEqualToValue={(option, value) => option.value === value.value}
      loading={isLoading}
      inputValue={inputValue}
      onInputChange={(_event, value) => setInputValue(value)}
      renderOption={(props, option) => {
        const isFav = isFavorite(option.value);
        return (
          <Box
            component="li"
            {...props}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 12px !important',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)',
              },
            }}
          >
            <Box sx={{ flex: 1 }}>{option.label}</Box>
            <Tooltip title={isFav ? 'Remove from favorites' : 'Add to favorites'} arrow>
              <IconButton
                size="small"
                onClick={(e) => handleFavoriteClick(option, e)}
                sx={{
                  padding: '4px',
                  color: isFav ? '#ff6b6b' : 'rgba(0, 0, 0, 0.54)',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    color: '#ff6b6b',
                  },
                }}
              >
                {isFav ? (
                  <FavoriteIcon sx={{ fontSize: '18px' }} />
                ) : (
                  <FavoriteBorderIcon sx={{ fontSize: '18px' }} />
                )}
              </IconButton>
            </Tooltip>
          </Box>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search for cities"
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {isLoading ? (
                  <CircularProgress color="inherit" size={18} />
                ) : null}
                {params.InputProps.endAdornment}
              </Box>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
              },
              '&.Mui-focused': {
                backgroundColor: 'rgba(255, 255, 255, 1)',
              },
            },
          }}
        />
      )}
    />
  );
};

export default Search;
