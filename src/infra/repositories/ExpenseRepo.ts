import type { CategoryId } from "@/domain/entities/Category"
import { Expense } from "@/domain/entities/Expense"
import { Money } from "@/domain/object-values/Money"
import type { CaixinhaDb } from "../database/dexie/client"
import type { ExpenseRow } from "../database/dexie/stores/expenseStore"

export class ExpenseRepo {
    private readonly db: CaixinhaDb

    constructor(db: CaixinhaDb) {
        this.db = db
    }

    async listByRange(start: Date, end: Date) {
        const rows = await this.db.expense
            .where("dueDate")
            .between(start, end)
            .toArray()

        return rows.map((row) => this.toDomain(row))
    }

    async countByCategory(categoryId: CategoryId) {
        return this.db.expense
            .where("categoryId")
            .equals(categoryId)
            .count()
    }

    async create(expense: Expense) {
        return this.db.expense.add(this.toRow(expense))
    }

    private toDomain(row: ExpenseRow) {
        return new Expense({
            id: row.id,
            name: row.name,
            value: new Money(row.cents),
            dueDate: row.dueDate,
            category: row.categoryId
        })
    }

    private toRow(expense: Expense) {
        return {
            name: expense.name,
            cents: expense.value.cents,
            dueDate: expense.dueDate,
            categoryId: expense.category
        }
    }
}
