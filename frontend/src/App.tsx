import { useCallback, useEffect, useMemo, useState } from "react";
import { BrowserProvider } from "ethers";
import { connectWallet, getCounterContract, EthereumState } from "./lib/eth";

export function App() {
  const [eth, setEth] = useState<EthereumState>({ provider: null, signer: null, account: null, chainId: null });
  const [value, setValue] = useState<bigint | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isConnected = !!eth.signer && !!eth.account;

  const loadValue = useCallback(async () => {
    if (!eth.provider) return;
    try {
      const contract = getCounterContract(eth.provider as BrowserProvider);
      const v: bigint = await contract.get();
      setValue(v);
    } catch (e: any) {
      setError(e.message || String(e));
    }
  }, [eth.provider]);

  useEffect(() => {
    loadValue();
  }, [loadValue]);

  const onConnect = useCallback(async () => {
    setError(null);
    try {
      const state = await connectWallet();
      setEth(state);
    } catch (e: any) {
      setError(e.message || String(e));
    }
  }, []);

  const onIncrement = useCallback(async () => {
    if (!eth.signer) return;
    setLoading(true);
    setError(null);
    try {
      const contract = getCounterContract(eth.signer);
      const tx = await contract.increment();
      await tx.wait();
      await loadValue();
    } catch (e: any) {
      setError(e.message || String(e));
    } finally {
      setLoading(false);
    }
  }, [eth.signer, loadValue]);

  const onDecrement = useCallback(async () => {
    if (!eth.signer) return;
    setLoading(true);
    setError(null);
    try {
      const contract = getCounterContract(eth.signer);
      const tx = await contract.decrement();
      await tx.wait();
      await loadValue();
    } catch (e: any) {
      setError(e.message || String(e));
    } finally {
      setLoading(false);
    }
  }, [eth.signer, loadValue]);

  return (
    <div className="container">
      <h1>Counter dApp</h1>
      <p className="muted">Chain ID: {eth.chainId ?? "-"}</p>

      <div className="card" style={{ marginTop: 12 }}>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div className="muted">Account</div>
            <div className="mono">{eth.account ?? "Not connected"}</div>
          </div>
          <div>
            <button onClick={onConnect} disabled={isConnected}>
              {isConnected ? "Connected" : "Connect Wallet"}
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div className="muted">Counter value</div>
            <div className="mono" style={{ fontSize: 28 }}>{value !== null ? value.toString() : "-"}</div>
          </div>
          <div className="row">
            <button onClick={onDecrement} disabled={!isConnected || loading}>-1</button>
            <button onClick={onIncrement} disabled={!isConnected || loading}>+1</button>
          </div>
        </div>
      </div>

      {error && (
        <div className="card" style={{ marginTop: 12, borderColor: "#3b1d1d", background: "#2a1a1a" }}>
          <div className="mono" style={{ color: "#ffb4b4" }}>{error}</div>
        </div>
      )}
    </div>
  );
}

