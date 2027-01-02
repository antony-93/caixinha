import { type DependencyList, useEffect, useState } from "react"

type OkResult<Data> = {
    isLoading: false,
    isError: false,
    data: Data
}

type ErrorResult = {
    isLoading: false,
    isError: true,
    data: null,
}

type PendingResult = {
    isLoading: true
    isError: false
    data: null
}

type Result<Data> = PendingResult | ErrorResult | OkResult<Data>


const resolvePromise = async <Data>(promise: Promise<Data>): Promise<Result<Data>> => {
    try {
        return {
            isError: false,
            isLoading: false,
            data: await promise
        }
    } catch {
        return {
            data: null,
            isError: true,
            isLoading: false
        }
    }
}

export const usePromise = <Data = any>(
    call: () => Promise<Data>, 
    deps: DependencyList = []
) => {
    const [result, setResult] = useState<Result<Data>>({
        isLoading: true,
        isError: false,
        data: null
    })

    useEffect(() => {
        let ignore = false

        resolvePromise(call()).then((next) => {
            if (!ignore) setResult(next)
        })

        return () => {
            ignore = true
        }
    }, deps)

    return result
}