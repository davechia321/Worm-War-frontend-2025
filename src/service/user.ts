import axios from "axios"
import { serverUrl } from "./index"

const userProvider = {
    setSignature: async () => {
        const signature = await localStorage.getItem("signature")
        axios.defaults.headers.common['Authorization'] = `Bearer ${signature}`
    },

    login: async (signature: string) => {
        console.log(signature)
        await userProvider.setSignature();
        const response = await axios.post(`${serverUrl}/login`, { signature })
        return response.data
    },

    getUserInfo: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/user`)
        return response.data
    },

    getInitUserInfo: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/user/init`)
        return response.data
    },  

    updateuserInfo: async (params: User) => {
        await userProvider.setSignature();
        const response = await axios.put(`${serverUrl}/user`, params)
        return response.data
    }

}

export default userProvider