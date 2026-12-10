import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../../store";
import {
  getMovies,
  getGenreList,
  getMovieDetail,
} from "../../../services/Services.tsx";
import { type MovieFetch, type MovieDetail } from "../../../types/service.ts";
import { openMovie } from "../../../store/reducers/ui/action";

function useFetchData(movie: MovieFetch, enabled = true) {
  return useQuery({
    // return useQuery ได้ data, isPending, isError, refetch
    queryKey: ["movies", movie],
    queryFn: () => getMovies(movie),
    enabled,
  });
}

export default function MovieRowViewModel(genreId?: number) {
  const dispatch = useDispatch<AppDispatch>();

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

  const { data: trendingDetail } = useQuery({
    queryKey: [trending],
    queryFn: async () => {
      const results = trending.data?.results ?? [];
      const data = await Promise.all<MovieDetail>(
        results.map(async (t) => {
          const detail = await getMovieDetail(t.id);
          console.log("trending ",detail)
          return detail; 
        }),
      );
      return data;
    },
  });

    const { data: topRatedDetail } = useQuery({
    queryKey: [topRated],
    queryFn: async () => {
      const results = topRated.data?.results ?? [];
      const data = await Promise.all<MovieDetail>(
        results.map(async (t) => {
          const detail = await getMovieDetail(t.id);
          console.log("topRated ",detail)
          return detail; 
        }),
      );
      return data;
    },
  });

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

    trendingDetail,
    topRatedDetail,

    selectMovie: (id: number) => dispatch(openMovie(id)),
  };
}
