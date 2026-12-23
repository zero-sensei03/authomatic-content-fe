
import { Spinner } from "@heroui/react"
import {
    tableFeatures,
    useTable,
} from "@tanstack/react-table"
import type { ColumnDef, RowData } from "@tanstack/react-table"

export const datatableFeatures = tableFeatures({})

interface DatatableProps<TData extends RowData> {
    data: TData[]
    columns: ColumnDef<typeof datatableFeatures, TData, unknown>[]
    isLoading?: boolean
    isFetching?: boolean
    emptyMessage?: string
}

export function Datatable<TData extends RowData>({
    data,
    columns,
    isLoading = false,
    isFetching = false,
    emptyMessage = "No data found.",
}: DatatableProps<TData>) {
    const table = useTable({
        features: datatableFeatures,
        columns,
        data,
    })

    const columnCount = table.getAllLeafColumns().length

    return (
        <div className="w-full overflow-x-auto rounded-xl border border-sidebar-border relative">
            {isFetching && (
                <div className="w-full h-full flex items-center justify-center absolute bg-black/5 flex-col italic gap-2 text-xs">
                    <Spinner />
                    Loading data...
                </div>
            )}
            <table className="w-full border-collapse text-left bg-surface">
                <thead className="bg-background">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr
                            key={headerGroup.id}
                            className="border-b border-sidebar-border"
                        >
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-sidebar-muted"
                                >
                                    {header.isPlaceholder ? null : (
                                        <table.FlexRender header={header} />
                                    )}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>

                <tbody className="divide-y divide-sidebar-border">
                    {isLoading ? (
                        <tr>
                            <td
                                colSpan={columnCount || 1}
                                className="px-4 py-10 text-center md:text-sm text-xs text-sidebar-muted"
                            >
                                Loading data...
                            </td>
                        </tr>
                    ) : table.getRowModel().rows.length > 0 ? (
                        table.getRowModel().rows.map((row) => (
                            <tr
                                key={row.id}
                                className="transition-colors hover:bg-sidebar-hover/60"
                            >
                                {row.getAllCells().map((cell) => (
                                    <td
                                        key={cell.id}
                                        className="whitespace-nowrap px-4 py-3 md:text-sm text-xs text-sidebar-foreground"
                                    >
                                        <table.FlexRender cell={cell} />
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columnCount || 1}
                                className="px-4 py-10 text-center md:text-sm text-xs text-sidebar-muted"
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
