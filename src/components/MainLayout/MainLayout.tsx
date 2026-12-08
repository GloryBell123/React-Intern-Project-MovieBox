import { Outlet } from "react-router";
import NavbarView from "./Navbar/NavbarView.tsx";

export default function MainLayout() {  

  return (
        <div className="flex flex-col">
            <div className="w-full">
                <NavbarView />
            </div>
            <div className="">
                <Outlet />
            </div>
        </div>
  )
}