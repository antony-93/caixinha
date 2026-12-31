import type { EntityTable } from "dexie"
import { categoryStore, type CategoryRow } from "./categoryStore"
import { expenseStore, type ExpenseRow } from "./expenseStore"

export type Stores = {
    category: EntityTable<CategoryRow, "id">
    expense: EntityTable<ExpenseRow, "id">
}

export const stores = {
    category: categoryStore,
    expense: expenseStore
} satisfies Record<keyof Stores, string>
