import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from "react";
import { connectWallet, getCounterContract } from "./lib/eth";
export function App() {
    const [eth, setEth] = useState({ provider: null, signer: null, account: null, chainId: null });
    const [value, setValue] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const isConnected = !!eth.signer && !!eth.account;
    const loadValue = useCallback(async () => {
        if (!eth.provider)
            return;
        try {
            const contract = getCounterContract(eth.provider);
            const v = await contract.get();
            setValue(v);
        }
        catch (e) {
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
        }
        catch (e) {
            setError(e.message || String(e));
        }
    }, []);
    const onIncrement = useCallback(async () => {
        if (!eth.signer)
            return;
        setLoading(true);
        setError(null);
        try {
            const contract = getCounterContract(eth.signer);
            const tx = await contract.increment();
            await tx.wait();
            await loadValue();
        }
        catch (e) {
            setError(e.message || String(e));
        }
        finally {
            setLoading(false);
        }
    }, [eth.signer, loadValue]);
    const onDecrement = useCallback(async () => {
        if (!eth.signer)
            return;
        setLoading(true);
        setError(null);
        try {
            const contract = getCounterContract(eth.signer);
            const tx = await contract.decrement();
            await tx.wait();
            await loadValue();
        }
        catch (e) {
            setError(e.message || String(e));
        }
        finally {
            setLoading(false);
        }
    }, [eth.signer, loadValue]);
    return (_jsxs("div", { className: "container", children: [_jsx("h1", { children: "Counter dApp" }), _jsxs("p", { className: "muted", children: ["Chain ID: ", eth.chainId ?? "-"] }), _jsx("div", { className: "card", style: { marginTop: 12 }, children: _jsxs("div", { className: "row", style: { justifyContent: "space-between" }, children: [_jsxs("div", { children: [_jsx("div", { className: "muted", children: "Account" }), _jsx("div", { className: "mono", children: eth.account ?? "Not connected" })] }), _jsx("div", { children: _jsx("button", { onClick: onConnect, disabled: isConnected, children: isConnected ? "Connected" : "Connect Wallet" }) })] }) }), _jsx("div", { className: "card", style: { marginTop: 12 }, children: _jsxs("div", { className: "row", style: { justifyContent: "space-between" }, children: [_jsxs("div", { children: [_jsx("div", { className: "muted", children: "Counter value" }), _jsx("div", { className: "mono", style: { fontSize: 28 }, children: value !== null ? value.toString() : "-" })] }), _jsxs("div", { className: "row", children: [_jsx("button", { onClick: onDecrement, disabled: !isConnected || loading, children: "-1" }), _jsx("button", { onClick: onIncrement, disabled: !isConnected || loading, children: "+1" })] })] }) }), error && (_jsx("div", { className: "card", style: { marginTop: 12, borderColor: "#3b1d1d", background: "#2a1a1a" }, children: _jsx("div", { className: "mono", style: { color: "#ffb4b4" }, children: error }) }))] }));
}
