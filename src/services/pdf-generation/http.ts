import type { PdfGenerateReq } from "@/interfaces/request/document-pdf.req"
import type { BaseResponse } from "@/interfaces/responses/base.res"
import type { PdfGenerateListRes, PdfGenerateRes } from "@/interfaces/responses/document-pdf.res"
import { api } from "@/lib/axios"

export const generatePdfDocument = async(payload: PdfGenerateReq): Promise<BaseResponse<PdfGenerateRes>> => {
    const { data } = await api.post(`/document-pdf-generate`, payload)
    return data
}
export const getDocumentPdfAll = async(page: number, limit: number, search?: string, start?: string, end?: string): Promise<BaseResponse<PdfGenerateListRes>> => {
  const query = new URLSearchParams()
  if (page) query.append("page", page.toString())
  if (limit) query.append("limit", limit.toString())
  if (search) query.append("search", search.toString())
  if (start) query.append("dateFrom", start.toString())
  if (end) query.append("dateTo", end.toString())
  const { data } = await api.get(`/document-pdf-generate?${query.toString()}`)
  return data
}

export const getDocumentPdfById = async(id: string): Promise<BaseResponse<PdfGenerateRes>> => {
    const { data } = await api.get(`/document-pdf-generate/${id}`)
    return data
}
export const deleteDocumentPdfById = async(id: string): Promise<BaseResponse<PdfGenerateRes>> => {
    const { data } = await api.delete(`/document-pdf-generate/${id}`)
    return data
}

export const downloadDocumentPdfById = async(id: string) => {
  const { data } = await api.get(
    `/document-pdf-generate/${id}/download`,
    {
      responseType: "blob",
    },
  );

  const blob = new Blob([data], {
    type: "application/pdf",
  });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${id}.pdf`;

  document.body.appendChild(link);
  link.click();

  link.remove();
  window.URL.revokeObjectURL(url);
}