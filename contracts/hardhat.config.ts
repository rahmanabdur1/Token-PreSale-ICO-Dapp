import { config as loadEnv } from "dotenv";
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

loadEnv();

const PRIVATE_KEY = process.env.PRIVATE_KEY || "";
const ALCHEMY_API_KEY = process.env.ALCHEMY_API_KEY || "";

const networks: HardhatUserConfig["networks"] = {
	// Local Hardhat network
	localhost: {
		url: "http://127.0.0.1:8545",
	},
};

if (PRIVATE_KEY && ALCHEMY_API_KEY) {
	Object.assign(networks!, {
		sepolia: {
			url: `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`,
			accounts: [PRIVATE_KEY],
		},
	});
}

const config: HardhatUserConfig = {
	solidity: {
		version: "0.8.24",
		settings: {
			optimizer: {
				enabled: true,
				runs: 200,
			},
		},
	},
	networks,
	paths: {
		artifacts: "./artifacts",
		sources: "./contracts",
		tests: "./test",
		scripts: "./scripts",
	},
	mocha: {
		timeout: 60_000,
	},
};

export default config;

