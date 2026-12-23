import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteDocumentPdfById, downloadDocumentPdfById, generatePdfDocument, getDocumentPdfAll, getDocumentPdfById } from "./http";
import type { BaseResponse } from "@/interfaces/responses/base.res";
import type { PdfGenerateRes } from "@/interfaces/responses/document-pdf.res";
import type { AxiosError } from "axios";
import type { PdfGenerateReq } from "@/interfaces/request/document-pdf.req";

export const useGetDocumentPdfAll = (page: number, limit: number, search?: string, start?: string, end?: string) => {
  return useQuery({
    queryKey: ["document-pdf-all", page, limit, search, start, end],
    queryFn: () => getDocumentPdfAll(page, limit, search, start, end),
    enabled: true,
  });
};

export const useGetDocumentPdfById = (id: string) => {
  return useQuery({
    queryKey: ["document-pdf-by-id", id],
    queryFn: () => getDocumentPdfById(id),
    enabled: !!id,
  });
};

export const useGenerateDocumentPdf = () => {
  return useMutation<
    BaseResponse<PdfGenerateRes>,
    AxiosError<BaseResponse<null>>,
    PdfGenerateReq
  >({
    mutationFn: (formData) => generatePdfDocument(formData),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });
}
export const useDeleteDocumentPdfById = () => {
  return useMutation<
    BaseResponse<PdfGenerateRes>,
    AxiosError<BaseResponse<null>>,
    { id: string }
  >({
    mutationFn: ({ id }) => deleteDocumentPdfById(id),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });
}

export const useDownloadDocumentPdf = () => {
    return useMutation({
        mutationFn: (id: string) => downloadDocumentPdfById(id),
    });
};