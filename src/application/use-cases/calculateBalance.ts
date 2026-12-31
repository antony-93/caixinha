import type { ExpenseService } from "@/application/services/ExpenseService"
import type { IncomeService } from "@/application/services/IncomeService"
import { Money } from "@/domain/object-values/Money"

export class CalculateBalanceUseCase {
    private readonly incomeService: IncomeService
    private readonly expenseService: ExpenseService

    constructor(incomeService: IncomeService, expenseService: ExpenseService) {
        this.incomeService = incomeService
        this.expenseService = expenseService
    }

    async execute(start: Date, end: Date) {
        const [incomes, expenses] = await Promise.all([
            this.incomeService.listByRange(start, end),
            this.expenseService.listByRange(start, end)
        ])

        const incomeCents = this.sumCents(incomes)
        const expenseCents = this.sumCents(expenses)

        return Money.create(incomeCents - expenseCents)
    }

    private sumCents(entries: { value: Money }[]) {
        return entries.reduce((total, entry) => total + entry.value.cents, 0)
    }
}
