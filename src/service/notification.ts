import axios from "axios";
import {serverUrl, userProvider} from ".";

const notificationProvider = {
    getAllNotifications : async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/notification/getAll`)

        if(response.data.status === "failed") {
            throw new Error(response.data.message) 
        }   
        return response.data.data
    }

}

export default notificationProvider