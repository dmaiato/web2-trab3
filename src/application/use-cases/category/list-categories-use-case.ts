import { CategoryRepository } from "../../../domain/repositories/category-repository";

export class ListCategoriesUseCase {
    constructor(private categoryRepository: CategoryRepository) {}

    async execute(): Promise<{ id: string, name: string, slug: string }[]> { 
        return this.categoryRepository.getAll();
    }
}
