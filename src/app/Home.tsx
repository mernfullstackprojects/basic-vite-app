import { useEffect, useState } from "react"
import Layout from "./Layout"
import { testApiFunction } from "../API/apiCall"

const Home = () => {
    type TestResType = {
        status: string,
        method: string,
    } | null
    const [testRes, setTestRes] = useState<TestResType>(null)

    const testAPiCall = async () => {
        const res = await testApiFunction()
        setTestRes(res)
    }

    useEffect(() => {
        testAPiCall()
    }, [])
    return (
        <>
            <Layout>
                Home
                {
                    testRes
                        ? <>
                            <p>{testRes.status}</p>
                            <p>{testRes.method}</p>
                        </>
                        : <>
                            <span className="font-bold">Loading...</span>
                        </>
                }

                <button className="py-4 px-10 bg-amber-500 rounded-4xl" onClick={() => window.location.reload()}>Refresh</button>
            </Layout>
        </>
    )
}

export default Home