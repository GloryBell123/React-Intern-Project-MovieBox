import NavbarViewModel from "./NavbarViewModel";
import { Link } from "react-router";
import type { ViewMode } from "../../store/reducers/ui/type";
import { ConfigProvider, Segmented } from "antd";

const NavbarView = () => {
  const { viewMode, switchView, isHomePage, isMyList, isAddMovie } =
    NavbarViewModel();

  return (
    <div className="flex flex-row justify-between items-center bg-[#0b0b0b]">
      {/* Left Side */}
      <div className="flex flex-row items-center p-3 md:p-4 pl-2 md:pl-8 gap-3 sm:gap-15 text-center">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`text-[#e3262f] font-bold text-[16px] sm:text-[26px] md:text-[32px] font-[Roboto_Mono] tracking-wider`}
        >
          MOVIEBOX
        </Link>
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`text-[#a3a3a3] text-[14px] sm:text-[20px] ${isHomePage ? "text-white font-semibold" : ""}`}
        >
          หน้าแรก
        </Link>
        <Link
          to="/MyList"
          className={`text-[#a3a3a3] text-[14px] sm:text-[20px] ${isMyList ? "text-white font-semibold" : ""}`}
        >
          My List
        </Link>
        <Link
          to="/addMovie"
          className={`text-[#a3a3a3] text-[14px] sm:text-[20px] ${isAddMovie ? "text-white font-semibold" : ""}`}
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

          {/* medium screen */}
          <div className="hidden md:flex p-4">
            <ConfigProvider
              theme={{
                components: {
                  Segmented: {
                    trackBg: "#1f1f1f",
                    itemSelectedBg: "#ffffff",
                    itemSelectedColor: "#000000",
                    itemColor: "#d4d4d4",
                    itemHoverColor: "#ffffff",
                    borderRadius: 9999,
                  },
                },
              }}
            >
              <Segmented<ViewMode>
                value={viewMode}
                onChange={switchView}
                options={[
                  { label: "การ์ด", value: "card" },
                  { label: "ตาราง", value: "table" },
                ]}
                className="py-1! text-[16px]! font-semibold! [&_.ant-segmented-item]:px-5! [&_.ant-segmented-item]:rounded-full! [&_.ant-segmented-thumb]:rounded-full!"
              />
            </ConfigProvider>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavbarView;
