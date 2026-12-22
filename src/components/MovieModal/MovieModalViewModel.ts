import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { type AppDispatch } from "../../store/index.ts";
import { type RootState } from "../../store/rootReducer.ts";
import { getMovieDetail } from "../../services/Services.tsx";
import { type MovieId } from "../../store/reducers/selectMovieID/type.ts";
import { useRef } from "react";
import { closeModal } from "../../store/reducers/openModal/action.ts";
import { toggleMyList } from "../../store/reducers/myList/action.ts";
import { deleteCustomMovie } from "../../store/reducers/customMovie/action.ts";
import { type MyListItem } from "../../store/reducers/myList/type.ts";
import type { MovieDetail } from "../../types/service.ts";
import type { CustomMovie } from "../../store/reducers/customMovie/type.ts";
import { useNavigate } from "react-router";

export default function MovieModalViewModel({ movieId }: { movieId: MovieId }) {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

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

  const isFetchableId = typeof movieId === "number" && Number.isFinite(movieId);

  const customItems = useSelector(
    (state: RootState) => state.customMoviesReducer.items,
  );
  const customMovie =
    typeof movieId === "string"
      ? customItems.find((movie) => String(movie.id) === movieId)
      : "";

  const {
    data: movieDetail,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["movieDetail", movieId],
    queryFn: async () => {
      if (
        movieId &&
        typeof movieId === "string" &&
        movieId.includes("custom")
      ) {
        console.log(customItems);
        console.log(movieId);
        return customMovie;
      } else if (isFetchableId) {
        return (await getMovieDetail(movieId!)) as MovieDetail;
      }
    },
    enabled: !!movieId,
  });

  const trailer =
    typeof movieDetail === "object" &&
    movieDetail !== null &&
    "videos" in movieDetail
      ? (movieDetail as MovieDetail).videos?.results?.find(
          (v) => v.type === "Trailer" && v.site === "YouTube",
        )
      : undefined;

  const handleOnCloseModal = () => {
    dispatch(closeModal());
  };

  const myListItems = useSelector(
    (state: RootState) => state.myListReducer.items,
  );
  const isInMyList = movieDetail
    ? myListItems.some((movie) => movie.id === movieDetail.id)
    : false;
  const IsInCustomList = movieDetail
    ? customItems.some((movie) => movie.id === movieDetail.id)
    : false;

  const handleToggleMyList = () => {
    if (!movieDetail) return;
    const isCustomImage =
      typeof (movieDetail as CustomMovie).image === "string";
    const image = isCustomImage
      ? (movieDetail as CustomMovie).image
      : ((movieDetail as MovieDetail).poster_path ??
        (movieDetail as MovieDetail).backdrop_path);
    const payload: MyListItem = {
      id: movieDetail.id,
      title: movieDetail.title,
      image: image,
      vote_average: movieDetail.vote_average,
      release_date: movieDetail.release_date,
      rating: movieDetail.vote_average ?? 0,
      overview: movieDetail.overview,
      isCustom: false,
    };
    dispatch(toggleMyList(payload));
  };

  const handleDeleteCustomList = () => {
    if (!movieDetail) return;
    const confirmed = window.confirm(
      `ต้องการลบ ${movieDetail.title} ใช่ไหม?`,
    );
    if (!confirmed) return;
    dispatch(deleteCustomMovie(String(movieDetail.id)));
    handleOnCloseModal();
  };

  const handleEditCustomList = () => {
    if (!movieDetail) return;
    const confirmed = window.confirm(
      `ต้องการแก้ไข ${movieDetail.title} ใช่ไหม?`,
    );
    if (!confirmed) return;
    handleOnCloseModal();
    navigate(`/edit-movie/${movieDetail.id}`);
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
    IsInCustomList,
    handleToggleMyList,
    handleDeleteCustomList,
    handleEditCustomList,
  };
}
