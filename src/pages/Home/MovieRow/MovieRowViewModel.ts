import { useQuery } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../../store';
import { getMoviesByGenre, getGenreList } from '../../../services/Services.tsx';
import { openMovie } from '../../../store/reducers/ui/action';

export function GenreList() {
  return useQuery({
    queryKey: ['genres'],
    queryFn: () => getGenreList(),
  });
}

export default function MovieRowViewModel(genreId?: number) {
  const dispatch = useDispatch<AppDispatch>();

  const { data: genreList, isPending: isGenrePending, isError: isGenreError } = GenreList();

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['movies', 'genre', genreId],
    queryFn: () => getMoviesByGenre(genreId!),
    enabled: !!genreId,
  });

  return {
    genreData: genreList?.genres ?? [],
    isGenrePending,
    isGenreError,
    movies: data?.results ?? [],    // ถ้าซ้ายเป็น null & undefined ให้ return ขวา
    isPending,
    isError,
    retry: refetch,
    selectMovie: (id: number) => dispatch(openMovie(id)),
  };
}