import { Datatable, type datatableFeatures } from "@/components/Datatable";
import ConfirmAlert from "@/components/modals/DeleteModal";
import { PageTitle } from "@/components/PageTittle";
import type { PdfGenerateRes } from "@/interfaces/responses/document-pdf.res";
import { useDeleteDocumentPdfById, useGetDocumentPdfAll } from "@/services/pdf-generation";
import { formatDateTime, getLocalTimeZone } from "@/utils/time";
import { addToast, Button, Card, CardBody, DateRangePicker, Input, Pagination, Select, SelectItem, useDisclosure, type DateValue, type RangeValue } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, PlusSquare, RefreshCcw, Search, Trash } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";


export default function ContentGenerator() {
    const navigate = useNavigate()
    const [selectedId, setSelectedId] = useState<string>("")
    const [limit, setLimit] = useState<number>(10)
    const [page, setPage] = useState<number>(1)
    const [search, setSearch] = useState<string>("")
    const [date, setDate] = useState<RangeValue<DateValue> | null>(null);

    const { data: fetchData, isLoading, isFetching } = useGetDocumentPdfAll(
        page,
        limit,
        search,
        date?.start
            .toDate(getLocalTimeZone())
            .toISOString(),
        date?.end
            .add({ days: 1 })
            .toDate(getLocalTimeZone())
            .toISOString()
    )

    const FETCH_DATA: PdfGenerateRes[] = useMemo(() => {
        return fetchData?.data.items || []
    }, [fetchData])

    const pagination = useMemo(() => {
        return fetchData?.data.pagination
    }, [fetchData])

    const columns: ColumnDef<typeof datatableFeatures, PdfGenerateRes>[] = [
        {
            accessorKey: "topic",
            header: "Topic",
            cell: (info) => info.getValue(),
        },
        {
            id: "provider",
            header: "AI Provider",
            cell: (info) => {
                const aiGenerate = info.row.original.ai_generate
                return aiGenerate.provider
            }
        },
        {
            id: "model",
            header: "AI Model",
            cell: (info) => {
                const aiGenerate = info.row.original.ai_generate
                return aiGenerate.model
            }
        },
        {
            id: "created",
            header: "Created At",
            cell: (info) => {
                const aiGenerate = info.row.original.ai_generate
                return formatDateTime(aiGenerate.created_at)
            }
        },
        {
            id: "actions",
            header: "Aksi",
            cell: (info) => {
                const { id } = info.row.original
                return (
                    <div className="flex items-center">
                        <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            aria-label="See"
                            className="text-blue-600 dark:text-blue-200"
                            onPress={() => navigate(`/pdf-document-generator/${id}/detail`)}
                        >
                            <Eye size={14} />
                        </Button>
                        <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            aria-label="See"
                            className="text-red-600 dark:text-red-200"
                            onPress={() => {
                                setSelectedId(id)
                                onOpen()
                            }}
                        >
                            <Trash size={14} />
                        </Button>
                    </div>
                )
            }
        },
    ];

    const resetData = () => {
        setDate(null)
        setSearch("")
    }

    const { mutateAsync: deleteDocument, isPending } = useDeleteDocumentPdfById()
    const queryClient = useQueryClient()
    const { isOpen, onOpen, onClose } = useDisclosure()
    const handleDelete = async () => {
        if (!selectedId) return;

        try {
            await deleteDocument({ id: selectedId });

            addToast({
                title: "Document deleted successfully",
                color: "success",
            });

            onClose();
            setSelectedId("");

            await queryClient.invalidateQueries({
                queryKey: ["document-pdf-all"],
            });
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "An unexpected error occurred while generating your PDF document.";

            addToast({
                title: "Failed to generate PDF document",
                description: message,
                color: "danger",
            });
        }
    }

    return (
        <div className="space-y-6">
            <ConfirmAlert
                isOpen={isOpen}
                onClose={onClose}
                isLoading={isPending}
                confirmAction={handleDelete}
            />
            <PageTitle
                title="PDF Document Generator"
                subTitle="Create professional PDF documents effortlessly. Generate, customize, and format your content with AI, then export it into high-quality PDF files ready to download and share."
                breadcrumbs={[
                    {
                        key: "pdf-document-generator",
                        title: "PDF Document Generator",
                        href: "/pdf-document-generator",
                    },
                ]}
            />

            <Card>
                <CardBody className="p-4 space-y-4">
                    <div className="flex lg:flex-nowrap flex-wrap items-center justify-between gap-2">
                        <Input
                            aria-label="search"
                            variant="bordered"
                            size="sm"
                            startContent={<Search size={12} />}
                            placeholder="Search here ..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            classNames={{
                                input: "text-xs placeholder:italic"
                            }}
                        />
                        <DateRangePicker
                            aria-label="Date range"
                            size="sm"
                            variant="bordered"
                            value={date}
                            onChange={setDate}
                            classNames={{
                                input: "text-xs"
                            }}
                        />
                        <div className="flex items-center gap-2">
                            <Button
                                size="sm"
                                startContent={<RefreshCcw size={12} />}
                                className="border border-red-600 text-red-600 md:w-24"
                                variant="bordered"
                                onPress={resetData}
                            > 
                                Reset
                            </Button>
                            <Button
                                size="sm"
                                onPress={() => navigate("/pdf-document-generator/create")}
                                startContent={<PlusSquare size={12} />}
                                className="bg-primary text-primary-foreground md:w-32"
                            >
                                Add New
                            </Button>
                        </div>
                    </div>
                    <Datatable
                        columns={columns}
                        data={FETCH_DATA}
                        emptyMessage="No content has been created yet."
                        isLoading={isLoading}
                        isFetching={isFetching}
                    />
                    <div className="flex md:flex-row flex-col gap-2 items-center justify-between">
                        <Select
                            label="Show"
                            selectedKeys={[String(limit)]}
                            placeholder="Select the limit"
                            onChange={(e) => setLimit(Number(e.target.value))}
                            size="sm"
                            variant="bordered"
                            className="w-40 md:block hidden"
                            classNames={{
                                label: "italic -mt-1",
                                value: "text-xs font-medium"
                            }}
                        >
                            <SelectItem key={"5"}>5</SelectItem>
                            <SelectItem key={"10"}>10</SelectItem>
                            <SelectItem key={"20"}>20</SelectItem>
                            <SelectItem key={"50"}>50</SelectItem>
                            <SelectItem key={"100"}>100</SelectItem>
                            <SelectItem key={"500"}>500</SelectItem>
                        </Select>
                        <span className="text-xs">Showing {(page - 1) * limit + 1} to {Math.min(pagination?.total ?? 0, page * limit)} from {pagination?.total} entries</span>
                        {pagination && (
                            <Pagination
                                initialPage={page}
                                total={pagination?.totalPages || 0}
                                onChange={setPage}
                                size="sm"
                                showControls
                            />
                        )}
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
