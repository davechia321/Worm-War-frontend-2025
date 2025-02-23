import axios from "axios"
import { userProvider } from "./index"
import { config } from "../config"

const cardProvider = {
    // getCards: async () => {
    //     await userProvider.setSignature();
    //     const response = await axios.get(`${config.serverUrl}/cards`);
    //     if(response.data.status === "failed") {
    //         throw new Error(response.data.message);
    //     }
    //     return response.data.data
    // },


    getCardImage: async (cardName: string, cardId: string) => {
        console.log(cardName, cardId);
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/card/img/${cardName}/${cardId}`);
        if(response.data.status == "failed"){
            throw new Error("image creater failed");
        }
        return response.data.data

    },
}

export default cardProvider