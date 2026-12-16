import { type Genre } from "../../../types/service";
import { flexRender } from "@tanstack/react-table";
import MovieTableViewModel from "./MovieTableViewModel";

export default function MovieTableView() {
  const { genreList, setCatagory, table, category } = MovieTableViewModel();

  return (
    <div className="flex flex-col mx-10 justify-center gap-5">
      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <div className="text-[#A3A3A3] font-semibold text-[18px]">หมวด</div>
          <select
            className="border-[#262626] outline outline-neutral-700 border-r-10 rounded-xl bg-[#262626] py-2 px-4 font-semibold text-[18px]"
            value={category}
            onChange={(e) => setCatagory(e.target.value)}
          >
            <option className="" value={"trending"}>
              Trending
            </option>
            <option className="" value={"popular"}>
              Popular
            </option>
            <option className="" value={"topRated"}>
              Top Rated
            </option>
            {(genreList ?? []).map((g: Genre) => (
              <option key={g.id} className="" value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>
        <div className="text-[#A3A3A3] font-semibold text-[18px]">
          คลิกหัวตารางเพื่อเรียงข้อมูล
        </div>
      </div>
      <table>
        <thead>
          {table.getHeaderGroups().map((headergroup) => (
            <tr key={headergroup.id} className="bg-[#232323]">
              {headergroup.headers.map((header) => (
                <th
                  key={header.id}
                  className={`text-left p-4 text-[18px]`}
                  style={{ width: `${header.getSize()}px` }}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                  {header.column.getCanSort() && (
                    <button onClick={header.column.getToggleSortingHandler()} className="text-[14px] ml-3 cursor-pointer">
                      {header.column.getIsSorted() === "asc"
                      ? "▼"
                      : header.column.getIsSorted() === "desc"
                        ? "▲"
                        : "⇅"}
                    </button>
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <div className="indent-[-9999999px] leading-5">space</div>{" "}
        {/* สร้างพื้นที่ว่าง */}
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-[#1e1e1e]">
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className={`border-b-3 border-b-[#262626] px-3 py-3`}
                  style={{ width: `${cell.column.getSize()}px` }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
