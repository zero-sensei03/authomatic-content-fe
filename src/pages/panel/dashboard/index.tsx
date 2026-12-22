import useAuthStore from "@/stores/auth.store";
import { Card, CardBody } from "@heroui/react";
import { Sparkle } from "lucide-react";

export default function Dashboard() {
    const user = useAuthStore((state) => state.user)
    return (
        <>
            <section>
                <Card shadow="sm" radius="sm">
                    <CardBody className="p-8 space-y-2">
                        <h1 className="text-3xl font-bold flex items-center text-wrap gap-2">Welcome back {user?.name} <Sparkle className="text-orange-400" /></h1>
                        <p>Take advantage of multi-modal Authomatic AI to automatically create mass social content, quizzes, articles, and graphics.</p>
                    </CardBody>
                </Card>
            </section>
        </>
    )
}