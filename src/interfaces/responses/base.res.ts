export interface BaseResponse<T> {
    success: true;
    message: string;
    data: T
}

export interface PaginationResponse {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}