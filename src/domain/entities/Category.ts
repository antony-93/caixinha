import { DomainError } from "@/domain/errors/DomainError"

export type CategoryId = number

type CategoryData = {
    name: string,
    color: string,
    icon: string,
    id?: CategoryId
}

type CategoryInput = {
    name: string,
    color: string,
    icon: string
}

export class Category {
    private _id?: CategoryId
    private _name: string
    private _color: string
    private _icon: string

    constructor({ name, color, icon, id }: CategoryData) {
        this._name = name
        this._color = color
        this._icon = icon

        if (id) this._id = id
    }

    static create(input: CategoryInput) {
        const data = Category.validate(input)

        return new Category(data)
    }

    edit(input: CategoryInput) {
        const { name, color, icon } = Category.validate(input)

        this._name = name
        this._color = color
        this._icon = icon

        return this
    }

    private static validate(input: CategoryInput) {
        const name = input.name.trim()

        if (!name) throw new DomainError("Nome inválido")

        return {
            name,
            color: input.color,
            icon: input.icon
        }
    }

    get id() {
        if (!this._id) throw new Error("Categoria sem id")

        return this._id
    }

    get name() {
        return this._name
    }

    get color() {
        return this._color
    }

    get icon() {
        return this._icon
    }
}
