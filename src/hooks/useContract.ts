import { useContext, useState } from "react";
import { config } from "../config";
import { provider } from "../blockchain";
import NFTCardABIS from "../blockchain/abis/NFTCard.json";
import { ethers } from "ethers";
import { useEthersSigner } from "../utils/getSigner";
import { useAccount } from "wagmi";
import { useGlobalContext } from "../context";
import { contractProvider, singleBattleProvider } from "../service";
import { toast } from "react-toastify";

const useNFTcard = () => {
    const { state, update }: any = useGlobalContext();

    const signer = useEthersSigner();
    const account = useAccount()
    const contract = new ethers.Contract(config.NFTCardContractAddress, NFTCardABIS.abi, provider);

    const makeNFTCard = async (cardId: string) => {
        try {
            console.log(cardId);
            const index = state.battle.myCards.findIndex((card: any) => card.id == cardId);
            if (index === -1) {
                throw new Error("card not exist");
            }
            const card: Card = state.battle.myCards[index];
            if (card.owner !== account.address) {
                throw new Error("card is not owned");
            }
            const signature = await contractProvider.getAdminSignature(cardId);
            console.log(signature)
            const amount = "0.1"

            const tx = await contract.connect(signer).mintCard(cardId, card.name, signature, { value: ethers.utils.parseEther(amount) });
            await tx.wait();

            const battle = await singleBattleProvider.getBattle();
            update({ battle: battle })

            toast.success("mint card success!!!")
        } catch (error: any) {
            // toast.error("Failed to make NFT card");
            toast.error(error.message);
            console.log(error.message);
        }
    }

    const getAdminReward = async () => {
        try {
            if (account.address != process.env.REACT_APP_ADMIN_PUBLIC_KEY) {
                console.log(account.address, process.env.REACT_APP_ADMIN_PUBLIC_KEY)
                throw new Error("You are not admin!")
            }

            const tx = await contract.connect(signer).getAllCost();
            await tx.wait()

            toast.success("Get All NFTCard Cost!!!")

        } catch (error: any) {
            toast.error(error.message);
            console.log(error.message)
        }
    }


    const getNFTCards = async () => {
        try {
            const result = await contractProvider.getNFTCards();
            if (!result) {
                return;
            }
            update({ nftCards: result })
        } catch (error: any) {
            // toast.error("Failed to get NFT cards");
            toast.error(error.message)
            console.log(error.message);
        }

    }

    return {
        nftCards: state.nftCards,
        makeNFTCard,
        getNFTCards,
        getAdminReward,
    }

}







export default useNFTcard;
