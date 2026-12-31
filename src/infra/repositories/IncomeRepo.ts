import { Income, type IncomeId } from "@/domain/entities/Income"
import { Money } from "@/domain/object-values/Money"
import type { CaixinhaDb } from "../database/dexie/client"
import type { IncomeRow } from "../database/dexie/stores/incomeStore"

export class IncomeRepo {
    private readonly db: CaixinhaDb

    constructor(db: CaixinhaDb) {
        this.db = db
    }

    async findById(id: IncomeId) {
        const row = await this.db.income.get(id)

        return row ? this.toDomain(row) : null
    }

    async listByRange(start: Date, end: Date) {
        const rows = await this.db.income
            .where("entryDate")
            .between(start, end)
            .toArray()

        return rows.map((row) => this.toDomain(row))
    }

    async create(income: Income) {
        return this.db.income.add(this.toRow(income))
    }

    async update(income: Income) {
        await this.db.income.update(income.id, this.toRow(income))
    }

    async delete(id: IncomeId) {
        const deletedCount = await this.db.income
            .where("id")
            .equals(id)
            .delete()

        return deletedCount > 0
    }

    private toDomain(row: IncomeRow) {
        return new Income({
            id: row.id,
            name: row.name,
            value: new Money(row.cents),
            entryDate: row.entryDate
        })
    }

    private toRow(income: Income) {
        return {
            name: income.name,
            cents: income.value.cents,
            entryDate: income.entryDate
        }
    }
}
