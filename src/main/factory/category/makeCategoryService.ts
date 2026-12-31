import { CategoryService } from "@/application/services/CategoryService"
import { db } from "@/infra/database/dexie/client"
import { CategoryRepo } from "@/infra/repositories/CategoryRepo"

export const makeCategoryService = () => {
    const categoryRepo = new CategoryRepo(db)

    return new CategoryService(categoryRepo)
}
