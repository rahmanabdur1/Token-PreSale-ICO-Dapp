## Web3 Voting dApp (Blockchain + Frontend only)

This repository contains a fully functional decentralized Voting application consisting of:

- Smart contracts (Solidity) with tests and deployment scripts using Hardhat
- Frontend (Vite + React + TypeScript) to interact with the contracts via MetaMask
- No backend server is included by design

### Features

- Create proposals on-chain (by the contract deployer/owner)
- Wallet-holders can vote once per proposal
- Tally results displayed in the UI

### Prerequisites

- Node.js 18+ and npm
- MetaMask (or any EIP-1193 wallet) in your browser

### Repository layout

- `contracts/`: Hardhat project with Solidity contracts, tests, and deploy scripts
- `frontend/`: Vite + React app that connects to your wallet and the deployed contract

### Quick start (local)

1) Install dependencies

```bash
cd contracts && npm install
cd ../frontend && npm install
```

2) Start a local chain and deploy contracts

```bash
cd contracts
npx hardhat node | cat
# in another shell
cd contracts
npx hardhat run scripts/deploy.ts --network localhost | cat
```

The deploy script will print the `Voting` contract address. Copy it.

3) Configure the frontend

Create `frontend/.env` from the example and set the deployed address:

```bash
cp frontend/.env.example frontend/.env
```

Set in `frontend/.env`:

```
VITE_VOTING_ADDRESS=0x...  # paste the address from deployment output
VITE_CHAIN_ID=31337        # hardhat local chain id
```

4) Run the frontend

```bash
cd frontend
npm run dev -- --host
```

Open the printed URL in your browser, connect MetaMask to the Hardhat local network, and use the app.

### Deploy to Sepolia (testnet)

1) Fund a deployer wallet with test ETH

2) Configure `contracts/.env` (see `.env.example`):

```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
PRIVATE_KEY=0xyour_private_key
ETHERSCAN_API_KEY=optional_for_verification
```

3) Install deps and deploy:

```bash
cd contracts
npm install
npx hardhat run scripts/deploy.ts --network sepolia | cat
```

4) Update `frontend/.env`:

```
VITE_VOTING_ADDRESS=0x... # address from sepolia deployment
VITE_CHAIN_ID=11155111
```

5) Build and serve the frontend:

```bash
cd frontend
npm run build
npm run preview -- --host
```

### Testing contracts

```bash
cd contracts
npm test
```

### Notes on the referenced video

This project implements a clean, production-grade baseline aligned with typical Web3 dApp tutorials: on-chain business logic with a tested Solidity contract, a minimal React UI for wallet connection and contract interaction, and simple deployment flows to local/testnet networks. No backend is included.

### Security & production considerations

- Contracts are kept intentionally simple for demo purposes
- Always audit and fuzz-test before mainnet deployment
- Consider role-based access, pausable patterns, and upgradeability where appropriate

### License

MIT

# How to Build and Deploy Your Token Presale DApp (ICO) in 2024 - 2025

How to Build and Deploy Your Token Presale DApp (ICO) in 2024 - 2025

In this comprehensive tutorial, we'll guide you through the process of building and deploying your very own Token Presale DApp (ICO) in 2024. Whether you're a seasoned developer or new to blockchain, this video covers everything you need to know to get your token presale up and running.

🔍 In This Video:

- Introduction to ICOs and Token Presales - Understand the basics and importance of ICOs and how they help in raising funds for your project.
- Setting Up Your Development Environment - Learn how to prepare your tools and environment for blockchain development.
- Smart Contract Development - Step-by-step guide to writing, deploying, and verifying your ERC-20 token and presale contracts.
- Creating the Frontend DApp - How to build a user-friendly interface for investors to participate in your token presale.
- Integrating MetaMask and Wallets - Ensure seamless integration with MetaMask and other popular wallets.
- Security Best Practices - Tips and best practices to secure your smart contracts and DApp.
- Deploying Your ICO - Final steps to deploy your presale DApp and go live.

## Project Overview

![alt text](https://www.daulathussain.com/wp-content/uploads/2024/05/Build-and-deploy-token-presale-ico-dapp.png)

Kindly follow the following Instructions to run the project in your system and install the necessary requirements

- [Final Source Code](https://www.theblockchaincoders.com/sourceCode/how-to-build-and-deploy-your-token-presale-dapp-(ico)-in-2024-2025)

#### Setup Video

- [Final Code Setup video](https://youtu.be/rtDfE8R9Yxk)

```https://code.visualstudio.com/download
  WATCH: Setup & Demo Of Project
```

#### Install Vs Code Editor

```https://code.visualstudio.com/download
  GET: VsCode Editor
```

#### NodeJs & NPM Version

```https://nodejs.org/en/download
  NodeJs: v18.12.1
  NPM: 8.19.2
```

#### Clone Starter File

```https://github.com/daulathussain/Airdrop-Crypto-Starter-File
  GET: Project Starter File Download
```

All you need to follow the complete project and follow the instructions which are explained in the tutorial by Daulat

## Final Code Instruction

If you download the final source code then you can follow the following instructions to run the Dapp successfully

#### What You Will Get

Once you download the final source code, you will get a ZIP file, then you will have 2 FOLDERS & README file which contain all the instructions to run the project and set video

#### Setup Video

```https://code.visualstudio.com/download
  WATCH: Setup & Demo Of Project
```

#### Final Source Code

```https://www.theblockchaincoders.com/SourceCode
  Download the Final Source Code
```

#### Install Vs Code Editor

```https://code.visualstudio.com/download
  GET: VsCode Editor
```

#### NodeJs & NPM Version

```https://nodejs.org/en/download
  NodeJs: v18.12.1
  NPM: 8.19.2
```

#### Test Faucets

Alchemy will provide you with some free test faucets which you can transfer to your wallet address for deploying the contract

```https://faucet.polygon.technology/
  Get: Free Test Faucets
  URL : https://faucet.polygon.technology/
```

#### RemixID

We are using RemixID for deploying the contract and generation of the ABI in the project, but you can use any other tools like Hardhat, etc.

```https://remix-project.org
  OPEN: RemixID
  URL: https://remix-project.org
```

#### Polygon Mumbai

```https://amoy.polygonscan.com/
  OPEN: Polygon Amoy
  URL: https://amoy.polygonscan.com/
```

## Important Links

- [Get Pro Blockchain Developer Course](https://www.theblockchaincoders.com/pro-nft-marketplace)
- [Support Creator](https://bit.ly/Support-Creator)
- [All Projects Source Code](https://www.theblockchaincoders.com/SourceCode)

## Authors

- [@theblockchaincoders.com](https://www.theblockchaincoders.com/)
- [@consultancy](https://www.theblockchaincoders.com/consultancy)
- [@youtube](https://www.youtube.com/@daulathussain)
