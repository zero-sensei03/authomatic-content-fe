export interface PdfGenerateReq {
    topic: string;
    document_type: string;
    target_audience: string;
    language: string;
    additional_instruction: string;
}