import HomeViewModel from "../HomeViewModel.ts";
import {
  MovieRowViewModel,
  GenreMovieRowViewModel,
} from "./MovieRowViewModel.ts";
import MovieCard from "./MovieCard/MovieCardView.tsx";
import { type Genre, type Result } from "../../../types/service.ts";
import IsLoadingCard from "../../../components/IsLoading/IsLoadingCard.tsx";

function GenreMovieRowView({
  genre,
  page,
  rowData,
  onLoaded,
  handleOnClickNextPage,
}: {
  genre: Genre;
  page: number;
  rowData: Result[];
  onLoaded: (tagName: string, results?: Result[]) => void;
  handleOnClickNextPage: (tagName: string) => void;
}) {
  const { selectMovie, handleOnClickMovie } = HomeViewModel();
  const {
    genre: genreQuery,
    tagName,
    data,
  } = GenreMovieRowViewModel(genre, page, rowData, onLoaded);

  return (
    <div className="flex flex-col">
      <div
        className="text-[16px] md:text-[30px] font-bold scroll-mt-20 ml-3"
        id={genre.name}
      >
        {genre.name}
      </div>
      <MovieCard
        isPending={genreQuery.isPending && data.length === 0}
        isError={genreQuery.isError && data.length === 0}
        data={data}
        retry={genreQuery.refetch}
        selectMovie={selectMovie}
        handleOnClickMovie={handleOnClickMovie}
        handleOnClickNextPage={handleOnClickNextPage}
        tagName={tagName}
      />
    </div>
  );
}

export default function MovieRowView() {
  const { selectMovie, handleOnClickMovie } = HomeViewModel();

  const {
    appendItemsForTag,
    itemsByTag,
    pagesByTag,
    handleOnClickNextPage,
    trending,
    popular,
    topRated,
    genreList,
    trendingData,
    popularData,
    topRatedData,
  } = MovieRowViewModel();

  if (genreList.isPending)
    return (
      <div>
        <IsLoadingCard />
      </div>
    );
  if (genreList.isError)
    return <button onClick={() => genreList.refetch()}>Retry</button>;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">
          Trending
        </div>
        <MovieCard
          isPending={trending.isPending && trendingData.length === 0}
          isError={trending.isError && trendingData.length === 0}
          data={trendingData}
          retry={trending.refetch}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
          handleOnClickNextPage={handleOnClickNextPage}
          tagName="Trending"
        />
      </div>

      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">Popular</div>
        <MovieCard
          isPending={popular.isPending && popularData.length === 0}
          isError={popular.isError && popularData.length === 0}
          data={popularData}
          retry={popular.refetch}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
          handleOnClickNextPage={handleOnClickNextPage}
          tagName="Popular"
        />
      </div>

      <div className="flex flex-col">
        <div className="text-[16px] md:text-[30px] font-bold ml-3">
          Top Rated
        </div>
        <MovieCard
          isPending={topRated.isPending && topRatedData.length === 0}
          isError={topRated.isError && topRatedData.length === 0}
          data={topRatedData}
          retry={topRated.refetch}
          selectMovie={selectMovie}
          handleOnClickMovie={handleOnClickMovie}
          handleOnClickNextPage={handleOnClickNextPage}
          tagName="TopRated"
        />
      </div>

      <div className="flex flex-col gap-10">
        {(genreList.data?.genres ?? []).map((g: Genre) => (
          <GenreMovieRowView
            key={g.id}
            genre={g}
            page={pagesByTag[g.name] ?? 1}
            rowData={itemsByTag[g.name] ?? []}
            onLoaded={appendItemsForTag}
            handleOnClickNextPage={handleOnClickNextPage}
          />
        ))}
      </div>
    </div>
  );
}
