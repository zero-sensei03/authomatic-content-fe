import AuthMiddleware from "@/middlewares/auth.middleware";
import { lazy } from "react";
import { createBrowserRouter } from "react-router";

const AuthLayout = lazy(() => import("@/components/layout/AuthLayout"))
const PanelLayout = lazy(() => import("@/components/layout/PanelLayout"))
const SignIn = lazy(() => import("@/pages/auth/sign-in"))
const Dashboard = lazy(() => import("@/pages/panel/dashboard"))
const ContentGenerator = lazy(() => import("@/pages/panel/content-generator"))

const router = createBrowserRouter([
    {
        path: "/auth",
        Component: AuthLayout,
        children: [
            { path: "sign-in", Component: SignIn }
        ]
    },
    {
        Component: AuthMiddleware,
        children: [
            {
                path: "/",
                Component: PanelLayout,
                children: [
                    { index: true, Component: Dashboard },
                    { path: "content-generator", Component: ContentGenerator }
                ]
            }
        ]
    }
])

export default router
