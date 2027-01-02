import { makeCalculateBalanceUseCase } from "@/main/factory/balance/makeCalculateBalanceUseCase"
import { usePromise } from "@/presentation/hooks/usePromise"

export const ResumeView = () => {
    const result = usePromise(() => {
        const start = new Date(2027, 0, 1)
        const end = new Date(2027, 0, 31)

        return makeCalculateBalanceUseCase().execute(start, end)
    });

    if (result.isLoading) return <p>Loading</p>

    if (result.isError) return <p>Error</p>

    return (
        <main>
            <hgroup>
                <h1>Saldo</h1>
                <p>{result.data.format()}</p>
            </hgroup>
        </main>
    )
}