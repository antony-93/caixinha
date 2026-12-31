import { Category, type CategoryId } from "@/domain/entities/Category"
import type { CaixinhaDb } from "../database/dexie/client"
import type { CategoryRow } from "../database/dexie/stores/categoryStore"

export class CategoryRepo {
    private readonly db: CaixinhaDb

    constructor(db: CaixinhaDb) {
        this.db = db
    }

    async findById(id: CategoryId) {
        const row = await this.db.category.get(id)

        return row ? this.toDomain(row) : null
    }

    async list() {
        const rows = await this.db.category.toArray()

        return rows
            .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
            .map((row) => this.toDomain(row))
    }

    async create(category: Category) {
        return this.db.category.add(this.toRow(category))
    }

    async update(category: Category) {
        await this.db.category.update(category.id, this.toRow(category))
    }

    async delete(id: CategoryId) {
        const deletedCount = await this.db.category
            .where("id")
            .equals(id)
            .delete()

        return deletedCount > 0
    }

    private toDomain(row: CategoryRow) {
        return new Category({
            id: row.id,
            name: row.name,
            color: row.color,
            icon: row.icon
        })
    }

    private toRow(category: Category) {
        return {
            name: category.name,
            color: category.color,
            icon: category.icon
        }
    }
}
