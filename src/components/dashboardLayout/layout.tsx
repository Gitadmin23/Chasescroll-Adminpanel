import { Outlet } from "react-router-dom";
import Navbar from "./navbar";
import AppSidebar from "./appSidebar";
import { HeaderLabel } from "../shared";
import { useSearchStore } from "@/helpers/store/useSearchText";
import { useEffect } from "react";


export default function DashboardLayout() {


    const { setSearchText } = useSearchStore((state => state))

    useEffect(() => {
        setSearchText("")
    }, [])

    return (
        <div className=" w-full h-screen overflow-hidden flex flex-col relative  " >
            <div className=" w-full h-full flex flex-col " >
                <Navbar />
            </div>
            <div className=" w-full flex absolute top-[100px] inset-0 " >
                <div className=" w-fit h-full " >
                    <AppSidebar />
                </div>
                <div className=" w-full h-full flex flex-col flex-1 overflow-x-hidden overflow-y-auto bg-[#FAFAFB] px-6 gap-4 pt-4 pb-8 " >
                    <HeaderLabel />
                    <Outlet />
                </div>
            </div>
        </div>
    )
}