import { Outlet } from "react-router";
import NavbarView from "../Navbar/NavbarView";
import MovieModalView from "../MovieModal/MovieModalView";
import { useSelector } from "react-redux";
import { type RootState } from "../../store/rootReducer";

export default function MainLayout() {  
    
    const selectedMovieId = useSelector((state: RootState) => state.selectReducer.selectedMovieId)
    const isOpenModal = useSelector((state: RootState) => state.modalReducer.isOpen)

  return (
        <div className="flex flex-col">
            <div className="sticky top-0 z-20">
                <NavbarView />
            </div>
            <div>
                <Outlet/>
                {isOpenModal && <MovieModalView movieId={selectedMovieId}/> }
            </div>
        </div>
        
  )
}