import type { EntityTable } from "dexie"
import { expenseStore, type ExpenseRow } from "./expenseStore"

export type Stores = {
    expense: EntityTable<ExpenseRow, "id">
}

export const stores = {
    expense: expenseStore
} satisfies Record<keyof Stores, string>
