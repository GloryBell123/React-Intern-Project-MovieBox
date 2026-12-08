import MovieRowView from "./MovieRow/MovieRowView.tsx";

export default function HomeView () {
    // if viewPoint === card ให้แสดง MovieRowView ไม่งั้นให้แสดง MovieTableView
    return (
        <div className="text-white">
            <div className="mt-5">
                <MovieRowView />
            </div>
        </div>
    )
}