import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../../store/rootReducer.ts";
import { type AppDispatch } from "../../store/index.ts";
import { openModal } from "../../store/reducers/openModal/action.ts";
import { selectMovie } from "../../store/reducers/selectMovieID/action.ts";
import { useFetchData } from "../../hooks/useFectchMovie.ts";

export default function HomeViewModel(genreId?: number, page?: number) {
  const dispatch = useDispatch<AppDispatch>();
  const viewMode = useSelector((state: RootState) => state.ui.viewMode);

  const handleOnClickMovie = (id: number | string) => {
    dispatch(openModal({ isOpen: true }));
    dispatch(selectMovie(id));
  };

  const { topRated, popular, trending, genre, genreList } = useFetchData(
    genreId,
    page,
  );

  return {
    topRatedData: topRated.data?.results ?? [],
    topRatedTotal: topRated.data?.total_results ?? 0,
    isTopRatedPending: topRated.isPending,
    isTopRatedError: topRated.isError,
    retryTopRated: topRated.refetch,

    popularData: popular.data?.results ?? [],
    popularTotal: popular.data?.total_results ?? 0,
    isPopularPending: popular.isPending,
    isPopularError: popular.isError,
    retryPopular: popular.refetch,

    trendData: trending.data?.results ?? [],
    trendTotal: trending.data?.total_results ?? 0,
    isTrendPending: trending.isPending,
    isTrendError: trending.isError,
    retryTrend: trending.refetch,

    genreList: genreList.data?.genres ?? [],
    isGenrePending: genreList.isPending,
    isGenreError: genreList.isError,
    retryGenre: genreList.refetch,

    movies: genre.data?.results ?? [],
    isPending: genre.isPending,
    isError: genre.isError,
    retry: genre.refetch,

    handleOnClickMovie,
    selectMovie: (id: number) => dispatch(selectMovie(id)),
    viewMode,
  };
}
