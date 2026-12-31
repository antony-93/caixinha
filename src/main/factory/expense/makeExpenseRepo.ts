import { db } from "@/infra/database/dexie/client"
import { ExpenseRepo } from "@/infra/repositories/ExpenseRepo"

export const makeExpenseRepo = () => new ExpenseRepo(db)
