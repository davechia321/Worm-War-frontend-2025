import { ethers } from "ethers";
// import { Provider, setMulticallAddress } from "ethers-multicall";

import addresses from "./abis/addresses.json";
import NFTCard from "./abis/NFTCard.json";


import { provider } from "./providers";

const NFTCardContract = new ethers.Contract(addresses.NFTCardContractAddress, NFTCard.abi, provider);

export {
    provider,
    NFTCardContract
}




