import { checkResponse } from '../utils/Utils.tsx';
const token = import.meta.env.VITE_TMDB_TOKEN;

export interface data {
  page: number
  results: Result[]
  total_pages: number
  total_results: number
}

export interface Result {
  adult: boolean
  backdrop_path: string
  genre_ids: number[]
  id: number
  title: string
  original_language: string
  original_title: string
  overview: string
  popularity: number
  poster_path: string
  release_date: string
  softcore: boolean
  video: boolean
  vote_average: number
  vote_count: number
  media_type?: string
}

export interface genreList {
  genres: Genre[]
}

export interface Genre {
  id: number
  name: string
}

// Promise return generic type
async function getMoviesByGenre(genreId: number):Promise<data> {
  const response = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=${genreId}&page=1`, {         //เปลี่ยนรับค่า page = ${number}
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      accept: 'application/json',
    },
  });

  checkResponse(response);

  const data = await response.json();
  return data;
}

async function getGenreList():Promise<genreList> {
  const response = await fetch(`https://api.themoviedb.org/3/genre/movie/list`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      accept: 'application/json',
    },
  });

  checkResponse(response);

  const data = await response.json();
  console.log(data)
  return data;
}

async function getTrending():Promise<data>  {
  const response = await fetch(`https://api.themoviedb.org/3/trending/movie/week`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      accept: 'application/json',
    },
  });

  checkResponse(response);

  const data = await response.json();
  return data;
}

async function getPopular():Promise<data>  {
  const response = await fetch(`https://api.themoviedb.org/3/movie/popular`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      accept: 'application/json',
    },
  });

  checkResponse(response);

  const data = await response.json();
  return data;
}

async function getTopRated():Promise<data>  {
  const response = await fetch(`https://api.themoviedb.org/3/movie/top_rated`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      accept: 'application/json',
    },
  });

  checkResponse(response);

  const data = await response.json();
  return data;
}



export { getMoviesByGenre, getGenreList, getTrending, getPopular, getTopRated };
