export interface CategoryRepository {
    getAll(): Promise<{ id: string, name: string }[]>;
}
