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
        const index = state.battle.myCards.findIndex((card: any) => card.id == cardId);
        if (index === -1) {
            return;
        }
        const card: Card = state.battle.myCards[index];
        if (card.owner !== address.address) {
            return;
        }

        const { id, owner, name, imgUrl, level, exp, energy } = card;
        console.log(card);

        const mintCard = {
            id: id,
            owner: owner,
            name: name,
            imgUrl: imgUrl,
            isNFT: true,
            level: level,
            exp: exp,
            energy: energy,
        }

        const tx = await contract.connect(signer).mintCard(mintCard.id, mintCard.owner, mintCard.name, mintCard.imgUrl, mintCard.isNFT, mintCard.level, mintCard.exp, mintCard.energy);
        const receipt = await tx.wait();
        console.log(receipt);

        const result = await contractProvider.makeNFTCard(cardId);
        if (!result) {
            return;
        }
        if (result.status === "failed") {
            alert(result.message);
            return;
        }

        const _battle = result.data;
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
