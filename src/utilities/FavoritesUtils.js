const FAVORITES_STORAGE_KEY = 'weather-dashboard-favorites';
const MAX_FAVORITES = 5;

/**
 * Get all favorite cities from localStorage
 * @returns {Array} Array of favorite cities
 */
export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
};

/**
 * Save a city to favorites (max 5 cities)
 * @param {Object} city - City object with { value, label } format
 * @returns {Object} { success: boolean, message: string, favorites: Array }
 */
export const addToFavorites = (city) => {
  try {
    const favorites = getFavorites();
    
    // Check if city already exists
    const exists = favorites.some(fav => fav.value === city.value);
    if (exists) {
      return {
        success: false,
        message: 'City is already in favorites',
        favorites: favorites
      };
    }
    
    // Check if max limit reached
    if (favorites.length >= MAX_FAVORITES) {
      return {
        success: false,
        message: `Maximum ${MAX_FAVORITES} favorite cities allowed`,
        favorites: favorites
      };
    }
    
    // Add city to favorites
    const updatedFavorites = [...favorites, city];
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updatedFavorites));
    
    return {
      success: true,
      message: 'City added to favorites',
      favorites: updatedFavorites
    };
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return {
      success: false,
      message: 'Failed to add city to favorites',
      favorites: getFavorites()
    };
  }
};

/**
 * Remove a city from favorites
 * @param {string} cityValue - The city value (latitude longitude)
 * @returns {Object} { success: boolean, message: string, favorites: Array }
 */
export const removeFromFavorites = (cityValue) => {
  try {
    const favorites = getFavorites();
    const updatedFavorites = favorites.filter(fav => fav.value !== cityValue);
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updatedFavorites));
    
    return {
      success: true,
      message: 'City removed from favorites',
      favorites: updatedFavorites
    };
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return {
      success: false,
      message: 'Failed to remove city from favorites',
      favorites: getFavorites()
    };
  }
};

/**
 * Check if a city is in favorites
 * @param {string} cityValue - The city value (latitude longitude)
 * @returns {boolean}
 */
export const isFavorite = (cityValue) => {
  const favorites = getFavorites();
  return favorites.some(fav => fav.value === cityValue);
};

