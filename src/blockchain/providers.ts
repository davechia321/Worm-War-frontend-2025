import { ethers } from "ethers";

import { config } from "../config";

const supportChainId = config.CHAIN_ID


const RPCS: { [key: number]: string } = {
    8453: "https://base-mainnet.public.blastapi.io",
    84532: "https://sepolia.base.org",
    17000: "https://ethereum-holesky-rpc.publicnode.com"
}

const providers = (chainId: number) => {
    console.log(chainId);
    if (!RPCS[chainId]) {
        throw new Error(`Unsupported chainId: ${chainId}`);
    }
    return new ethers.providers.JsonRpcProvider(RPCS[chainId]);
}

const provider = providers(supportChainId);

export { provider, supportChainId };












