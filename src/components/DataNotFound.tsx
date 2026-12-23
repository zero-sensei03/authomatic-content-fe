
import { FileSearch, RefreshCw } from "lucide-react";

interface DataNotFoundProps {
    title?: string;
    description?: string;
    onRetry?: () => void;
    showRetry?: boolean;
}

export function DataNotFound({
    title = "No Data Found",
    description = "We couldn't find any data to display. Try adjusting your search or check back later.",
    onRetry,
    showRetry = false,
}: DataNotFoundProps) {
    return (
        <div className="flex min-h-80 w-full flex-col items-center justify-center rounded-xl border border-dashed border-red-700 bg-content1 px-6 py-12 text-center">
            {/* Icon */}
            <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-red-700 bg-default-100">
                <FileSearch className="size-8 text-red-700" strokeWidth={1.5} />
            </div>

            {/* Content */}
            <h3 className="text-base font-semibold tracking-tight text-red-700">
                {title}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-red-500">
                {description}
            </p>

            {/* Retry Action */}
            {showRetry && onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                    <RefreshCw className="size-4" />
                    Try Again
                </button>
            )}
        </div>
    );
}
