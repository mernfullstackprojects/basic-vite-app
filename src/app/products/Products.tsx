import { useEffect, useState } from "react"
import Layout from "../Layout"
import { allProductsFunction } from "../../API/apiCall"

const ProductsPage = () => {
    type AllProductsResponseType = {
        products: [
            {
                id: number,
                title: string,
                description: string,
                category: string,
                price: number,
                discountPercentage: number,
                rating: number,
                stock: number,
                thumbnail: string,
            }
        ]
    } | null

    const [allProducts, setAllproducts] = useState<AllProductsResponseType>(null)

    const allProductsCall = async () => {
        const res = await allProductsFunction()
        setAllproducts(res)
    }

    useEffect(() => {
        allProductsCall()
    }, [])
    return (
        <>
            <Layout>
                <div className="flex gap-5 flex-wrap justify-center my-10">
                    {
                        allProducts ?
                            allProducts.products.map((item) => {
                                return (
                                    <>
                                        <div className="w-[30%] flex flex-col border-2 ">
                                            <img src={item.thumbnail} alt={`Product ${item.id}`} className="w-[500px]"/>
                                            <p className="font-medium text-center">{item.title}</p>
                                        </div>
                                    </>
                                )
                            }) :
                            <>
                                <p className="font-bold">Loading...</p>
                            </>
                    }
                </div>
            </Layout>
        </>
    )
}

export default ProductsPage