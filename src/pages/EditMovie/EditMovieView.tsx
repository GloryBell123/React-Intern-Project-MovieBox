import { useParams } from "react-router";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/rootReducer";
import { AddMovieView } from "../AddMovie/AddMovieView";

export function EditMovieView() {
  const { id } = useParams();
  const movie = useSelector((state: RootState) =>
    state.customMoviesReducer.items.find((item) => String(item.id) === id),
  );

  return <AddMovieView editing={movie} />;
}
