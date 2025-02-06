import { provider } from "../blockchain";
import { ethers } from "ethers";
import { useGlobalContext } from "../context"
import { userProvider } from "../service"
import { useEthersSigner } from "../utils/getSigner"
import { config } from "../config";

const useUser = () => {
    const { state, update }: any = useGlobalContext();
    const signer = useEthersSigner();

    const login = async () => {
        const message = "Hello, Welcome to the world!"
        
        const signature: any = await signer?.signMessage(message)

        if (signature) {
            update({ isWalletConnected: true })
            localStorage.setItem("signature", signature)
            const result = await userProvider.login(signature)
            update({ userInfo: result.data })
        }
    }

    const getUserInfo = async () => {
        const result = await userProvider.getUserInfo();
        update({ userInfo: result.data })
    }

    const getInitUserInfo = async () => {
        const result = await userProvider.getInitUserInfo();
        update({ userInfo: result.data})
    }

    const updateuserInfo = async (params: User) => {
        const result = await userProvider.updateuserInfo(params);
        update({ userInfo: result.data })
    }

    return {
        signature: state.signature,
        userInfo: state.userInfo,

        login,
        getUserInfo,
        updateuserInfo,
        getInitUserInfo,
    }
}

export default useUser