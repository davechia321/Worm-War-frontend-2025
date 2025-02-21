import axios from "axios";
import { userProvider } from ".";
import { config } from "../config";

const notificationProvider = {
    getAllNotifications : async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/notification/getAll`)

        if(response.data.status === "failed") {
            throw new Error(response.data.message) 
        }   
        return response.data.data
    }

}

export default notificationProvider