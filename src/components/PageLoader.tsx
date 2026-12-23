
import { useEffect, useState } from "react";
import { Progress, Spinner } from "@heroui/react";
import { Sparkles } from "lucide-react";

interface PageLoaderProps {
  isLoading?: boolean;
  title?: string;
  subtitle?: string;
  steps?: string[];
  showProgress?: boolean;
}

const DEFAULT_STEPS = [
  "Initializing application...",
  "Loading required resources...",
  "Synchronizing application data...",
  "Preparing your workspace...",
  "Almost ready...",
];

export function PageLoader({
  isLoading = true,
  title = "Preparing Your Workspace",
  subtitle = "Please wait while we get everything ready for you.",
  steps = DEFAULT_STEPS,
  showProgress = true,
}: PageLoaderProps) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!isLoading || steps.length <= 1) return;

    setStepIndex(0);

    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % steps.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, [isLoading, steps]);

  if (!isLoading) return null;

  const progressValue =
    steps.length > 0
      ? Math.min(
          92,
          Math.round(((stepIndex + 1) / steps.length) * 85),
        )
      : 45;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 px-4 backdrop-blur-md transition-opacity duration-300"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl motion-safe:animate-pulse" />

        <div className="absolute bottom-10 right-1/4 h-64 w-64 rounded-full bg-secondary/15 blur-3xl" />
      </div>

      {/* Main loader card */}
      <div className="relative w-full max-w-md rounded-2xl border border-default-200/70 bg-content1/90 p-7 shadow-xl backdrop-blur-xl">
        <div className="flex flex-col items-center text-center">

          {/* Spinner and brand icon */}
          <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10">
            <Spinner
              size="lg"
              color="primary"
              classNames={{
                wrapper: "h-12 w-12",
              }}
            />

            <span className="pointer-events-none absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
          </div>

          {/* Loading title */}
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h2>

          {/* Loading subtitle */}
          <p className="mt-1.5 text-sm leading-relaxed text-default-500">
            {subtitle}
          </p>

          {/* Dynamic status text */}
          {steps.length > 0 && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-default-200 bg-default-100/70 px-3.5 py-1.5 text-xs font-medium text-default-600">
              <span className="h-2 w-2 rounded-full bg-success motion-safe:animate-ping" />

              <span>
                {steps[stepIndex % steps.length]}
              </span>
            </div>
          )}

          {/* Loading progress */}
          {showProgress && (
            <div className="mt-5 w-full">
              <Progress
                size="sm"
                radius="full"
                color="primary"
                value={progressValue}
                aria-label="Page loading progress"
                classNames={{
                  track: "bg-default-200/70",
                }}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
