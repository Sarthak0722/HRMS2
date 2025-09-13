import { ApiResponse, PaginatedResponse } from '../types';
export declare const createApiResponse: <T>(data: T, message?: string) => ApiResponse<T>;
export declare const createErrorResponse: (error: string) => ApiResponse;
export declare const createPaginatedResponse: <T>(data: T[], page: number, limit: number, total: number) => PaginatedResponse<T>;
export declare const validatePagination: (page?: number, limit?: number) => {
    page: number;
    limit: number;
};
export declare const calculateOffset: (page: number, limit: number) => number;
export declare const sleep: (ms: number) => Promise<void>;
export declare const generateId: () => string;
//# sourceMappingURL=index.d.ts.map