import type { PaginationResponse } from "./base.res";

export interface PdfGenerateRes {
    id: string;
    topic: string;
    document_type: string;
    target_audience: string | null;
    result: string | null;
    language: string | null;
    additional_instruction: string | null;
    type_generation: string | null;
    ai_generate: {
        id: string | null;
        provider: string | null;
        model: string | null;
        created_at: string;
        updated_at: string;
    }
}

export interface PdfGenerateListRes {
    items: PdfGenerateRes[];
    pagination: PaginationResponse;
}