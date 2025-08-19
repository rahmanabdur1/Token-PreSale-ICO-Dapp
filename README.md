# Counter dApp (Frontend + Smart Contracts)

A minimal full-stack Web3 project without a traditional backend. It includes:

- Solidity smart contract (`Counter.sol`) with tests and deploy scripts (Hardhat + TypeScript)
- React + Vite + TypeScript frontend using `ethers` v6
- Local development via Hardhat node; optional Sepolia deployment with env vars

## Prerequisites

- Node.js 18+
- A browser wallet (e.g., MetaMask)

## Project Structure

```
workspace/
  contracts/               # Hardhat project (TypeScript)
    contracts/Counter.sol
    scripts/deploy.ts
    test/Counter.ts
    hardhat.config.ts
    package.json
  frontend/                # Vite + React + TS frontend
    src/
      App.tsx
      main.tsx
      lib/eth.ts
      contracts/Counter.json  # Auto-written by deploy script
      styles.css
    index.html
    package.json
  README.md
```

## Getting Started (Local)

1. Install dependencies

```
# Contracts
cd contracts
npm i

# Frontend
cd ../frontend
npm i
```

2. Run a local Hardhat node

```
cd ../contracts
npm run node
```

3. In a separate terminal, deploy to localhost and export the ABI + address to the frontend

```
cd contracts
npm run deploy:local
```

This writes `frontend/src/contracts/Counter.json` with the deployed address and ABI.

4. Run the frontend

```
cd ../frontend
npm run dev
```

Visit the printed URL (default `http://localhost:5173`). Connect your wallet (make sure it’s pointed to the local network if you want to transact against Hardhat node) and interact with the counter.

## Test the Contracts

```
cd contracts
npm test
```

## Deploy to Sepolia (Optional)

Create a `.env` file in `contracts/`:

```
PRIVATE_KEY=0xYOUR_PRIVATE_KEY
ALCHEMY_API_KEY=YOUR_ALCHEMY_KEY
```

Then deploy:

```
cd contracts
npm run deploy:sepolia
```

The script will re-write `frontend/src/contracts/Counter.json` with the Sepolia address and ABI.

## Notes

- The frontend uses `ethers` v6 and BigInt for on-chain integers; values are converted to string for rendering.
- No backend server is included; the frontend reads/writes directly to the blockchain.
- If MetaMask is not connected to the same network as your contract, transactions will fail or reads won’t work.

## Commands Reference

Contracts (Hardhat):

- `npm run build` — compile contracts
- `npm test` — run tests
- `npm run node` — start local node
- `npm run deploy:local` — deploy to local node and export ABI/address for frontend
- `npm run deploy:sepolia` — deploy to Sepolia (requires `.env`)

Frontend (Vite):

- `npm run dev` — start dev server
- `npm run build` — build for production
- `npm run preview` — preview production build

## Security & Production

This example is educational. Before production:

- Add access controls, ownership, and thorough audits
- Add proper error handling and UX in the frontend
- Configure build/deploy pipelines and environment separation