export class Money {
    readonly cents: number

    constructor(cents: number) {
        if (!Number.isSafeInteger(cents)) throw new Error("Centavos devem ser um número inteiro")

        this.cents = cents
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
