import { IncomeService } from "@/application/services/IncomeService"
import { db } from "@/infra/database/dexie/client"
import { IncomeRepo } from "@/infra/repositories/IncomeRepo"

export const makeIncomeService = () => {
    const incomeRepo = new IncomeRepo(db)

    return new IncomeService(incomeRepo)
}
