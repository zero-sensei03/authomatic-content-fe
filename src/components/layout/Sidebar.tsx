import { sidebarMenu } from "@/constants/sidebar"
import { useSidebarStore } from "@/stores/sidebar.store"
import { Button, cn } from "@heroui/react"
import { Sparkle, X } from "lucide-react"
import { useMemo } from "react"
import { Link, useLocation } from "react-router"

export const Sidebar = () => {
    const sidebarOpen = useSidebarStore((state) => state.isOpen)
    const toggleSidebar = useSidebarStore((state) => state.toggleSidebar)

    const location = useLocation()

    const sidebarData = useMemo(() => {
        return sidebarMenu.map(item => {
            item.menu.map(its => {
                if (its.key == "dashboard") {
                    its.isNew = true
                }
            })

            return item
        })
    }, [sidebarMenu])

    return (
        <section
            className={
                cn(
                    "max-w-60 h-screen w-full bg-sidebar border-e border-sidebar-border text-sidebar-foreground fixed left-0 top-0 duration-300 z-40 px-4",
                    {
                        "-translate-x-60 lg:translate-0": !sidebarOpen,
                        "translate-x-0 lg:translate-0": sidebarOpen
                    }
                )
            }
        >
            <aside>
                <div className="h-16 flex justify-between items-center space-x-2 border-b border-sidebar-border">
                    <div className="flex items-center space-x-3">
                        <Sparkle size={20} className="text-primary" />
                        <div className="flex flex-col leading-3">
                            <h1 className="text-base font-extrabold">MF Auto</h1>
                            <p className="text-[10px] italic opacity-80">AI Generation Studio</p>
                        </div>
                    </div>
                    <Button
                        isIconOnly
                        size="sm"
                        color="primary"
                        variant="light"
                        className={
                            cn(
                                "duration-300 lg:hidden"
                            )
                        }
                        onPress={toggleSidebar}
                    >
                        <X />
                    </Button>
                </div>
                <div className="py-4 space-y-2">
                    {sidebarData.map(item => (
                        <div key={item.name}>
                            <div className="mb-2">
                                <h1 className="text-sm font-semibold opacity-80 font-mono uppercase">{item.name}</h1>
                            </div>
                            <div className="space-y-1">
                                {item.menu.map((its) => {
                                    const isActive = (location.pathname == "/" && its.key == "dashboard") || location.pathname.startsWith(`/${its.key}`)
                                    if (its.url) {
                                        return (
                                            <Link
                                                key={its.key}
                                                to={its.url}
                                                className={
                                                    cn(
                                                        "flex items-center space-x-2 group duration-200 py-2 rounded-md text-sm border-sidebar-active-foreground ",
                                                        "hover:bg-sidebar-active hover:text-sidebar-active-foreground hover:px-2 hover:border-s-4 hover:font-medium",
                                                        {
                                                            "bg-sidebar-active text-sidebar-active-foreground px-2 border-s-4 font-medium": isActive
                                                        }
                                                    )
                                                }
                                            >
                                                <its.icon />
                                                <p>{its.title}</p>
                                                {its.isNew && <span className="italic bg-primary text-primary-foreground py-0.5 px-1 rounded-full text-[10px] animate-pulse ease-in-out">New</span>}
                                            </Link>
                                        )
                                    }
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </aside>
        </section>
    )
}