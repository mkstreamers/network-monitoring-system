import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class DiagramStorage {
  static async saveDiagram(userId: string, name: string, content: any) {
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

  static async getDiagram(userId: string, name: string) {
    return prisma.diagram.findUnique({
      where: {
        userId_name: {
          userId,
          name
        }
      }
    });
  }

  static async listDiagrams(userId: string) {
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

  static async deleteDiagram(userId: string, name: string) {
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