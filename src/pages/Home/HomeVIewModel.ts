import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../../store/rootReducer.ts";
import { type AppDispatch } from "../../store/index.ts";
import { type MovieFetch } from "../../types/service.ts";
import {
  getMovies,
  getGenreList,
} from "../../services/Services.tsx";
import { openMovie } from "../../store/reducers/ui/action.ts";
import { openModal } from "../../store/reducers/openModal/action.ts";

function useFetchData(movie: MovieFetch, enabled = true) {
  return useQuery({
    // return useQuery ได้ data, isPending, isError, refetch
    queryKey: ["movies", movie],
    queryFn: () => getMovies(movie),
    enabled,
  });
}

export default function HomeViewModel(genreId?: number) {
  const dispatch = useDispatch<AppDispatch>();
  const viewMode = useSelector((state: RootState) => state.ui.viewMode);

  const handleOnClickMovie = (id: number) => {
  dispatch(openModal({ isOpen: true }));
  dispatch(openMovie(id));
  };

  const {
    data: genreList,
    isPending: isGenrePending,
    isError: isGenreError,
    refetch: genreRefetch,
  } = useQuery({
    queryKey: ["genresList"],
    queryFn: getGenreList,
  });

  const topRated = useFetchData({ category: "top_rated" });
  const popular = useFetchData({ category: "popular" });
  const trending = useFetchData({ category: "trending" });
  const genre = useFetchData({ category: "genre", genreId: genreId! }, !!genreId,);

  return {
    topRatedData: topRated.data?.results ?? [],
    isTopRatedPending: topRated.isPending,
    isTopRatedError: topRated.isError,
    retryTopRated: topRated.refetch,

    popularData: popular.data?.results ?? [],
    isPopularPending: popular.isPending,
    isPopularError: popular.isError,
    retryPopular: popular.refetch,

    trendData: trending.data?.results ?? [],
    isTrendPending: trending.isPending,
    isTrendError: trending.isError,
    retryTrend: trending.refetch,

    genreList: genreList?.genres ?? [],
    isGenrePending,
    isGenreError,
    retryGenre: genreRefetch,

    movies: genre.data?.results ?? [],
    isPending: genre.isPending,
    isError: genre.isError,
    retry: genre.refetch,

    handleOnClickMovie,
    selectMovie: (id: number) => dispatch(openMovie(id)),
    viewMode,
  };
}
