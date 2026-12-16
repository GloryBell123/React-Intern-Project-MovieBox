import { type Result } from "../../../types/service";
import {
  useReactTable,
  getCoreRowModel,
  type ColumnDef,
  getSortedRowModel,
} from "@tanstack/react-table";
import HomeViewModel from "../HomeViewModel";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMovies } from "../../../services/Services";
import { type MovieFetch } from "../../../types/service";
import { movieImage } from "../../../utils/Utils";

function useFetchData(movie: MovieFetch, enabled = true) {
  return useQuery({
    queryKey: ["movies", movie],
    queryFn: () => getMovies(movie),
    enabled,
  });
}

export default function MovieTableViewModel() {
  const { genreList, trendData, popularData, topRatedData, handleOnClickMovie } =
    HomeViewModel();

  const columns: ColumnDef<Result>[] = [
    {
      accessorKey: "backdrop_path",
      header: "โปสเตอร์",
      size: 150,
      cell: ({ getValue }) => (
        <img src={movieImage(getValue())} className="w-full h-20"/>
      ),
    },
    {
      accessorKey: "title",
      header: "ชื่อเรื่อง",
      size: 500,
      cell: ({ getValue }) => (
        <div className="text-[20px] font-semibold text-[#bdbdbd]">
          {String(getValue())}
        </div>
      ),
    },
    {
      accessorKey: "release_date",
      header: "วันที่ฉาย",
      size: 100,
      cell: ({ getValue }) => (
        <div className="font-semibold text-[#A3A3A3] text-[18px]">
          {new Date(getValue<Date>()).toLocaleDateString("th-TH", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      ),
    },
    {
      accessorKey: "vote_average",
      header: "คะแนน",
      size: 100,
      cell: ({ getValue }) => (
        <div>
          <span className="text-yellow-300 text-[18px] font-semibold">★</span>{" "}
          <span className="font-semibold">{Number(getValue()).toFixed(1)}</span>
        </div>
      ),
    },
    {
      accessorKey: "popularity",
      header: "ความนิยม",
      size: 100,
      cell: ({ getValue }) => (
        <span className="font-semibold text-[#A3A3A3] text[-18px]">
          {Math.round(Number(getValue()))}
        </span>
      ),
    },
    {
      accessorKey: "Detail",
      header: "",
      size: 100,
      enableSorting: false,
      cell: (cell) => (
        <button
          className="flex justify-center items-center text-center text-[#A3A3A3] cursor-pointer font-medium min-h-20"
          onClick={() => {
            handleOnClickMovie(cell.row.original.id);
          }}
        >{`ดูรายละเอียด >`}</button>
      ),
    },
  ];

  const [category, setCatagory] = useState("trending");
  const [genreListID, setgenreListID] = useState<number>();

  const genre = useFetchData(
    { category: "genre", genreId: genreListID! },
    !!genreListID,
  );

  const selectedData = useMemo(() => {
    switch (category) {
      case "trending":
        return trendData ?? [];
      case "popular":
        return popularData ?? [];
      case "topRated":
        return topRatedData ?? [];
      default:
        setgenreListID(Number(category));
        return genre.data?.results ?? [];
    }
  }, [category, trendData, popularData, topRatedData, genre.data]);

  const table = useReactTable({
    data: selectedData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return {
    genreList,
    setCatagory,
    table,
    category,
  };
}
