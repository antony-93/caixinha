import { Category, type CategoryId } from "@/domain/entities/Category"
import type { CategoryRepo } from "@/infra/repositories/CategoryRepo"
import { NotFoundError } from "../errors/NotFoundError"

type CategoryInput = {
    name: string,
    color: string,
    icon: string
}

export class CategoryService {
    private readonly categoryRepo: CategoryRepo

    constructor(categoryRepo: CategoryRepo) {
        this.categoryRepo = categoryRepo
    }

    list() {
        return this.categoryRepo.list()
    }

    async read(id: CategoryId) {
        const category = await this.categoryRepo.findById(id)

        if (!category) throw new NotFoundError("Categoria não encontrada")

        return category
    }

    async create(input: CategoryInput) {
        const category = Category.create(input)

        return this.categoryRepo.create(category)
    }

    async update(id: CategoryId, input: CategoryInput) {
        const category = await this.read(id)

        category.edit(input)

        await this.categoryRepo.update(category)
    }

    async delete(id: CategoryId) {
        const deleted = await this.categoryRepo.delete(id)

        if (!deleted) throw new NotFoundError("Categoria não encontrada")
    }
}
