import { provider } from "../blockchain";
import { ethers } from "ethers";
import { useGlobalContext } from "../context"
import { userProvider } from "../service"
import { useEthersSigner } from "../utils/getSigner"
import { config } from "../config";
import { useDisconnect } from "wagmi";
import { toast } from "react-toastify";



const useUser = () => {
    const { state, update }: any = useGlobalContext();
    const signer = useEthersSigner();
    const { disconnect } = useDisconnect();

    const login = async () => {
        try {
            const message = "Hello, Welcome to the world!"
            const signature: any = await signer?.signMessage(message)

            if (!signature) {
                throw new Error("You can't make signature");
            }
            localStorage.setItem("signature", signature)
            const result = await userProvider.login(signature)
            update({ userInfo: result })

        } catch (error: any) {
            // toast.error("Failed to login");
            toast.error(error.message);

            console.log(error.message);
        }
    }




    const getUserInfo = async () => {
        try {
            const result = await userProvider.getUserInfo();
            update({ userInfo: result })
        } catch (error: any) {
            // toast.error("Failed to get user info");
            toast.error(error.message);

            console.log(error.message);
        }

    }



    const getInitUserInfo = async () => {
        try {
            const result = await userProvider.getInitUserInfo();
            update({ userInfo: result })
        } catch (error: any) {
            // toast.error("Failed to get init user info");
            toast.error(error.message);

            console.log(error.message);
        }

    }



    const updateuserInfo = async (params: User) => {
        try {
            const result = await userProvider.updateuserInfo(params);
            update({ userInfo: result })
        } catch (error: any) {
            // toast.error("Failed to update user info");
            toast.error(error.message);

            console.log(error.message);
        }
    }



    const walletConnectState = async () => {
        if (!!signer) {
            update({ isWalletConnected: true })
        }
        else {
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