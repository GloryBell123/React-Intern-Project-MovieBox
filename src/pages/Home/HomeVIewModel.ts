import { useDispatch, useSelector } from "react-redux";
import { useState, useCallback } from "react";
import { type RootState } from "../../store/rootReducer.ts";
import { type AppDispatch } from "../../store/index.ts";
import { openModal } from "../../store/reducers/openModal/action.ts";
import { selectMovie } from "../../store/reducers/selectMovieID/action.ts";
import { useFetchData } from "../../hooks/useFectchMovie.ts";
import { type Result } from "../../types/service.ts";

function appendUniqueMovies(
  prev: Result[] = [],
  next: Result[] = [],
): Result[] {
  const oldRes = new Set(prev.map((m) => m.id));
  const newRes = [...prev];
  for (const item of next) {
    if (!oldRes.has(item.id)) {
      oldRes.add(item.id);
      newRes.push(item);
    }
  }
  return newRes;
}

export default function HomeViewModel(
  genreId?: number,
  page?: number,
  tagName?: string,
) {
  const dispatch = useDispatch<AppDispatch>();
  const viewMode = useSelector((state: RootState) => state.ui.viewMode);
  const [pagesByTag, setPagesByTag] = useState<Record<string, number>>({});
  const [itemsByTag, setItemsByTag] = useState<Record<string, Result[]>>({});

  const effectivePage = page ?? (tagName ? (pagesByTag[tagName] ?? 1) : 1);

  const handleOnClickMovie = (id: number | string) => {
    dispatch(openModal({ isOpen: true }));
    dispatch(selectMovie(id));
  };

  const maxPage = 500;

  const handleOnClickNextPage = useCallback((tagName: string) => {
    setPagesByTag((prev) => {
      const currentPage = prev[tagName] ?? 1;
      const nextPage = Math.min(currentPage + 1, maxPage);
      return {
        ...prev,
        [tagName]: nextPage,
      };
    });
  }, []);

  const appendItemsForTag = useCallback((tagName: string, next?: Result[]) => {
    if (!tagName || !next?.length) return;
    setItemsByTag((prev) => ({
      ...prev,
      [tagName]: appendUniqueMovies(prev[tagName], next),
    }));
  }, []);

  const { topRated, popular, trending, genre, genreList } = useFetchData(
    genreId,
    effectivePage,
  );

  return {
    pagesByTag,
    itemsByTag,
    appendItemsForTag,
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
    handleOnClickNextPage,
    selectMovie: (id: number) => dispatch(selectMovie(id)),
    viewMode,
  };
}
