import { Category, type CategoryId } from "@/domain/entities/Category"
import type { CategoryRepo } from "@/infra/repositories/CategoryRepo"
import type { ExpenseRepo } from "@/infra/repositories/ExpenseRepo"
import { ConflictError } from "../errors/ConflictError"
import { NotFoundError } from "../errors/NotFoundError"

type CategoryInput = {
    name: string,
    color: string,
    icon: string
}

export class CategoryService {
    private readonly categoryRepo: CategoryRepo
    private readonly expenseRepo: ExpenseRepo

    constructor(categoryRepo: CategoryRepo, expenseRepo: ExpenseRepo) {
        this.categoryRepo = categoryRepo
        this.expenseRepo = expenseRepo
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
        await this.ensureHasNoExpenses(id)

        const deleted = await this.categoryRepo.delete(id)

        if (!deleted) throw new NotFoundError("Categoria não encontrada")
    }

    private async ensureHasNoExpenses(id: CategoryId) {
        const expenseCount = await this.expenseRepo.countByCategory(id)

        if (expenseCount > 0) throw new ConflictError("A categoria não pode ser excluída porque possui despesas")
    }
}
