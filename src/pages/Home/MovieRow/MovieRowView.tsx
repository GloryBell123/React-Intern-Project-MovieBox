import HomeViewModel from "../HomeViewModel.ts";
import MovieCard from "./MovieCard/MovieCardView.tsx";
import { type Genre } from "../../../types/service.ts";

function GenreMovieRow({ genre }: { genre: Genre }) {
  const { movies, isPending, isError, retry, selectMovie, handleOnClickMovie } = HomeViewModel(genre.id);

  return (
    <div className="flex flex-col">
      <div className="text-[16px] md:text-[30px] font-bold scroll-mt-20 ml-3" id={genre.name}>{genre.name}</div>
      <MovieCard
        isPending={isPending}
        isError={isError}
        data={movies}
        retry={retry}
        selectMovie={selectMovie}
        handleOnClickMovie={handleOnClickMovie}
      />
    </div>
  );
}

export default function MovieRowView() {
  const {
    selectMovie,
    handleOnClickMovie,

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
  } = HomeViewModel();

  if (isGenrePending) return <div>Loading Row...</div>;
  if (isGenreError) return <button onClick={() => retryGenre()}>Retry</button>;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">Trending</div>
        <MovieCard
          isPending={isTrendPending}
          isError={isTrendError}
          data={trendData}
          retry={retryTrend}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
        />
      </div>

      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">Popular</div>
        <MovieCard
          isPending={isPopularPending}
          isError={isPopularError}
          data={popularData}
          retry={retryPopular}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
        />
      </div>

      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">Top Rated</div>
        <MovieCard
          isPending={isTopRatedPending}
          isError={isTopRatedError}
          data={topRatedData}
          retry={retryTopRated}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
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