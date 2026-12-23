import { Button, Card, CardBody } from "@heroui/react";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import { useNavigate } from "react-router";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-background px-4 py-10">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-secondary/15 blur-3xl" />
      </div>

      <Card className="relative w-full max-w-lg border border-default-200/70 bg-content1/85 shadow-xl backdrop-blur-xl">
        <CardBody className="flex flex-col items-center px-6 py-10 text-center sm:px-10">

          {/* Icon container */}
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary shadow-inner">
            <SearchX className="h-10 w-10" strokeWidth={1.75} />
          </div>

          {/* Big 404 heading */}
          <h1 className="bg-linear-to-r from-primary to-secondary bg-clip-text text-6xl font-extrabold tracking-tight text-transparent sm:text-7xl">
            404
          </h1>

          <h2 className="mt-3 text-xl font-bold text-foreground sm:text-2xl">
            Page Not Found
          </h2>

          <p className="mt-2 max-w-md text-sm leading-relaxed text-default-500">
            Oops! The page you&apos;re looking for doesn&apos;t exist, has been
            moved, or the link you followed might be broken.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              variant="bordered"
              startContent={<ArrowLeft className="h-4 w-4" />}
              onPress={() => navigate(-1)}
              className="border-default-300 font-medium"
            >
              Go Back
            </Button>
            <Button
              color="primary"
              startContent={<Home className="h-4 w-4" />}
              onPress={() => navigate("/")}
              className="font-medium shadow-md shadow-primary/25"
            >
              Back to Home
            </Button>
          </div>
        </CardBody>
      </Card>
    </main>
  );
}