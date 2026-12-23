import { useSelector } from "react-redux";
import { type RootState } from "../../store/rootReducer";

export default function MyListViewModel() {
  const myListItems = useSelector(
    (state: RootState) => state.myListReducer.items,
  );
  const customItems = useSelector(
    (state: RootState) => state.customMoviesReducer.items,
  );

  return {
    myListItems,
    customItems,
  };
}
