import MovieCardGenre from "./MovieCardGenre/MovieCardGenre.tsx";
import MovieRowViewModel from "./MovieRowViewModel.ts";

export default function MovieRowView() {
  const { genreData, isGenrePending, isGenreError } = MovieRowViewModel();

  if (isGenrePending) return <div>Loading genres...</div>;
  if (isGenreError) return <div>Failed to load genres.</div>;

  return (
    <div className="flex flex-col gap-10">
      {genreData.map((g: { id: number; name: string }) => (
        <div key={g.id} className="flex flex-col">
          <div className="text-[30px] font-bold">{g.name}</div>
          <MovieCardGenre genreId={g.id} />
        </div>
      ))}
    </div>
  );
}
