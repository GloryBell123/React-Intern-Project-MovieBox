import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { type AppDispatch } from "../../store/index.ts";
import { type RootState } from "../../store/rootReducer.ts";
import { getMovieDetail } from "../../services/Services.tsx";
import { type MovieId } from "../../store/reducers/selectMovieID/type.ts";
import { useRef } from "react";
import { closeModal } from "../../store/reducers/openModal/action.ts";
import { toggleMyList } from "../../store/reducers/myList/action.ts";
import { type MyListItem } from "../../store/reducers/myList/type.ts";

export default function MovieModalViewModel({ movieId }: { movieId: MovieId }) {
  const dispatch = useDispatch<AppDispatch>();

  const modalRef = useRef(null);
  const clickBackground = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current === e.target) {
      dispatch(closeModal());
    }
  };
  const pressESC = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      dispatch(closeModal());
    }
  };

  const {
    data: movieDetail,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["movieDetail", movieId],
    queryFn: () => getMovieDetail(movieId!),
    enabled: !!movieId,
  });

  const trailer = movieDetail?.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube",
  );

  const handleOnCloseModal = () => {
    dispatch(closeModal());
  };

  const myListItems = useSelector((state: RootState) => state.myListReducer.items);
  const isInMyList = movieDetail ? myListItems.some((movie) => movie.id === movieDetail.id) : false;

  const handleToggleMyList = () => {
    if (!movieDetail) return;
    const payload: MyListItem = {
      id: movieDetail.id,
      title: movieDetail.title,
      image: movieDetail.poster_path ?? movieDetail.backdrop_path ?? "",
      vote_average: movieDetail.vote_average,
      release_date: movieDetail.release_date,
      rating: movieDetail.vote_average ?? 0,
      overview: movieDetail.overview,
      isCustom: false,
    };
    dispatch(toggleMyList(payload));
  };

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
    isInMyList,
    handleToggleMyList,
  };
}
