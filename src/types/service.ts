export type Genre = {
  id: number;
  name: string;
};

export type genreList = { // กำหนดให้ property genres = Type Genre สำหรับ return data ใน ViewModel
  genres: Genre[];
};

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

export type MovieFetch =
  | { category: 'genre'; genreId?: number; page?: number }
  | { category: 'trending'; page?: number }
  | { category: 'popular'; page?: number }
  | { category: 'top_rated'; page?: number };