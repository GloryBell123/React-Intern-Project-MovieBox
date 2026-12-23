import NavbarViewModel from "./NavbarViewModel";
import { Link, useLocation } from "react-router";
import type { ViewMode } from "../../store/reducers/ui/type";

const NavbarView = () => {
  const { viewMode, switchView } = NavbarViewModel();
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";
  const isMyList = pathname === "/MyList";
  const isAddMovie = pathname === "/addMovie";

  return (
    <div className="flex flex-row justify-between items-center bg-[#0b0b0b]">
      {/* Left Side */}
      <div className="flex flex-row items-center p-3 md:p-4 pl-2 md:pl-8 gap-3 sm:gap-15 text-center">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`text-[#e3262f] font-bold text-[16px] sm:text-[26px] md:text-[32px] `}
        >
          MOVIEBOX
        </Link>
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`text-[#a3a3a3] text-[14px] sm:text-[20px] ${isHomePage ? "text-white" : ""}`}
        >
          Homepage
        </Link>
        <Link
          to="/MyList"
          className={`text-[#a3a3a3] text-[14px] sm:text-[20px] ${isMyList ? "text-white" : ""}`}
        >
          My List
        </Link>
        <Link
          to="/addMovie"
          className={`text-[#a3a3a3] text-[14px] sm:text-[20px] ${isAddMovie ? "text-white" : ""}`}
        >
          + เพิ่มหนัง
        </Link>
      </div>

      {/* Right Side */}
      {isHomePage && (
        <div>
          {/* small screen */}
          <div className="md:hidden flex p-2 md:p-4 gap-2 md:gap-5">
            <select
              value={viewMode}
              onChange={(e) => switchView(e.target.value as ViewMode)}
              className="border-2 border-blue-700 focus:border-red-500 focus:outline-none bg-white px-2.5 py-1 rounded text-black text-[12px] sm:text-[18px] cursor-pointer"
            >
              <option value="card"> Card View </option>
              <option value="table"> Table View </option>
            </select>
          </div>

          {/* medium screen +  */}
          <div className="hidden md:flex p-4 gap-2">
            <button
              className={` rounded-xl hover:bg-amber-100  bg-white py-1 p-2 text-black text-[12px] sm:text-[18px] ${viewMode === "card" ? "border-4 border-red-500" : ""}`}
              type="button"
              onClick={() => switchView("card")}
            >
              Card View
            </button>
            <button
              className={` rounded-xl hover:bg-amber-100  bg-white py-1 p-2 text-black text-[12px] sm:text-[18px] ${viewMode === "table" ? "border-4 border-red-500" : ""}`}
              type="button"
              onClick={() => switchView("table")}
            >
              Table View
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavbarView;
