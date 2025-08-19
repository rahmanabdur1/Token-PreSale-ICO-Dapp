import { BrowserProvider, Contract, JsonRpcSigner } from "ethers";
import counter from "../contracts/Counter.json";

export type EthereumState = {
  provider: BrowserProvider | null;
  signer: JsonRpcSigner | null;
  account: string | null;
  chainId: number | null;
};

export async function connectWallet(): Promise<EthereumState> {
  if (!(window as any).ethereum) {
    throw new Error("No injected wallet found. Install MetaMask.");
  }
  const provider = new BrowserProvider((window as any).ethereum);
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

export function getCounterContract(signerOrProvider: BrowserProvider | JsonRpcSigner) {
  const abi = (counter as any).abi;
  const address = (counter as any).address as string;
  if (!address || address === "0x0000000000000000000000000000000000000000") {
    throw new Error("Counter contract not deployed. Run deployment and refresh.");
  }
  return new Contract(address, abi, signerOrProvider as any);
}

