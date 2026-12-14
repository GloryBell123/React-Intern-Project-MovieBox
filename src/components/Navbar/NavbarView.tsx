import NavbarViewModel from "./NavbarViewModel";
import { Link } from "react-router";

const NavbarView = () => {
    const { viewMode, switchView } = NavbarViewModel();
    return (
        <div className="flex flex-row justify-between items-center bg-[#0b0b0b]">
            <div className="flex flex-row items-center p-3 md:p-4 pl-8 gap-4 sm:gap-15">
                <div className=" text-[#e3262f] font-bold text-[16px] sm:text-[24px] md:text-[30px]">
                    MOVIEBOX
                </div>
                <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-[#a3a3a3] text-[14px] sm:text-[20px]">
                    Homepage
                </Link>
                <div className="text-[#a3a3a3] text-[14px] sm:text-[20px]">
                    My List
                </div>
            </div>

            <div className="flex p-3 md:p-4 gap-5">
                <button className={`border-3 border-blue-700 bg-white text-black ${viewMode === "card" ? "border-red-500" : ""}`}
                type="button" onClick={() => switchView("card")}>
                    Card View
                </button>
                <button className={`border-3 border-blue-700 bg-white text-black ${viewMode === "table" ? "border-red-500" : ""}`}
                type="button" onClick={() => switchView("table")}>
                    Table View
                </button>
            </div>
        </div>
        
    )
}

export default NavbarView