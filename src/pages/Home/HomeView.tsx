import MovieRowView from "./MovieRow/MovieRowView.tsx";
import MovieTableView from "./MovieTable/MovieTableView.tsx";
import HomeViewModel from "./HomeViewModel.ts";

export default function HomeView () {
    const {viewMode} = HomeViewModel();
    
    return (
        <div className="text-white">
            <div className="mt-5">
                {viewMode === "card" ? <MovieRowView /> :<MovieTableView /> }
            </div>
        </div>
    )
}