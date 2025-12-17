import { FastifyRequest, FastifyReply } from 'fastify';
import { ListCategoriesUseCase } from '../../../application/use-cases/category/list-categories-use-case';

export class CategoryController {
    constructor(private listCategoriesUseCase: ListCategoriesUseCase) {}

    async listCategories(request: FastifyRequest, reply: FastifyReply) {
        try {
            const categories = await this.listCategoriesUseCase.execute();
            return reply.status(200).send(categories);
        } catch (error) {
            console.error(error);
            return reply.status(500).send({ message: 'Internal server error' });
        }
    }
}