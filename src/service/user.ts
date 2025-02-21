import axios from "axios"
import { config } from "../config"

const userProvider = {
    setSignature: async () => {
        const signature = await localStorage.getItem("signature")
        axios.defaults.headers.common['Authorization'] = `Bearer ${signature}`
    },

    login: async (signature: string) => {
        console.log(signature)
        await userProvider.setSignature();
        const response = await axios.post(`${config.serverUrl}/login`, { signature })
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data
    },


    getUserInfo: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/user`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data
    },


    getInitUserInfo: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/user/init`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data
    },  


    updateuserInfo: async (params: User) => {
        await userProvider.setSignature();
        const response = await axios.put(`${config.serverUrl}/user`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data
    }


}

export default userProvider