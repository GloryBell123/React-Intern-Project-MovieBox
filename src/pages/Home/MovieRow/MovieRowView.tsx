import HomeViewModel from "../HomeViewModel.ts";
import MovieCard from "./MovieCard/MovieCardView.tsx";
import { type Genre } from "../../../types/service.ts";
import { useFetchData } from "../../../hooks/useFectchMovie.ts";

function GenreMovieRow({ genre }: { genre: Genre }) {
  const { selectMovie, handleOnClickMovie } = HomeViewModel(genre.id);
  const { genre: genreQuery } = useFetchData(genre.id);

  return (
    <div className="flex flex-col">
      <div className="text-[16px] md:text-[30px] font-bold scroll-mt-20 ml-3" id={genre.name}>{genre.name}</div>
      <MovieCard
        isPending={genreQuery.isPending}
        isError={genreQuery.isError}
        data={genreQuery.data?.results ?? []}
        retry={genreQuery.refetch}
        selectMovie={selectMovie}
        handleOnClickMovie={handleOnClickMovie}
      />
    </div>
  );
}

export default function MovieRowView() {
  const { selectMovie, handleOnClickMovie, } = HomeViewModel();
  const { trending, popular, topRated, genreList } = useFetchData();

  if (genreList.isPending) return <div>Loading Row...</div>;
  if (genreList.isError) return <button onClick={() => genreList.refetch()}>Retry</button>;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">Trending</div>
        <MovieCard
          isPending={trending.isPending}
          isError={trending.isError}
          data={trending.data?.results ?? []}
          retry={trending.refetch}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
        />
      </div>

      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">Popular</div>
        <MovieCard
          isPending={popular.isPending}
          isError={popular.isError}
          data={popular.data?.results ?? []}
          retry={popular.refetch}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
        />
      </div>

      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">Top Rated</div>
        <MovieCard
          isPending={topRated.isPending}
          isError={topRated.isError}
          data={topRated.data?.results ?? []}
          retry={topRated.refetch}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
        />
      </div>

      <div className="flex flex-col gap-10">
        {(genreList.data?.genres?? []).map((g: Genre) => (
          <GenreMovieRow key={g.id} genre={g} />
        ))}
      </div>
    </div>
  );
}