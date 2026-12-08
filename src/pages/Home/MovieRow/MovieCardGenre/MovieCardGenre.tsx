import MovieRowViewModel from "../MovieRowViewModel.ts";

type MovieGenreRowProps = {
  genreId: number;
};

export default function MovieCardGenre ({ genreId }: MovieGenreRowProps) {
    const { movies, isPending, isError, retry, selectMovie } = MovieRowViewModel(genreId);

    if (isPending) return <div>Loading...</div>;
    if (isError) return <button onClick={() => retry()}>Retry</button>;

    return (
        <div className="flex flex-row w-full max-w-full gap-5 overflow-x-auto">      {/* Main Container */}
            {movies.map((movie) => (
            <button key={movie.id}
                className="flex flex-col borders-3 border-gray-300 rounded-lg hover:border-red-500 hover:border-2 relative shrink-0 w-80" 
                onClick={() => selectMovie(movie.id)}>   {/* ยังไม่ได้ทำ selectMovie ---- กดแล้วต้องขึ้น Modal */}
                <div>
                    <img
                        src={`https://image.tmdb.org/t/p/w500/${movie.backdrop_path}`} 
                        alt={movie.title}
                        className="w-full h-full object-cover bg-white" />
                </div>
                <div className="flex absolute bottom-2 left-2 text-left text-white text-shadow-lg/300">
                    {movie.title}
                </div>
            </button>
            ))}
        </div>
    );
}