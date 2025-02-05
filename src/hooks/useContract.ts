import { useState } from "react";
import { config } from "../config";
import { provider } from "../blockchain";
import NFTCardABIS from "../blockchain/abis/NFTCard.json";
import { ethers } from "ethers";
import { useEthersSigner } from "../utils/getSigner";



const useNFTcard = () => {
    const signer = useEthersSigner();
    const contract = new ethers.Contract(config.NFTCardContractAddress, NFTCardABIS.abi, provider);


    const makeToNFTCard = async (card: Card) => {
        const { id, owner, name, imgUrl, level, exp, energy } = card;
        const mintCard = {
            id : id,
            owner : owner,
            name : name,
            imgUrl : imgUrl,
            isNFT : true,
            level : level,
            exp : exp,
            energy : energy,
        }
        
        const tx = await contract.connect(signer).mintCard(mintCard.id, mintCard.owner, mintCard.name, mintCard.imgUrl, mintCard.isNFT, mintCard.level, mintCard.exp, mintCard.energy);
        const receipt = await tx.wait();
        console.log(receipt);
    }


    return {
        makeToNFTCard,
    }
}





export default useNFTcard;
