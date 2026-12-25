import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../../store/rootReducer.ts";
import { type AppDispatch } from "../../store/index.ts";
import { openModal } from "../../store/reducers/openModal/action.ts";
import { selectMovie } from "../../store/reducers/selectMovieID/action.ts";

export default function HomeViewModel() {
  const dispatch = useDispatch<AppDispatch>();
  const viewMode = useSelector((state: RootState) => state.ui.viewMode);

  const handleOnClickMovie = (id: number | string) => {
    dispatch(openModal({ isOpen: true }));
    dispatch(selectMovie(id));
  };

  return {
    handleOnClickMovie,
    selectMovie: (id: number) => dispatch(selectMovie(id)),
    viewMode,
  };
}
