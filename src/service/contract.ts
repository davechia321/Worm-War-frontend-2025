import { config } from "../config";
import { userProvider } from ".";
import axios from "axios";


const contractProvider = {

    getNFTCards: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/contract/getNFTCards`);
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data
    },  





    // makeNFTCard: async (cardId: string) => {

    //     await userProvider.setSignature();
    //     const response = await axios.post(`${serverUrl}/contract/makeNFTCard`, { cardId });
    //     if(response.data.status === "failed") {
    //         throw new Error(response.data.message);
    //     }
    //     return response.data.data;
    // },


    getAdminSignature: async (cardId: string) => {
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/contract/getSignature/${cardId}`);
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    }





}



export default contractProvider;