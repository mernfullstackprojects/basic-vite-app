import axiosInstance from "./axios"
import endPoints from "./endpoints"

export const testApiFunction = async () => {
    const response = await axiosInstance.get(endPoints.test)
    return response?.data
}

export const allProductsFunction = async () => {
    const res = await axiosInstance.get(endPoints.allProducts)
    return res?.data
}