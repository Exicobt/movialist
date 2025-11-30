import { API_KEY, BASE_URL } from '../constants/Config';

export const fetchMovies = async (searchTerm, page = 1) => {
  try {
    const url = `${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}&page=${page}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.Response === 'True') {
      return data.Search;
    } else {
      throw new Error(data.Error);
    }
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
};

export const fetchMovieDetails = async (id) => {
  try {
    const url = `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.Response === 'True') {
      return data;
    } else {
      throw new Error(data.Error);
    }
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};