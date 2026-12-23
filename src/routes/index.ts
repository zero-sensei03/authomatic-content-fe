import AuthMiddleware from "@/middlewares/auth.middleware";
import { lazy } from "react";
import { createBrowserRouter } from "react-router";

const AuthLayout = lazy(() => import("@/components/layout/AuthLayout"))
const PanelLayout = lazy(() => import("@/components/layout/PanelLayout"))

const NotFound = lazy(() => import("@/pages/NotFound"))

const SignIn = lazy(() => import("@/pages/auth/sign-in"))
const Dashboard = lazy(() => import("@/pages/panel/dashboard"))
const PdfDocGenerator = lazy(() => import("@/pages/panel/pdf-document-generator"))
const CreatePdfDocGenerator = lazy(() => import("@/pages/panel/pdf-document-generator/create"))
const DetailPdfDocGenerator = lazy(() => import("@/pages/panel/pdf-document-generator/detail"))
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
                    { path: "pdf-document-generator", Component: PdfDocGenerator },
                    { path: "pdf-document-generator/create", Component: CreatePdfDocGenerator },
                    { path: "pdf-document-generator/:id/detail", Component: DetailPdfDocGenerator },
                    { path: "content-generator", Component: ContentGenerator }
                ]
            }
        ]
    },
    {
        path: "/*",
        Component: NotFound
    }
])

export default router
