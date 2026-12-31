import { db } from "@/infra/database/dexie/client"
import { CategoryRepo } from "@/infra/repositories/CategoryRepo"

export const makeCategoryRepo = () => new CategoryRepo(db)
