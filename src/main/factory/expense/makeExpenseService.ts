import { ExpenseService } from "@/application/services/ExpenseService"
import { db } from "@/infra/database/dexie/client"
import { ExpenseRepo } from "@/infra/repositories/ExpenseRepo"

export const makeExpenseService = () => {
    const expenseRepo = new ExpenseRepo(db)

    return new ExpenseService(expenseRepo)
}
