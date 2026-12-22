import { Navigate, Outlet } from "react-router";
import useAuthStore from "@/stores/auth.store";

export default function AuthMiddleware() {
    const user = useAuthStore((state) => state.user);
    const csrftoken = useAuthStore((state) => state.csrftoken);

    const isAuthenticated = Boolean(user && csrftoken);

    if (!isAuthenticated) {
        return <Navigate to="/auth/sign-in" replace />;
    }

    return <Outlet />;
}