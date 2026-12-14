import { type Result, type Genre } from "../../../types/service";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from '@tanstack/react-table';
import HomeViewModel from "../HomeViewModel";
import { useState } from "react";

const columns: ColumnDef<Result>[] = [
  { accessorKey: 'title', header: 'ชื่อเรื่อง', size: 100},
  { accessorKey: 'release_date', header: 'วันที่ฉาย', size:50 },
  { accessorKey: 'vote_average', header: 'คะแนน', size:50 },
  { accessorKey: 'popularity', header: 'ความนิยม', size:50, cell: ({ getValue }) => Math.round(Number(getValue())), },
];


export default function MovieTableView() {

  const { genreList, movies, trendData, popularData, topRatedData } = HomeViewModel();

  const [category, setCatagory] = useState("");

  const table = useReactTable({
    data: trendData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
  console.log(table.getHeaderGroups())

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
              <option key={g.id} className="text-black" value={g.name}>
                {g.name}
              </option>
            ))}
        </select>
      </div>
      <table className={`w=${table.getTotalSize()}`}>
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