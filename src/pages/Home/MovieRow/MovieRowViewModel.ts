import { useCallback, useState, useEffect } from "react";
import { appendUniqueMovies } from "../../../utils/Utils";
import { type Genre, type Result } from "../../../types/service";
import { useFetchData } from "../../../hooks/useFectchMovie";

export function GenreMovieRowViewModel(
  genre: Genre,
  page: number,
  rowData: Result[],
  onLoaded: (tagName: string, results?: Result[]) => void,
) {
  const { genre: genreQuery } = useFetchData(genre.id, page);
  const tagName = genre.name;

  useEffect(() => {
    onLoaded(tagName, genreQuery.data?.results);
  }, [genreQuery.data, tagName, onLoaded]);

  const data = rowData.length > 0 ? rowData : (genreQuery.data?.results ?? []);

  return {
    genre: genreQuery,
    tagName,
    data,
  };
}

export function MovieRowViewModel() {
  const [itemsByTag, setItemsByTag] = useState<Record<string, Result[]>>({});
  const [pagesByTag, setPagesByTag] = useState<Record<string, number>>({});

  const appendItemsForTag = useCallback((tagName: string, next?: Result[]) => {
    if (!tagName || !next?.length) return;
    setItemsByTag((prev) => ({
      ...prev,
      [tagName]: appendUniqueMovies(prev[tagName], next),
    }));
  }, []);

  const handleOnClickNextPage = useCallback((tagName: string) => {
    setPagesByTag((prev) => {
      const currentPage = prev[tagName] ?? 1;
      const nextPage = Math.min(currentPage + 1, 500);
      return {
        ...prev,
        [tagName]: nextPage,
      };
    });
  }, []);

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

  return {
    itemsByTag,
    appendItemsForTag,
    handleOnClickNextPage,
    pagesByTag,
    trending,
    popular,
    topRated,
    genreList,
    trendingData,
    popularData,
    topRatedData,
  };
}
