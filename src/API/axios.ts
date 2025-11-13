import axios from "axios"

const baseURL = 'https://dummyjson.com'

const axiosInstance = axios.create({
    baseURL: baseURL
})

axiosInstance.interceptors.request.use(
    function (config) {
        const token = localStorage.getItem("token")
        if (token) {
            config.headers['token'] = token
        }
        return config
    }, 
    function (error) {
        console.log(error)
    }
    
)

export default axiosInstance