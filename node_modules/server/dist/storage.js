"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiagramStorage = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class DiagramStorage {
    static async saveDiagram(userId, name, content) {
        return prisma.diagram.upsert({
            where: {
                userId_name: {
                    userId,
                    name
                }
            },
            update: {
                content
            },
            create: {
                userId,
                name,
                content
            }
        });
    }
    static async getDiagram(userId, name) {
        return prisma.diagram.findUnique({
            where: {
                userId_name: {
                    userId,
                    name
                }
            }
        });
    }
    static async listDiagrams(userId) {
        return prisma.diagram.findMany({
            where: {
                userId
            },
            select: {
                name: true,
                lastModified: true
            }
        });
    }
    static async deleteDiagram(userId, name) {
        return prisma.diagram.delete({
            where: {
                userId_name: {
                    userId,
                    name
                }
            }
        });
    }
}
exports.DiagramStorage = DiagramStorage;
