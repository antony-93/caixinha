import { DomainError } from "@/domain/errors/DomainError"
import { Money } from "@/domain/object-values/Money"

export type IncomeId = number

type IncomeData = {
    name: string,
    value: Money,
    entryDate: Date,
    id?: IncomeId
}

type IncomeInput = {
    name: string,
    cents: number,
    entryDate: Date
}

export class Income {
    private _id?: IncomeId
    private _name: string
    private _value: Money
    private _entryDate: Date

    constructor({ name, value, entryDate, id }: IncomeData) {
        this._name = name
        this._value = value
        this._entryDate = entryDate

        if (id) this._id = id
    }

    static create(input: IncomeInput) {
        const data = Income.validate(input)

        return new Income(data)
    }

    edit(input: IncomeInput) {
        const { name, value, entryDate } = Income.validate(input)

        this._name = name
        this._value = value
        this._entryDate = entryDate

        return this
    }

    private static validate(input: IncomeInput) {
        const name = input.name.trim()

        if (!name) throw new DomainError("Nome inválido")

        return {
            name,
            value: Money.create(input.cents),
            entryDate: input.entryDate
        }
    }

    get id() {
        if (!this._id) throw new Error("Receita sem id")

        return this._id
    }

    get name() {
        return this._name
    }

    get value() {
        return this._value
    }

    get entryDate() {
        return this._entryDate
    }
}
