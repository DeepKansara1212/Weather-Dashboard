import { Box, Typography, IconButton, Tooltip } from '@mui/material';
import React, { useState, useEffect } from 'react';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { addToFavorites, removeFromFavorites, isFavorite } from '../../../utilities/FavoritesUtils';

const CityDateDetail = (props) => {
  const { city, date, cityValue } = props;
  const [isFav, setIsFav] = useState(false);
  const [showMessage, setShowMessage] = useState('');

  useEffect(() => {
    if (cityValue) {
      setIsFav(isFavorite(cityValue));
    }
    // Listen for storage changes
    const handleFavoritesUpdate = () => {
      if (cityValue) {
        setIsFav(isFavorite(cityValue));
      }
    };
    window.addEventListener('favoritesUpdated', handleFavoritesUpdate);
    window.addEventListener('storage', handleFavoritesUpdate);

    return () => {
      window.removeEventListener('favoritesUpdated', handleFavoritesUpdate);
      window.removeEventListener('storage', handleFavoritesUpdate);
    };
  }, [cityValue]);

  const handleFavoriteClick = (event) => {
    event.stopPropagation();
    
    if (!cityValue || !city) return;

    const cityData = {
      value: cityValue,
      label: city,
    };

    if (isFav) {
      // Remove from favorites
      const result = removeFromFavorites(cityValue);
      if (result.success) {
        setIsFav(false);
        setShowMessage('Removed from favorites');
        window.dispatchEvent(new Event('favoritesUpdated'));
      } else {
        setShowMessage(result.message);
      }
    } else {
      // Add to favorites
      const result = addToFavorites(cityData);
      if (result.success) {
        setIsFav(true);
        setShowMessage('Added to favorites');
        window.dispatchEvent(new Event('favoritesUpdated'));
      } else {
        setShowMessage(result.message);
      }
    }

    // Clear message after 2 seconds
    setTimeout(() => setShowMessage(''), 2000);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        height: '100%',
        position: 'relative',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          marginBottom: '8px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: '0.5rem', sm: '0.75rem' },
            marginBottom: cityValue ? '6px' : '0',
            flexWrap: 'wrap',
          }}
        >
          <Typography
            variant="h3"
            component="h3"
            sx={{
              fontFamily: 'Poppins',
              fontWeight: '600',
              fontSize: { xs: '12px', sm: '14px', md: '16px' },
              color: 'white',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            {city}
          </Typography>
          {cityValue && (
            <Tooltip 
              title={isFav ? 'Remove from favorites' : 'Click to add to favorites'} 
              arrow
              placement="top"
            >
              <IconButton
                onClick={handleFavoriteClick}
                size="medium"
                sx={{
                  padding: { xs: '6px', sm: '8px' },
                  backgroundColor: isFav ? 'rgba(255, 107, 107, 0.2)' : 'rgba(255,255,255, .1)',
                  color: isFav ? '#ff6b6b' : 'rgba(255,255,255, .8)',
                  border: isFav ? '1px solid rgba(255, 107, 107, 0.5)' : '1px solid rgba(255,255,255, .2)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: isFav ? 'rgba(255, 107, 107, 0.3)' : 'rgba(255,255,255, .15)',
                    color: '#ff6b6b',
                    borderColor: '#ff6b6b',
                    transform: 'scale(1.1)',
                  },
                }}
              >
                {isFav ? (
                  <FavoriteIcon sx={{ fontSize: { xs: '20px', sm: '22px', md: '24px' } }} />
                ) : (
                  <FavoriteBorderIcon sx={{ fontSize: { xs: '20px', sm: '22px', md: '24px' } }} />
                )}
              </IconButton>
            </Tooltip>
          )}
        </Box>
        {showMessage && (
          <Typography
            sx={{
              fontSize: { xs: '9px', sm: '10px' },
              color: '#ff6b6b',
              fontFamily: 'Poppins',
              whiteSpace: 'nowrap',
              marginTop: '4px',
              animation: 'fadeIn 0.3s ease',
              '@keyframes fadeIn': {
                from: { opacity: 0 },
                to: { opacity: 1 },
              },
            }}
          >
            {showMessage}
          </Typography>
        )}
      </Box>
      <Typography
        variant="h4"
        component="h4"
        sx={{
          fontSize: { xs: '10px', sm: '12px', md: '14px' },
          color: 'rgba(255,255,255, .7)',
          lineHeight: 1,
          letterSpacing: { xs: '1px', sm: '0' },
          fontFamily: 'Roboto Condensed',
        }}
      >
        Today {date}
      </Typography>
    </Box>
  );
};

export default CityDateDetail;
