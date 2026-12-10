import MovieRowViewModel from "./MovieRowViewModel.ts";
import MovieCard from "./MovieCard/MovieCard.tsx";
import { type Genre } from "../../../types/service.ts";

function GenreMovieRow({ genre }: { genre: Genre }) {
  const { movies, isPending, isError, retry, selectMovie } = MovieRowViewModel(genre.id);

  return (
    <div className="flex flex-col">
      <div className="text-[30px] font-bold">{genre.name}</div>
      <MovieCard
        isPending={isPending}
        isError={isError}
        data={movies}
        retry={retry}
        selectMovie={selectMovie}
      />
    </div>
  );
}

export default function MovieRowView() {
  const {
    selectMovie,

    trendData,
    isTrendPending,
    isTrendError,
    retryTrend,

    popularData,
    isPopularPending,
    isPopularError,
    retryPopular,

    topRatedData,
    isTopRatedPending,
    isTopRatedError,
    retryTopRated,

    genreList,
    isGenrePending,
    isGenreError,
    retryGenre,
  } = MovieRowViewModel();

  if (isGenrePending) return <div>Loading Row...</div>;
  if (isGenreError) return <button onClick={() => retryGenre()}>Retry</button>;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col">
        <div className="text-[30px] font-bold">Trending</div>
        <MovieCard
          isPending={isTrendPending}
          isError={isTrendError}
          data={trendData}
          retry={retryTrend}
          selectMovie={selectMovie}
        />
      </div>

      <div className="flex flex-col">
        <div className="text-[30px] font-bold">Popular</div>
        <MovieCard
          isPending={isPopularPending}
          isError={isPopularError}
          data={popularData}
          retry={retryPopular}
          selectMovie={selectMovie}
        />
      </div>

      <div className="flex flex-col">
        <div className="text-[30px] font-bold">Top Rated</div>
        <MovieCard
          isPending={isTopRatedPending}
          isError={isTopRatedError}
          data={topRatedData}
          retry={retryTopRated}
          selectMovie={selectMovie}
        />
      </div>

      <div className="flex flex-col gap-10">
        {(genreList ?? []).map((g: Genre) => (
          <GenreMovieRow key={g.id} genre={g} />
        ))}
      </div>
    </div>
  );
}