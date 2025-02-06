import { useContext, useState } from "react";
import { config } from "../config";
import { provider } from "../blockchain";
import NFTCardABIS from "../blockchain/abis/NFTCard.json";
import { ethers } from "ethers";
import { useEthersSigner } from "../utils/getSigner";
import { useAccount } from "wagmi";
import { GlobalContext } from "../context";
import { contractProvider } from "../service";



const useNFTcard = () => {
    const { state, update }: any = useContext(GlobalContext);

    const signer = useEthersSigner();
    const address = useAccount()
    const contract = new ethers.Contract(config.NFTCardContractAddress, NFTCardABIS.abi, provider);
    // console.log(contract);
    // console.log(signer);
    // console.log(address.address);

    const makeNFTCard = async (cardId: string) => {
        // const card = await getCard(cardId);

        console.log(cardId);
        const index = state.battle.myCards.findIndex((card: any) => card.id == cardId);
        if (index === -1) {
            return;
        }
        const card: Card = state.battle.myCards[index];
        if (card.owner !== address.address) {
            return;
        }

        const result  = await contractProvider.getSignature(cardId);
        if (!result) {
            return;
        }
        console.log(result);

        const signature = result.data;
        console.log(signature, typeof signature, signature.length);
        console.log(card.name);
        


        console.log(contract);
        const tx = await contract.connect(signer).mintCard(card.id, card.name, signature);
        const receipt = await tx.wait();
        console.log(receipt);

        const battle = await contractProvider.makeNFTCard(cardId);
        if (!battle) {
            return;
        }

        if (battle.status === "failed") {
            alert(battle.message);
            return;
        }


        const _battle = battle.data;
        update({ battle : _battle})

    }

    const getNFTCards = async () => {
        const result = await contractProvider.getNFTCards();
        if (!result) {
            return;
        }
        update({ nftCards : result.data})
    }



    return {
        nftCards : state.nftCards,
        makeNFTCard,
        getNFTCards,
    }

}







export default useNFTcard;
