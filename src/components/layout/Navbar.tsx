import { useEffect, useState } from "react"
import {
  Avatar,
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Input,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Badge,
  Divider,
  cn,
} from "@heroui/react"
import {
  Menu,
  Search,
  Bell,
  Plus,
  Command,
  LayoutDashboard,
  Users,
  Settings,
  CreditCard,
  UserRound,
  LogOut,
  ChevronDown,
  Sparkles,
  CheckCheck,
} from "lucide-react"
import { useSidebarStore } from "@/stores/sidebar.store"
import { formatCredit } from "@/utils/formatCredit"
import { ThemeSwitcher } from "../ThemeSwitcher"

const searchItems = [
  { label: "Dashboard", description: "Overview and analytics", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Users", description: "Manage your users", icon: Users, href: "/users" },
  { label: "Credits", description: "Credit usage and balance", icon: CreditCard, href: "/credits" },
  { label: "Settings", description: "Application preferences", icon: Settings, href: "/settings" },
]

const notifications = [
  {
    id: 1,
    title: "Welcome to your workspace",
    description: "Your workspace is ready to use.",
    time: "Just now",
  },
  {
    id: 2,
    title: "Credit balance updated",
    description: "Your credit information is available.",
    time: "10 minutes ago",
  },
]

const myCredit = 2600

export const Navbar = () => {
  const toggleSidebar = useSidebarStore((state) => state.toggleSidebar)

  const [search, setSearch] = useState("")
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(2)

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault()
        setSearchOpen(true)
        document.getElementById("navbar-search")?.focus()
      }

      if (event.key === "Escape") {
        setSearchOpen(false)
        setNotificationOpen(false)
      }
    }

    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [])

  const filteredItems = searchItems.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  )

  const navigateTo = (href: string) => {
    window.location.href = href
    setSearchOpen(false)
  }

  return (
    <header
      className={cn(
        "fixed top-0 right-0 flex h-16 items-center z-30",
        "w-full border-b border-sidebar-border bg-sidebar/95 px-3 backdrop-blur-xl",
        "transition-[width] duration-300 sm:px-5 lg:w-[calc(100%-15rem)]",
        "lg:px-6"
      )}
    >
      {/* Left: sidebar toggle + search */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Button
          isIconOnly
          size="sm"
          variant="light"
          aria-label="Toggle sidebar"
          onPress={toggleSidebar}
          className="shrink-0 text-sidebar-foreground lg:hidden"
        >
          <Menu size={20} />
        </Button>

        {/* Search: desktop only */}
        <div className="relative hidden w-full max-w-md lg:block">
          <Input
            id="navbar-search"
            aria-label="Search workspace"
            placeholder="Search anything..."
            value={search}
            onValueChange={(value) => {
              setSearch(value)
              setSearchOpen(true)
            }}
            onFocus={() => setSearchOpen(true)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && filteredItems[0]) {
                navigateTo(filteredItems[0].href)
              }
            }}
            startContent={
              <Search size={17} className="shrink-0 text-sidebar-muted" />
            }
            endContent={
              <div className="flex items-center gap-1 rounded-md border border-sidebar-border bg-sidebar-hover px-1.5 py-0.5">
                <Command size={11} className="text-sidebar-muted" />
                <span className="text-[10px] text-sidebar-muted">K</span>
              </div>
            }
            radius="lg"
            size="md"
            classNames={{
              inputWrapper: [
                "h-10 min-h-10 border border-sidebar-border",
                "bg-background shadow-none",
                "data-[hover=true]:bg-background",
                "group-data-[focus=true]:bg-background",
                "group-data-[focus=true]:border-primary/50",
              ],
              input: "text-sm placeholder:text-sidebar-muted",
            }}
          />

          {searchOpen && (
            <>
              <button
                type="button"
                aria-label="Close search results"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setSearchOpen(false)}
              />

              <div className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl border border-sidebar-border bg-sidebar p-2 shadow-xl shadow-black/10">
                <div className="px-2 py-2 text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted">
                  Quick navigation
                </div>

                {filteredItems.length > 0 ? (
                  filteredItems.map((item) => {
                    const Icon = item.icon

                    return (
                      <button
                        type="button"
                        key={item.href}
                        onClick={() => navigateTo(item.href)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-sidebar-hover"
                      >
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon size={17} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-sidebar-foreground">
                            {item.label}
                          </p>
                          <p className="truncate text-xs text-sidebar-muted">
                            {item.description}
                          </p>
                        </div>
                      </button>
                    )
                  })
                ) : (
                  <p className="px-3 py-6 text-center text-sm text-sidebar-muted">
                    No results found.
                  </p>
                )}

                <Divider className="my-2 bg-sidebar-border" />

                <p className="px-2 py-1 text-[10px] text-sidebar-muted">
                  Search pages in your workspace
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right: credits, quick action, notifications, profile */}
      <div className="ml-2 flex shrink-0 items-center gap-1.5 sm:gap-2">
        {/* Credits */}
        <div className="items-center gap-2 rounded-xl border border-sidebar-border bg-background px-2 py-1.5 flex sm:pe-2 pe-4">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles size={12} />
          </div>
          <span className="text-sm font-bold font-mono tabular-nums text-sidebar-foreground">
            {formatCredit(myCredit)}
          </span>

          <Button
            isIconOnly
            size="sm"
            variant="light"
            aria-label="Add credits"
            onPress={() => navigateTo("/credits")}
            className="ml-0.5 size-7 min-w-7 text-primary sm:block hidden"
          >
            <Plus size={12} />
          </Button>
        </div>

        {/* Notifications */}
        <Popover
          placement="bottom-end"
          isOpen={notificationOpen}
          onOpenChange={setNotificationOpen}
          offset={12}
        >
          <PopoverTrigger>
            <Button
              isIconOnly
              size="md"
              variant="light"
              aria-label="Notifications"
              className="relative text-sidebar-muted"
            >
              <Badge
                content={unreadCount > 9 ? "9+" : unreadCount}
                color="danger"
                size="sm"
                shape="circle"
                isInvisible={unreadCount === 0}
                placement="top-right"
                classNames={{
                  badge: "border-2 border-sidebar text-[9px]",
                }}
              >
                <Bell size={19} />
              </Badge>
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-[min(340px,calc(100vw-24px))] p-0">
            <div className="w-full">
              <div className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-sidebar-foreground">
                    Notifications
                  </p>
                  <p className="text-xs text-sidebar-muted">
                    You have {unreadCount} unread messages
                  </p>
                </div>

                <Button
                  size="sm"
                  variant="light"
                  isIconOnly
                  aria-label="Mark all as read"
                  onPress={() => setUnreadCount(0)}
                  className="text-sidebar-muted"
                >
                  <CheckCheck size={17} />
                </Button>
              </div>

              <Divider className="bg-sidebar-border" />

              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="flex gap-3 border-b border-sidebar-border px-4 py-3 last:border-b-0 hover:bg-sidebar-hover"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Bell size={16} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-sidebar-foreground">
                      {notification.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-sidebar-muted">
                      {notification.description}
                    </p>
                    <p className="mt-1.5 text-[10px] text-sidebar-muted">
                      {notification.time}
                    </p>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  setUnreadCount(0)
                  setNotificationOpen(false)
                  navigateTo("/notifications")
                }}
                className="w-full px-4 py-3 text-center text-xs font-semibold text-primary hover:bg-sidebar-hover"
              >
                View all notifications
              </button>
            </div>
          </PopoverContent>
        </Popover>

        <div className="mx-1 hidden h-8 w-px bg-sidebar-border sm:block" />

        {/* Profile */}
        <Dropdown placement="bottom-end" offset={12}>
          <DropdownTrigger>
            <Button
              variant="light"
              className="h-11 min-w-0 gap-2 px-1.5 sm:px-2"
              aria-label="Open profile menu"
            >
              <Avatar
                name="Zero Sensei"
                size="sm"
                className="shrink-0 bg-primary/10 font-semibold text-primary"
                fallback={<UserRound size={17} />}
              />

              <div className="hidden min-w-0 flex-col items-start md:flex">
                <span className="max-w-28 truncate text-xs font-semibold text-sidebar-foreground">
                  Zero Sensei
                </span>
                <span className="text-[10px] text-sidebar-muted">
                  Administrator
                </span>
              </div>

              <ChevronDown
                size={14}
                className="hidden text-sidebar-muted md:block"
              />
            </Button>
          </DropdownTrigger>

          <DropdownMenu aria-label="Profile menu">
            <DropdownItem
              key="profile"
              startContent={<UserRound size={16} />}
              onPress={() => navigateTo("/profile")}
            >
              My profile
            </DropdownItem>
            <DropdownItem
              key="settings"
              startContent={<Settings size={16} />}
              onPress={() => navigateTo("/settings")}
            >
              Account settings
            </DropdownItem>
            <DropdownItem
              key="credits"
              startContent={<CreditCard size={16} />}
              onPress={() => navigateTo("/credits")}
            >
              Credit history
            </DropdownItem>
            <DropdownItem
              key="logout"
              color="danger"
              className="text-danger"
              startContent={<LogOut size={16} />}
              onPress={() => {
                // TODO: panggil fungsi logout dari auth store di sini.
              }}
            >
              Sign out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>

        <div className="md:block hidden">
            <ThemeSwitcher />
        </div>
      </div>
    </header>
  )
}