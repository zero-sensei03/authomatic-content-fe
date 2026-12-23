import { DataNotFound } from "@/components/DataNotFound";
import { PageTitle } from "@/components/PageTittle";
import type { PdfGenerateRes } from "@/interfaces/responses/document-pdf.res";
import { decodeAIHtml } from "@/lib/decode-ai-html";
import { useDownloadDocumentPdf, useGetDocumentPdfById } from "@/services/pdf-generation";
import { formatDateTime } from "@/utils/time";
import { addToast, Button, Card, CardBody, Skeleton } from "@heroui/react";
import { BrainCircuit, FileText, Workflow, Goal, Languages, RobotArmIcon, Gem, Download } from "lucide-react";
import { useMemo, useRef } from "react";
import { useParams } from "react-router";

export default function DetailDocument () {
    const { id } = useParams() as { id: string }

    const previewRef = useRef<HTMLIFrameElement>(null);
    const { data: fetchData, isLoading } = useGetDocumentPdfById(id)

    const FETCH_DATA: PdfGenerateRes | null = useMemo(() => {
        return fetchData?.data ?? null
    }, [fetchData])

     const PDF_RESULT = useMemo(() => {
        return FETCH_DATA ? decodeAIHtml(FETCH_DATA.result) : null
    }, [FETCH_DATA]);

    const { mutateAsync: downloadPdf, isPending } = useDownloadDocumentPdf();

    const handleDownload = async (id: string) => {
        try {
            await downloadPdf(id);

            addToast({
                title: "Download started successfully",
                description: "Your PDF document is being downloaded.",
                color: "success",
            });
        } catch (error) {
            addToast({
                title: "Download failed",
                description: error instanceof Error
                    ? error.message
                    : "Unable to download your PDF document.",
                color: "danger",
            });
        }
    };

    return (
        <div className="space-y-6">
            <PageTitle
                title={FETCH_DATA?.topic ?? "Detail PDF Document"}
                subTitle="Manage your document content, customize its layout, and preview the final result before exporting it as a high-quality PDF."
                breadcrumbs={[
                    {
                        key: "pdf-document-generator",
                        title: "PDF Document Generator",
                        href: "/pdf-document-generator",
                    },
                    {
                        key: "detail",
                        title: FETCH_DATA?.topic ?? "detail",
                        href: `/pdf-document-generator/${id}/detail`,
                    },
                ]}
                backUrl="/pdf-document-generator"
            />
            {isLoading ? <WhenLoad /> : FETCH_DATA ? (
                <Card>
                    <CardBody className="p-4 space-y-4">
                        <GenerateCard icon={Gem} title="Topic" value={FETCH_DATA?.topic!} />
                        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-2">
                            <GenerateCard icon={BrainCircuit} title="Provider AI" value={FETCH_DATA?.ai_generate.provider!} />
                            <GenerateCard icon={RobotArmIcon} title="Model AI" value={FETCH_DATA?.ai_generate.model!} />
                            <GenerateCard icon={RobotArmIcon} title="Created At" value={formatDateTime(FETCH_DATA?.ai_generate.created_at!)} />
                            <GenerateCard icon={Workflow} title="Document Type" value={FETCH_DATA?.document_type!} />
                            <GenerateCard icon={Goal} title="Target Audience" value={FETCH_DATA?.target_audience!} />
                            <GenerateCard icon={Languages} title="Language" value={FETCH_DATA?.language!} />
                        </div>
                        <GenerateCard title="Additional Instruction" value={FETCH_DATA?.additional_instruction!} />
                        {PDF_RESULT ? (
                            <>
                                <Button
                                    size="sm"
                                    startContent={<Download size={12} />}
                                    color="primary"
                                    isLoading={isPending}
                                    onPress={() => handleDownload(id)}
                                >Download Document</Button>
                                <iframe
                                    ref={previewRef}
                                    title="Document Preview"
                                    srcDoc={PDF_RESULT}
                                    sandbox="allow-same-origin allow-modals"
                                    style={{
                                        display: "block",
                                        width: "100%",
                                        height: "72vh",
                                        border: "none",
                                        background: "white",
                                    }}
                                />
                            </>
                        ) : (
                            <DataNotFound
                                title="Document for this topic not found"
                            />
                        )}
                    </CardBody>
                </Card>
            ) : <DataNotFound
                title="Data not found"
            />}
        </div>
    )
} 

const WhenLoad = () => {
    return (
        <Card>
            <CardBody className="p-4 space-y-4">
                <Skeleton className="w-full h-16 rounded-md" />
                <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-2">
                    <Skeleton className="w-full h-16 rounded-md" />
                    <Skeleton className="w-full h-16 rounded-md" />
                    <Skeleton className="w-full h-16 rounded-md" />
                    <Skeleton className="w-full h-16 rounded-md" />
                    <Skeleton className="w-full h-16 rounded-md" />
                    <Skeleton className="w-full h-16 rounded-md" />
                </div>
                <Skeleton className="w-full h-16 rounded-md" />
                <Skeleton className="w-full h-80 rounded-md" />
            </CardBody>
        </Card>
    )
}

interface GenerateCardProps {
    title: string;
    value: string;
    icon?: React.ElementType;
}

const GenerateCard = ({
    title,
    value,
    icon: Icon = FileText,
}: GenerateCardProps) => {
    return (
        <Card
            shadow="sm"
            radius="lg"
            className="border border-default-200 bg-content1"
        >
            <CardBody className="flex flex-row items-start gap-4 p-4">
                {/* Icon */}
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                    <Icon className="size-5 text-primary" strokeWidth={1.8} />
                </div>

                {/* Information */}
                <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-medium uppercase tracking-wider text-default-500">
                            {title}
                        </span>
                    </div>

                    <p className="wrap-break-word text-base font-semibold leading-relaxed text-foreground">
                        {value || "Not available"}
                    </p>
                </div>
            </CardBody>
        </Card>
    );
};