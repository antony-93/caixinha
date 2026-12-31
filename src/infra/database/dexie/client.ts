import Dexie from "dexie"
import { stores, type Stores } from "./stores"

export type CaixinhaDb = Dexie & Stores

export const db = new Dexie("caixinha") as CaixinhaDb

db.version(1).stores(stores)
