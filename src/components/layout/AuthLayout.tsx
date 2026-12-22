import { Card, CardBody } from "@heroui/react"
import { Outlet } from "react-router"
import { LazyLoadImage } from "react-lazy-load-image-component";
import AuthBackground from "@/assets/images/auth-background.webp"
import { ThemeSwitcher } from "../ThemeSwitcher";


const AuthLayout = () => {
    return (
        <>
            <div className="p-4 flex items-center justify-center w-full min-h-dvh">
                <Card className="max-w-6xl w-full mx-auto relative">
                    <CardBody className="grid md:grid-cols-[1.5fr_2fr] grid-cols-1 p-0">
                        <div className="md:p-8 p-4">
                            <Outlet />
                        </div>
                        <div className="relative hidden overflow-hidden rounded-xl md:block">
                            <LazyLoadImage
                                src={AuthBackground}
                                alt="Auth background"
                                wrapperClassName="!absolute !inset-0 !h-full !w-full"
                                className="h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-black via-black/65 to-black/20" />
                            <div className="absolute flex flex-col justify-between p-12 bottom-0">
                                <div className="space-y-3">
                                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-white lg:text-4xl">
                                        MF FluxContent
                                    </h1>

                                    <p className="text-sm leading-7 text-white/70 lg:text-base">
                                        AI-powered content automation designed to keep your channels active and consistent.
                                    </p>

                                <div className="h-1 w-16 rounded-full bg-amber-400" />
                            </div>
                            </div>
                        </div>
                    </CardBody>
                    <div className="absolute top-0 right-0 p-1 scale-75">
                        <ThemeSwitcher />
                    </div>
                </Card>
            </div>
        </>
    )
}

export default AuthLayout