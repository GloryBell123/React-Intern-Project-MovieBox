import { useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { type AppDispatch } from "../../store/index.ts";
import { getMovieDetail } from "../../services/Services.tsx";
import { closeMovie } from "../../store/reducers/ui/action.ts";
import { type MovieId } from "../../store/reducers/ui/type.ts";

export default function MovieModalViewModel({movieId}: { movieId: MovieId }) {
    const dispatch = useDispatch<AppDispatch>();  

  const { data: movieDetail, isPending, isError, refetch } = useQuery({
    queryKey: ["movieDetail", movieId],
    queryFn: () => getMovieDetail(movieId!),
    enabled: !!movieId,
  });

  return {
    movieDetail,
    isPending,
    isError,
    refetch,
    onClose: () => dispatch(closeMovie()),
  };
}