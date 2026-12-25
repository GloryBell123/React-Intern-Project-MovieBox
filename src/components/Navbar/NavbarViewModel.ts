import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch } from "../../store";
import { type RootState } from "../../store/rootReducer";
import { type ViewMode } from "../../store/reducers/ui/type";
import { setViewMode } from "../../store/reducers/ui/action";
import { useLocation } from "react-router";

export default function NavbarViewModel() {
  const viewMode = useSelector((state: RootState) => state.ui.viewMode); // เข้าถึง UiState ViewMode ผ่าน ui: UiState ด้วย RootState

  const dispatch = useDispatch<AppDispatch>(); // dispatch เรียกใช้ฟังก์ชัน
  const switchView = (mode: ViewMode) => dispatch(setViewMode(mode)); // ส่ง mode ไปฟังก์ชัน setViewMode ใน action

  const { pathname } = useLocation();
  const isHomePage = pathname === "/";
  const isMyList = pathname === "/MyList";
  const isAddMovie = pathname === "/addMovie";

  return { viewMode, switchView, isHomePage, isMyList, isAddMovie };
}
