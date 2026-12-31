import { ExpenseService } from "@/application/services/ExpenseService"
import { makeCategoryRepo } from "../category/makeCategoryRepo"
import { makeExpenseRepo } from "./makeExpenseRepo"

export const makeExpenseService = () => {
    const expenseRepo = makeExpenseRepo()
    const categoryRepo = makeCategoryRepo()

    return new ExpenseService(expenseRepo, categoryRepo)
}
