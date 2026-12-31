import { CalculateBalanceUseCase } from "@/application/use-cases/calculateBalance"
import { makeExpenseService } from "../expense/makeExpenseService"
import { makeIncomeService } from "../income/makeIncomeService"

export const makeCalculateBalanceUseCase = () => {
    const incomeService = makeIncomeService()
    const expenseService = makeExpenseService()

    return new CalculateBalanceUseCase(incomeService, expenseService)
}
