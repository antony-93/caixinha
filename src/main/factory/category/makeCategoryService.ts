import { CategoryService } from "@/application/services/CategoryService"
import { makeExpenseRepo } from "../expense/makeExpenseRepo"
import { makeCategoryRepo } from "./makeCategoryRepo"

export const makeCategoryService = () => {
    const categoryRepo = makeCategoryRepo()
    const expenseRepo = makeExpenseRepo()

    return new CategoryService(categoryRepo, expenseRepo)
}
