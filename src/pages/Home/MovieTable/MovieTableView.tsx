import { type Genre } from "../../../types/service";
import { flexRender } from "@tanstack/react-table";
import MovieTableViewModel from "./MovieTableViewModel";
import { Pagination, ConfigProvider } from "antd";
import type { PaginationProps } from "antd";
import IsLoadingTable from "../../../components/IsLoading/IsLoadingTable";

export default function MovieTableView() {
  const {
    genreList,
    handleCategoryChange,
    table,
    category,
    pagination,
    setPagination,
    totalResult,
    isTopRatedPending,
    isPopularPending,
    isTrendPending,
    isGenrePending,
  } = MovieTableViewModel();

  const onChange: PaginationProps["onChange"] = (page, pageSize) => {
    setPagination({
      pageIndex: page - 1,
      pageSize: pageSize ?? pagination.pageSize,
    });
  };

  // eslint-disable-next-line no-useless-assignment
  let isPending = false;
  switch (category) {
    case "topRated":
      isPending = isTopRatedPending;
      break;
    case "popular":
      isPending = isPopularPending;
      break;
    case "trending":
      isPending = isTrendPending;
      break;
    default:
      // กรณีเลือกเป็นหมวด genre (id ตัวเลข)
      isPending = isGenrePending;
      break;
  }
  if (isPending)
    return (
      <div>
        <IsLoadingTable />
      </div>
    );

  return (
    <div className="flex flex-col mx-4 md:mx-10 justify-center gap-5">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div className="flex gap-3 items-center">
          <div className="text-[#A3A3A3] font-semibold text-[16px] md:text-[18px] whitespace-nowrap">
            หมวด
          </div>
          <select
            className="border-[#262626] outline outline-neutral-700 border-r-10 rounded-xl bg-[#262626] py-2 px-4 font-semibold text-[16px] md:text-[18px]"
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <option value="trending">Trending</option>
            <option value="popular">Popular</option>
            <option value="topRated">Top Rated</option>
            {(genreList ?? []).map((g: Genre) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <div className="text-[#A3A3A3] font-semibold text-[14px] sm:text-[16px] md:text-[18px] whitespace-nowrap">
          คลิกหัวตารางเพื่อเรียงข้อมูล
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-max border-collapse">
          <thead>
            {table.getHeaderGroups().map((headergroup) => (
              <tr key={headergroup.id} className="bg-[#232323]">
                {headergroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="text-left p-2 md:p-4 whitespace-nowrap"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                    {header.column.getCanSort() && (
                      <button
                        onClick={header.column.getToggleSortingHandler()}
                        className="text-[14px] ml-2 md:ml-3 cursor-pointer"
                      >
                        {header.column.getIsSorted() === "asc"
                          ? "▲"
                          : header.column.getIsSorted() === "desc"
                            ? "▼"
                            : "⇅"}
                      </button>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-[#1e1e1e]">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="border-b-3 border-b-[#262626] px-2 md:px-3 py-3"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2 justify-end items-center mb-5">
        {/* ----------- Pagination ----------- */}

        <ConfigProvider
          theme={{
            components: {
              Pagination: {
                itemActiveBg: "red", // Active page background
                itemBg: "white", // Default page item background
                itemSize: 36, // Width and height of page items
                colorPrimaryHover: "white", // Hover color
                borderRadius: 8, // Item corner radius
                itemActiveColor: "white",
              },
            },
          }}
        >
          <Pagination
            current={pagination.pageIndex + 1}
            pageSize={pagination.pageSize}
            onChange={onChange}
            total={totalResult >= 10000 ? 10000 : totalResult}
            showSizeChanger={false}
          />
        </ConfigProvider>
        {/* --------------------------------- */}
      </div>
    </div>
  );
}
