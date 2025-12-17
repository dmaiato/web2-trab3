import { PrismaClient } from '@prisma/client';
import { CategoryRepository } from '../../domain/repositories/category-repository';

export class PrismaCategoryRepository implements CategoryRepository {
    constructor(private prisma: PrismaClient) {}

    async getAll(): Promise<{ id: string, name: string, slug: string }[]> {
        const categories = await this.prisma.category.findMany({
            select: {
                id: true,
                name: true,
                slug: true
            },
        });
        return categories;
    }
}
