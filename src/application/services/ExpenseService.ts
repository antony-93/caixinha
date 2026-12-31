import { Expense } from "@/domain/entities/Expense"
import type { ExpenseRepo } from "@/infra/repositories/ExpenseRepo"

type ExpenseInput = {
    name: string,
    cents: number,
    dueDate: Date
}

export class ExpenseService {
    private readonly expenseRepo: ExpenseRepo

    constructor(expenseRepo: ExpenseRepo) {
        this.expenseRepo = expenseRepo
    }

    listByRange(start: Date, end: Date) {
        return this.expenseRepo.listByRange(start, end)
    }

    async create(input: ExpenseInput) {
        const expense = Expense.create(input)

        return this.expenseRepo.create(expense)
    }
}
