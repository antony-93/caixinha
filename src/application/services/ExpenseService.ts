import type { CategoryId } from "@/domain/entities/Category"
import { Expense } from "@/domain/entities/Expense"
import type { CategoryRepo } from "@/infra/repositories/CategoryRepo"
import type { ExpenseRepo } from "@/infra/repositories/ExpenseRepo"
import { NotFoundError } from "../errors/NotFoundError"

type ExpenseInput = {
    name: string,
    cents: number,
    dueDate: Date,
    category: CategoryId
}

export class ExpenseService {
    private readonly expenseRepo: ExpenseRepo
    private readonly categoryRepo: CategoryRepo

    constructor(expenseRepo: ExpenseRepo, categoryRepo: CategoryRepo) {
        this.expenseRepo = expenseRepo
        this.categoryRepo = categoryRepo
    }

    listByRange(start: Date, end: Date) {
        return this.expenseRepo.listByRange(start, end)
    }

    async create(input: ExpenseInput) {
        const expense = Expense.create(input)

        await this.ensureCategoryExists(expense.category)

        return this.expenseRepo.create(expense)
    }

    private async ensureCategoryExists(id: CategoryId) {
        const category = await this.categoryRepo.findById(id)

        if (!category) throw new NotFoundError("Categoria não encontrada")
    }
}
