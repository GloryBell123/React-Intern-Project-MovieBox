import { useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { type AppDispatch } from "../../store/index.ts";
import { getMovieDetail } from "../../services/Services.tsx";
import { closeMovie } from "../../store/reducers/ui/action.ts";
import { type MovieId } from "../../store/reducers/ui/type.ts";
import { useRef } from "react";

export default function MovieModalViewModel({movieId}: { movieId: MovieId }) {
  const dispatch = useDispatch<AppDispatch>();  

  const modalRef = useRef(null);
  const clickBackground = (e: React.MouseEvent<HTMLDivElement> ) => {
    if(modalRef.current === e.target) {
      dispatch(closeMovie());
    }
  }
  const pressESC = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if(e.key === "Escape") {
      dispatch(closeMovie());
    }
  }

  const { data: movieDetail, isPending, isError, refetch } = useQuery({
    queryKey: ["movieDetail", movieId],
    queryFn: () => getMovieDetail(movieId!),
    enabled: !!movieId,
  });
    console.log(movieDetail)

    const trailer = movieDetail?.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube"
  );

  return {
    movieDetail,
    isPending,
    isError,
    refetch,
    onClose: () => dispatch(closeMovie()),
    modalRef,
    clickBackground,
    pressESC,
    trailer,
  };
}