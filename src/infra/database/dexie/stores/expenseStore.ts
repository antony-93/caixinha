export type ExpenseRow = {
    id: number
    name: string
    cents: number
    dueDate: Date
    categoryId: number
}

export const expenseStore = "++id, dueDate, categoryId"
