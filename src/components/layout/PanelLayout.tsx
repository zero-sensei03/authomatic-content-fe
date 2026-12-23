import { Outlet } from "react-router"
import { Sidebar } from "./Sidebar"
import { Navbar } from "./Navbar"
import { cn } from "@heroui/react"
import { useSidebarStore } from "@/stores/sidebar.store"

const PanelLayout = () => {
    const sidebarOpen = useSidebarStore((state) => state.isOpen)
    const toggleSidebar = useSidebarStore((state) => state.toggleSidebar)
    return (
        <div>
            <Sidebar />
            <main className={
                cn(
                    "lg:w-[calc(100%-15rem)] lg:ms-auto",
                    "w-full relative min-h-screen",
                )
            }>
                <div 
                    className={
                        cn("absolute inset-0 backdrop-blur-xs z-30 xl:hidden",
                            {
                                "block": sidebarOpen,
                                "hidden": !sidebarOpen
                            }
                        )
                    }
                    onClick={toggleSidebar}
                />
                <Navbar />
                <div className="sm:pt-24 pt-18 sm:px-8 px-2 sm:pb-8 pb-2">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default PanelLayout