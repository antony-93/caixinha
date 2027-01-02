import { DomainError } from "@/domain/errors/DomainError"

export class Money {
    readonly cents: number

    constructor(cents: number) {
        this.cents = cents
    }

    static create(cents: number) {
        if (!Number.isSafeInteger(cents)) throw new DomainError("Valor inválido")

        return new Money(cents)
    }

    toDecimal() {
        return this.cents / 100
    }

    format() {
        return this.toDecimal().toLocaleString(
            "pt-BR",
            {
                style: "currency",
                currency: "BRL"
            }
        )
    }
}
