import { Outlet } from "react-router";
import NavbarView from "../Navbar/NavbarView";

export default function MainLayout() {  

  return (
        <div className="flex flex-col">
            <div className="w-full sticky top-0 z-20">
                <NavbarView />
            </div>
            <div className="">
                <Outlet />
            </div>
        </div>
  )
}