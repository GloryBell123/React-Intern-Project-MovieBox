export const ADD_CUSTOM_MOVIE = "customMovies/ADD";
export const EDIT_CUSTOM_MOVIE = "customMovies/EDIT";
export const DELETE_CUSTOM_MOVIE = "customMovies/DELETE";

export type CustomMovie = {
  id: string; // "custom-1733300000000"
  title: string;
  image: string; // base64
  vote_average: number; // 1–10
  release_date: string;
  rating: number; // ไม่ใช้
  overview: string;
  runtime: number;
  isCustom: boolean;
};

export type CustomMoviesState = { items: CustomMovie[] };

export type CustomMoviesAction =
  | { type: typeof ADD_CUSTOM_MOVIE; payload: CustomMovie }
  | { type: typeof EDIT_CUSTOM_MOVIE; payload: CustomMovie }
  | { type: typeof DELETE_CUSTOM_MOVIE; payload: string }; // id ที่จะลบ
