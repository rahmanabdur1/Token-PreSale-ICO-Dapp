import { BrowserProvider, Contract } from "ethers";
import counter from "../contracts/Counter.json";
export async function connectWallet() {
    if (!window.ethereum) {
        throw new Error("No injected wallet found. Install MetaMask.");
    }
    const provider = new BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    const account = await signer.getAddress();
    const network = await provider.getNetwork();
    return {
        provider,
        signer,
        account,
        chainId: Number(network.chainId),
    };
}
export function getCounterContract(signerOrProvider) {
    const abi = counter.abi;
    const address = counter.address;
    if (!address || address === "0x0000000000000000000000000000000000000000") {
        throw new Error("Counter contract not deployed. Run deployment and refresh.");
    }
    return new Contract(address, abi, signerOrProvider);
}
