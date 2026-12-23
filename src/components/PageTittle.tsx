import { BreadcrumbItem, Breadcrumbs } from "@heroui/react";
import { ArrowBigLeft, Home } from "lucide-react";
import { Link } from "react-router";

interface Breadcrumb {
  key: string;
  title: string;
  href?: string;
}
interface PageTitleProps {
  title: string;
  subTitle?: string;
  breadcrumbs: Breadcrumb[];
  backUrl?: string;
}
export const PageTitle = ({
    title,
    subTitle,
    breadcrumbs,
    backUrl
}: PageTitleProps) => {
    return (
        <div className="space-y-4">
            <Breadcrumbs color="primary" size="sm">
                <BreadcrumbItem href="/">
                    <Home size={12} />
                </BreadcrumbItem>
                {breadcrumbs.map(item => (
                    <BreadcrumbItem key={item.key} href={item.href}>{item.title}</BreadcrumbItem>
                ))}
            </Breadcrumbs>
            {backUrl && (
                <div className="flex">
                    <Link to={backUrl} className="flex items-center gap-2 md:text-sm text-xs px-2.5 py-1 rounded-md border border-gray-400 text-gray-400 font-medium hover:bg-gray-500/60 hover:text-white duration-300">
                        <ArrowBigLeft size={14} /> Back
                    </Link>
                </div>
            )}
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    {title}
                </h1>

                {subTitle && (
                    <p className="md:text-sm text-xs text-muted-foreground">
                        {subTitle}
                    </p>
                )}
            </div>
        </div>
    )
}