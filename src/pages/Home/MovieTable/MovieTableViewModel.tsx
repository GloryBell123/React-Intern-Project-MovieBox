import { type Result } from "../../../types/service";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  type ColumnDef,
  type PaginationState,
} from "@tanstack/react-table";
import HomeViewModel from "../HomeViewModel";
import { useState, useMemo } from "react";
import { movieImage } from "../../../utils/Utils";
import { useFetchData } from "../../../hooks/useFectchMovie";

export default function MovieTableViewModel() {
  const [category, setCatagory] = useState("trending");
  const [genreListID, setgenreListID] = useState<number>();
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20,
  });

  const handleCategoryChange = (category: string) => {
    setCatagory(category);
    setPagination((p) => ({ ...p, pageIndex: 0 }));

    if (["trending", "popular", "topRated"].includes(category)) {
      setgenreListID(undefined);
    } else {
      setgenreListID(Number(category));
    }
  };

  const page =
    Math.floor(
      (pagination.pageIndex * pagination.pageSize) / pagination.pageSize,
    ) + 1;

  const { topRated, popular, trending, genre, genreList } = useFetchData(
    genreListID,
    page,
  );

  const { handleOnClickMovie } = HomeViewModel();

  const selectedData = useMemo(() => {
    switch (category) {
      case "trending":
        return trending.data?.results ?? [];
      case "popular":
        return popular.data?.results ?? [];
      case "topRated":
        return topRated.data?.results ?? [];
      default:
        return genre.data?.results ?? [];
    }
  }, [category, trending.data, popular.data, topRated.data, genre.data]);

  const totalResult = useMemo(() => {
    switch (category) {
      case "trending":
        return trending.data?.total_results ?? 0;
      case "popular":
        return popular.data?.total_results ?? 0;
      case "topRated":
        return topRated.data?.total_results ?? 0;
      default:
        return genre.data?.total_results ?? 0;
    }
  }, [category, trending.data, popular.data, topRated.data, genre.data]);

  const columns: ColumnDef<Result>[] = [
    {
      accessorKey: "backdrop_path",
      header: "โปสเตอร์",
      cell: ({ getValue }) => (
        <img
          src={movieImage(getValue())}
          className="w-30 h-10 md:w-50 md:h-20"
        />
      ),
    },
    {
      accessorKey: "title",
      header: "ชื่อเรื่อง",
      cell: ({ getValue }) => (
        <div className="text-[16px] md:text-[20px] font-semibold text-[#bdbdbd] w-40 xl:w-120">
          {String(getValue())}
        </div>
      ),
    },
    {
      accessorKey: "release_date",
      header: "วันที่ฉาย",
      cell: ({ getValue }) => (
        <div className="font-semibold text-[#A3A3A3] text-[16px] md:text-[18px] w-20 xl:w-40">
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
      cell: ({ getValue }) => (
        <div>
          <span className="text-yellow-300 text-[16px] md:text-[18px] font-semibold w-15 xl:w-25">
            ★
          </span>{" "}
          <span className="font-semibold text-[16px] md:text-[18px]">
            {Number(getValue()).toFixed(1)}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "popularity",
      header: "ความนิยม",
      cell: ({ getValue }) => (
        <span className="font-semibold text-[#A3A3A3] text-[16px] md:text-[18px] w-15 xl:w-25">
          {Math.round(Number(getValue()))}
        </span>
      ),
    },
    {
      accessorKey: "Detail",
      header: "",
      enableSorting: false,
      cell: (cell) => (
        <button
          className="flex justify-center items-center text-center  text-[16px] md:text-[18px] text-[#A3A3A3] cursor-pointer font-medium min-h-20 w-20 xl:w-40"
          onClick={() => {
            handleOnClickMovie(cell.row.original.id);
          }}
        >{`ดูรายละเอียด >`}</button>
      ),
    },
  ];

  const table = useReactTable({
    data: selectedData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    rowCount: totalResult,
    state: { pagination },
    onPaginationChange: setPagination,
  });

  return {
    genreList: genreList.data?.genres ?? [],
    handleCategoryChange,
    table,
    category,
    pagination,
    setPagination,
    totalResult,
    isTopRatedPending: topRated.isPending,
    isPopularPending: popular.isPending,
    isTrendPending: trending.isPending,
    isGenrePending: genre.isPending,
  };
}
