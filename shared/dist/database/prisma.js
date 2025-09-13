"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = exports.getPrisma = void 0;
// Prisma client - only import when needed
let prisma = null;
exports.prisma = prisma;
const getPrisma = () => {
    if (!prisma) {
        try {
            const { PrismaClient } = require('@prisma/client');
            exports.prisma = prisma = new PrismaClient({
                log: ['query', 'info', 'warn', 'error'],
            });
        }
        catch (error) {
            console.warn('Prisma not available:', error.message);
            return null;
        }
    }
    return prisma;
};
exports.getPrisma = getPrisma;
exports.default = prisma;
//# sourceMappingURL=prisma.js.map