import { TMDB_CONFIG, YOUTUBE_CONFIG } from './config.js';

const API_BASE_URL = TMDB_CONFIG.BASE_URL;
const API_KEY = TMDB_CONFIG.API_KEY;

export const getPopularMovies = async (page = 1) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}&language=en-US`
    );
    if (!response.ok) throw new Error('Error fetching movies');
    return await response.json();
  } catch (error) {
    return { results: [] };
  }
};

export const searchMovies = async (query, page = 1) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/search/multi?api_key=${API_KEY}&query=${query}&page=${page}&language=en-US`
    );
    if (!response.ok) throw new Error('Error searching movies');
    return await response.json();
  } catch (error) {
    return { results: [] };
  }
};

export const getPopularTVShows = async (page = 1) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/tv/popular?api_key=${API_KEY}&page=${page}&language=en-US`
    );
    if (!response.ok) throw new Error('Error fetching TV shows');
    return await response.json();
  } catch (error) {
    return { results: [] };
  }
};

export const getMovieDetails = async (movieId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US&append_to_response=videos`
    );
    if (!response.ok) throw new Error('Error fetching movie details');
    return await response.json();
  } catch (error) {
    return null;
  }
};

export const getMovieTrailers = async (movieId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`
    );
    if (!response.ok) throw new Error('Error fetching trailers');
    const data = await response.json();
    return data.results.filter(
      (video) =>
        (video.type === 'Trailer' || video.type === 'Teaser') &&
        video.site === 'YouTube'
    );
  } catch (error) {
    return [];
  }
};

export const getTVTrailers = async (tvId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/tv/${tvId}/videos?api_key=${API_KEY}&language=en-US`
    );
    if (!response.ok) throw new Error('Error fetching TV trailers');
    const data = await response.json();
    return data.results.filter(
      (video) =>
        (video.type === 'Trailer' || video.type === 'Teaser') &&
        video.site === 'YouTube'
    );
  } catch (error) {
    return [];
  }
};

export const searchYouTubeTrailer = async (query) => {
  try {
    const YOUTUBE_API_KEY = YOUTUBE_CONFIG.API_KEY;
    const searchQuery = `${query} official trailer`;
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
        searchQuery
      )}&type=video&maxResults=1&key=${YOUTUBE_API_KEY}`
    );
    if (!response.ok) throw new Error('Error searching YouTube');
    const data = await response.json();
    if (data.items && data.items.length > 0) {
      return {
        videoId: data.items[0].id.videoId,
        title: data.items[0].snippet.title,
        channelName: data.items[0].snippet.channelTitle,
      };
    }
    return null;
  } catch (error) {
    return null;
  }
};
