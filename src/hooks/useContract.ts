import { useState } from "react";
import { config } from "../config";
import { provider } from "../blockchain";
import NFTCardABIS from "../blockchain/abis/NFTCard.json";
import { ethers } from "ethers";
import { useEthersSigner } from "../utils/getSigner";
import { useAccount } from "wagmi";



const useNFTcard = () => {
    const signer = useEthersSigner();
    const address = useAccount()
    const contract = new ethers.Contract(config.NFTCardContractAddress, NFTCardABIS.abi, provider);
    // console.log(contract);
    // console.log(signer);
    // console.log(address.address);

    const makeToNFTCard = async (card: Card) => {
        const { id, owner, name, imgUrl, level, exp, energy } = card;
        console.log(card);
        const mintCard = {
            id : id,
            owner : address.address,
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
