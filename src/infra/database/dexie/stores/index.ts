import type { EntityTable } from "dexie"
import { categoryStore, type CategoryRow } from "./categoryStore"
import { expenseStore, type ExpenseRow } from "./expenseStore"
import { incomeStore, type IncomeRow } from "./incomeStore"

export type Stores = {
    category: EntityTable<CategoryRow, "id">
    expense: EntityTable<ExpenseRow, "id">
    income: EntityTable<IncomeRow, "id">
}

export const stores = {
    category: categoryStore,
    expense: expenseStore,
    income: incomeStore
} satisfies Record<keyof Stores, string>
