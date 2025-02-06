import { provider } from "../blockchain";
import { ethers } from "ethers";
import { useGlobalContext } from "../context"
import { userProvider } from "../service"
import { useEthersSigner } from "../utils/getSigner"
import { config } from "../config";
import { useDisconnect } from "wagmi";


const useUser = () => {
    const { state, update }: any = useGlobalContext();
    const signer = useEthersSigner();
    const { disconnect } = useDisconnect();

    const login = async () => {
        const message = "Hello, Welcome to the world!"
        
        const signature: any = await signer?.signMessage(message)

        if (signature) {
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

    const walletConnectState = async () => {
        if(!!signer){
            update({ isWalletConnected: true })
        }
        else{
            update({ isWalletConnected: false })
        }
    }

    const walletDisconnect = async () => {
        disconnect();
        localStorage.removeItem("signature");
        update({ isWalletConnected: false })
    }






    return {
        signature: state.signature,
        isWalletConnected: state.isWalletConnected,
        userInfo: state.userInfo,

        login,
        getUserInfo,
        updateuserInfo,
        getInitUserInfo,
        walletConnectState,
        walletDisconnect

    }
}

export default useUser