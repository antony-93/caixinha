import { Income, type IncomeId } from "@/domain/entities/Income"
import type { IncomeRepo } from "@/infra/repositories/IncomeRepo"
import { NotFoundError } from "../errors/NotFoundError"

type IncomeInput = {
    name: string,
    cents: number,
    entryDate: Date
}

export class IncomeService {
    private readonly incomeRepo: IncomeRepo

    constructor(incomeRepo: IncomeRepo) {
        this.incomeRepo = incomeRepo
    }

    listByRange(start: Date, end: Date) {
        return this.incomeRepo.listByRange(start, end)
    }

    async read(id: IncomeId) {
        const income = await this.incomeRepo.findById(id)

        if (!income) throw new NotFoundError("Receita não encontrada")

        return income
    }

    async create(input: IncomeInput) {
        const income = Income.create(input)

        return this.incomeRepo.create(income)
    }

    async update(id: IncomeId, input: IncomeInput) {
        const income = await this.read(id)

        income.edit(input)

        await this.incomeRepo.update(income)
    }

    async delete(id: IncomeId) {
        const deleted = await this.incomeRepo.delete(id)

        if (!deleted) throw new NotFoundError("Receita não encontrada")
    }
}
