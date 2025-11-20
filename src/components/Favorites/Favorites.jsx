import React, { useEffect, useState } from 'react';
import { Box, IconButton, Grid, Typography, Paper, Tooltip } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DeleteIcon from '@mui/icons-material/Delete';
import Layout from '../Reusable/Layout';
import { getFavorites, removeFromFavorites } from '../../utilities/FavoritesUtils';

const Favorites = ({ onFavoriteClick }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = () => {
      const favs = getFavorites();
      setFavorites(favs);
    };

    loadFavorites();
    // Listen for storage changes to update when favorites change
    window.addEventListener('storage', loadFavorites);
    // Also listen for custom event for same-tab updates
    window.addEventListener('favoritesUpdated', loadFavorites);

    return () => {
      window.removeEventListener('storage', loadFavorites);
      window.removeEventListener('favoritesUpdated', loadFavorites);
    };
  }, []);

  const handleRemove = (cityValue, event) => {
    event.stopPropagation();
    const result = removeFromFavorites(cityValue);
    if (result.success) {
      setFavorites(result.favorites);
      // Dispatch custom event to notify other components
      window.dispatchEvent(new Event('favoritesUpdated'));
    }
  };

  const handleCityClick = (city) => {
    if (onFavoriteClick) {
      onFavoriteClick(city);
    }
  };

  if (favorites.length === 0) {
    return (
      <Layout
        title="FAVORITE CITIES"
        sx={{ marginTop: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }}
        content={
          <Grid item xs={12}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem 1rem',
                minHeight: '150px',
              }}
            >
              <FavoriteIcon
                sx={{
                  fontSize: { xs: '40px', sm: '50px' },
                  color: 'rgba(255,255,255, .3)',
                  marginBottom: '1rem',
                }}
              />
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '11px', sm: '13px' },
                  color: 'rgba(255,255,255, .6)',
                  fontFamily: 'Poppins',
                  textAlign: 'center',
                }}
              >
                No favorite cities yet. Add cities to favorites to access them quickly!
              </Typography>
            </Box>
          </Grid>
        }
      />
    );
  }

  const content = (
    <Grid container spacing={1.5} sx={{ paddingTop: '0.5rem' }}>
      {favorites.map((city, index) => (
        <Grid item xs={12} key={city.value || index}>
          <Paper
            onClick={() => handleCityClick(city)}
            elevation={0}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: { xs: '0.875rem', sm: '1rem', md: '1.125rem' },
              backgroundColor: 'rgba(255,255,255, .12)',
              backdropFilter: 'blur(10px)',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              border: '1px solid rgba(255,255,255, .1)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255, .18)',
                transform: 'translateY(-3px)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                borderColor: 'rgba(255,255,255, .2)',
              },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                flex: 1,
                minWidth: 0,
                gap: { xs: '0.75rem', sm: '1rem' },
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: { xs: '32px', sm: '36px' },
                  height: { xs: '32px', sm: '36px' },
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 107, 107, 0.2)',
                  flexShrink: 0,
                }}
              >
                <FavoriteIcon
                  sx={{
                    fontSize: { xs: '18px', sm: '20px' },
                    color: '#ff6b6b',
                  }}
                />
              </Box>
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '13px', sm: '14px', md: '15px' },
                  color: 'white',
                  fontFamily: 'Poppins',
                  fontWeight: '500',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  flex: 1,
                }}
              > 
                {city.label}
              </Typography>
            </Box>
            <Tooltip title="Remove from favorites" arrow>
              <IconButton
                onClick={(e) => handleRemove(city.value, e)}
                size="small"
                sx={{
                  color: 'rgba(255,255,255, .7)',
                  padding: { xs: '6px', sm: '8px' },
                  marginLeft: '0.5rem',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 107, 107, 0.2)',
                    color: '#ff6b6b',
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <DeleteIcon sx={{ fontSize: { xs: '18px', sm: '20px' } }} />
              </IconButton>
            </Tooltip>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Layout
      title="FAVORITE CITIES"
      sx={{ marginTop: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }}
      content={content}
    />
  );
};

export default Favorites;

