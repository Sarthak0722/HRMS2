"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateId = exports.sleep = exports.calculateOffset = exports.validatePagination = exports.createPaginatedResponse = exports.createErrorResponse = exports.createApiResponse = void 0;
const createApiResponse = (data, message) => ({
    success: true,
    data,
    message
});
exports.createApiResponse = createApiResponse;
const createErrorResponse = (error) => ({
    success: false,
    error
});
exports.createErrorResponse = createErrorResponse;
const createPaginatedResponse = (data, page, limit, total) => ({
    success: true,
    data,
    pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
    }
});
exports.createPaginatedResponse = createPaginatedResponse;
const validatePagination = (page, limit) => {
    const validPage = Math.max(1, page || 1);
    const validLimit = Math.min(100, Math.max(1, limit || 10));
    return { page: validPage, limit: validLimit };
};
exports.validatePagination = validatePagination;
const calculateOffset = (page, limit) => {
    return (page - 1) * limit;
};
exports.calculateOffset = calculateOffset;
const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};
exports.sleep = sleep;
const generateId = () => {
    return Math.random().toString(36).substr(2, 9);
};
exports.generateId = generateId;
//# sourceMappingURL=index.js.map