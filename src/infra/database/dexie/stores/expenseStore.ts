export type ExpenseRow = {
    id: number
    name: string
    cents: number
    dueDate: Date
}

export const expenseStore = "++id, dueDate"
