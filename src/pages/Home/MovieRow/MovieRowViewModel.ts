import { useQuery } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../../store';
import { getMoviesByGenre, getGenreList, getTrending, getPopular, getTopRated } from '../../../services/Services.tsx';
import { openMovie } from '../../../store/reducers/ui/action';

export function GenreList() {
  return useQuery({
    queryKey: ['genresList'],
    queryFn: () => getGenreList(),
  });
}

export function TrendingList() {
  return useQuery({
    queryKey: ['trending'],
    queryFn: () => getTrending(),
  });
}

export function PopularList() {
  return useQuery({
    queryKey: ['popular'],
    queryFn: () => getPopular(),
  });
}

export function TopRatedList() {
  return useQuery({
    queryKey: ['topRated'],
    queryFn: () => getTopRated(),
  });
}

export default function MovieRowViewModel(genreId?: number) {
  const dispatch = useDispatch<AppDispatch>();

  const { data: genreList, isPending: isGenrePending, isError: isGenreError, refetch: genreRefetch} = GenreList();
  const { data: trendList, isPending: isTrendPending, isError: isTrendError, refetch: trendRefetch } = TrendingList();
  const { data: popularList, isPending: isPopularPending, isError: isPopularError, refetch: popularRefetch } = PopularList();
  const { data: topRatedList, isPending: isTopRatedPending, isError: isTopRatedError, refetch: topRatedRefetch } = TopRatedList();

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['genre', genreId],
    queryFn: () => getMoviesByGenre(genreId!),
    enabled: !!genreId,
  });

  return {
    topRatedData: topRatedList?.results ?? [],
    isTopRatedPending,
    isTopRatedError,
    retryTopRated: topRatedRefetch,
    popularData: popularList?.results ?? [],
    isPopularPending,
    isPopularError,
    retryPopular: popularRefetch,
    trendData: trendList?.results ?? [],
    isTrendPending,
    isTrendError,
    retryTrend: trendRefetch,
    genreData: genreList?.genres ?? [],
    isGenrePending,
    isGenreError,
    retryGenre: genreRefetch,
    movies: data?.results ?? [],    // ถ้าซ้ายเป็น null & undefined ให้ return ขวา
    isPending,
    isError,
    retry: refetch,
    selectMovie: (id: number) => dispatch(openMovie(id)),
  };
}