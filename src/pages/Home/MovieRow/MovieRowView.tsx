import { useEffect } from "react";
import HomeViewModel from "../HomeViewModel.ts";
import MovieCard from "./MovieCard/MovieCardView.tsx";
import { type Genre, type Result } from "../../../types/service.ts";
import { useFetchData } from "../../../hooks/useFectchMovie.ts";

function GenreMovieRow({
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
  const tagName = genre.name;
  const { selectMovie, handleOnClickMovie } = HomeViewModel(
    genre.id,
    page,
    tagName,
  );
  const { genre: genreQuery } = useFetchData(genre.id, page);

  useEffect(() => {
    onLoaded(tagName, genreQuery.data?.results);
  }, [genreQuery.data, tagName, onLoaded]);

  const data = rowData.length > 0 ? rowData : (genreQuery.data?.results ?? []);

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
  const {
    pagesByTag,
    itemsByTag,
    appendItemsForTag,
    selectMovie,
    handleOnClickMovie,
    handleOnClickNextPage,
  } = HomeViewModel();

  const trendingPage = pagesByTag["Trending"] ?? 1;
  const popularPage = pagesByTag["Popular"] ?? 1;
  const topRatedPage = pagesByTag["TopRated"] ?? 1;

  const { trending } = useFetchData(undefined, trendingPage);
  const { popular } = useFetchData(undefined, popularPage);
  const { topRated } = useFetchData(undefined, topRatedPage);
  const { genreList } = useFetchData();

  useEffect(() => {
    appendItemsForTag("Trending", trending.data?.results);
  }, [trending.data, appendItemsForTag]);

  useEffect(() => {
    appendItemsForTag("Popular", popular.data?.results);
  }, [popular.data, appendItemsForTag]);

  useEffect(() => {
    appendItemsForTag("TopRated", topRated.data?.results);
  }, [topRated.data, appendItemsForTag]);

  const trendingData = itemsByTag?.["Trending"] ?? trending.data?.results ?? [];
  const popularData = itemsByTag?.["Popular"] ?? popular.data?.results ?? [];
  const topRatedData = itemsByTag?.["TopRated"] ?? topRated.data?.results ?? [];

  if (genreList.isPending) return <div>Loading Row...</div>;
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
          <GenreMovieRow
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
