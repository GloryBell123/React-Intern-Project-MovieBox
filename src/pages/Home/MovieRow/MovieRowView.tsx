import HomeViewModel from "../HomeViewModel.ts";
import MovieCard from "./MovieCard/MovieCardView.tsx";
import { type Genre } from "../../../types/service.ts";
import MovieModalView from "../../../components/MovieModal/MovieModalView.tsx";
import { useSelector } from "react-redux";
import { type RootState } from "../../../store/rootReducer.ts";

function GenreMovieRow({ genre }: { genre: Genre }) {
  const { movies, isPending, isError, retry, selectMovie } = HomeViewModel(genre.id);
  console.log(movies)

  return (
    <div className="flex flex-col">
      <div className="text-[16px] md:text-[30px] font-bold scroll-mt-20 ml-3" id={genre.name}>{genre.name}</div>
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
  } = HomeViewModel();

  const selectedMovieId = useSelector((state: RootState) => state.ui.selectedMovieId)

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
        />
      </div>

      <div className="flex flex-col gap-10">
        {(genreList ?? []).map((g: Genre) => (
          <GenreMovieRow key={g.id} genre={g} />
        ))}
      </div>

      {!!selectedMovieId && <MovieModalView movieId={selectedMovieId}/> }
      
    </div>
  );
}