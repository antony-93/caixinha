import { DomainError } from "@/domain/errors/DomainError"
import { Money } from "@/domain/object-values/Money"

export type ExpenseId = number

type ExpenseData = {
    name: string,
    value: Money,
    dueDate: Date,
    id?: ExpenseId
}

type ExpenseInput = {
    name: string,
    cents: number,
    dueDate: Date
}

export class Expense {
    private _id?: ExpenseId
    private _name: string
    private _value: Money
    private _dueDate: Date

    constructor({ name, value, dueDate, id }: ExpenseData) {
        this._name = name
        this._value = value
        this._dueDate = dueDate

        if (id) this._id = id
    }

    static create(input: ExpenseInput) {
        const data = Expense.validate(input)

        return new Expense(data)
    }

    edit(input: ExpenseInput) {
        const { name, value, dueDate } = Expense.validate(input)

        this._name = name
        this._value = value
        this._dueDate = dueDate

        return this
    }

    private static validate(input: ExpenseInput) {
        const name = input.name.trim()

        if (!name) throw new DomainError("Nome inválido")

        return {
            name,
            value: Money.create(input.cents),
            dueDate: input.dueDate
        }
    }

    get id() {
        if (!this._id) throw new Error("Despesa sem id")

        return this._id
    }

    get name() {
        return this._name
    }

    get value() {
        return this._value
    }

    get dueDate() {
        return this._dueDate
    }
}
