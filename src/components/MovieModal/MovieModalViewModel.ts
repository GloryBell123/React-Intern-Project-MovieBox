import { useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { type AppDispatch } from "../../store/index.ts";
import { getMovieDetail } from "../../services/Services.tsx";
import { type MovieId } from "../../store/reducers/ui/type.ts";
import { useRef } from "react";
import { closeModal } from "../../store/reducers/openModal/action.ts";

export default function MovieModalViewModel({movieId}: { movieId: MovieId }) {
  const dispatch = useDispatch<AppDispatch>();  

  const modalRef = useRef(null);
  const clickBackground = (e: React.MouseEvent<HTMLDivElement> ) => {
    if(modalRef.current === e.target) {
      dispatch(closeModal());
    }
  }
  const pressESC = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if(e.key === "Escape") {
      dispatch(closeModal());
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

    const handleOnCloseModal = () => {
      dispatch(closeModal())
    }

  return {
    movieDetail,
    isPending,
    isError,
    refetch,
    handleOnCloseModal,
    modalRef,
    clickBackground,
    pressESC,
    trailer,
  };
}