import { type Result, type Genre } from "../../../types/service";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from '@tanstack/react-table';
import HomeViewModel from "../HomeViewModel";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMovies } from "../../../services/Services";
import { type MovieFetch } from "../../../types/service";

const columns: ColumnDef<Result>[] = [
  { accessorKey: 'title', header: 'ชื่อเรื่อง', size: 100},
  { accessorKey: 'release_date', header: 'วันที่ฉาย', size:50 },
  { accessorKey: 'vote_average', header: 'คะแนน', size:50 },
  { accessorKey: 'popularity', header: 'ความนิยม', size:50, cell: ({ getValue }) => Math.round(Number(getValue())), },
];

function useFetchData(movie: MovieFetch, enabled = true) {
  return useQuery({
    queryKey: ["movies", movie],
    queryFn: () => getMovies(movie),
    enabled,
  });}

export default function MovieTableView() {

  const { genreList, trendData, popularData, topRatedData } = HomeViewModel();

  const [category, setCatagory] = useState("trending");
  const [genreListID, setgenreListID] = useState<number>();

  const genre = useFetchData({ category: "genre", genreId: genreListID! }, !!genreListID,);

  const selectedData = useMemo(() => {
    switch (category) {
      case 'trending':
        return trendData ?? [];
      case 'popular':
        return popularData ?? [];
      case 'topRated':
        return topRatedData ?? [];
      default:
        setgenreListID(Number(category))
        return genre.data?.results ?? [];
    }
  }, [category, trendData, popularData, topRatedData, genre.data]);

  const table = useReactTable({
    data: selectedData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="flex flex-col mx-10 justify-center">
      <div>
        <select className="text-white" value={category} onChange={(e) => setCatagory(e.target.value)}>
          <option className="text-black" value={"trending"}>
            Trending
          </option>
          <option className="text-black" value={"popular"}>
            Popular
          </option>
          <option className="text-black" value={"topRated"}>
            Top Rated
          </option>
            {(genreList ?? []).map((g: Genre) => (
              <option key={g.id} className="text-black" value={g.id}>
                {g.name}
              </option>
            ))}
        </select>
      </div>
      <table className={`w-${table.getTotalSize()}`}>
        <thead>
          {table.getHeaderGroups().map((headergroup) =>  (
            <tr key={headergroup.id}>
              {headergroup.headers.map((header) => (
                <th key={header.id} className={`border border-blue-600 text-left p-3 w-${header.getSize()}`}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className={`border border-amber-300 px-3 py-1 w-${cell.column.getSize()}`}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}