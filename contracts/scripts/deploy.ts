import { writeFileSync, mkdirSync } from "fs";
import { resolve } from "path";
import { ethers, artifacts } from "hardhat";

async function main() {
	const Counter = await ethers.getContractFactory("Counter");
	const counter = await Counter.deploy();
	await counter.waitForDeployment();
	const address = await counter.getAddress();

	console.log("Counter deployed to:", address);

	// Export ABI and address for frontend
	const artifact = await artifacts.readArtifact("Counter");
	const outDir = resolve(process.cwd(), "../frontend/src/contracts");
	mkdirSync(outDir, { recursive: true });

	writeFileSync(
		resolve(outDir, "Counter.json"),
		JSON.stringify({ address, abi: artifact.abi }, null, 2)
	);

	console.log("Wrote frontend artifact to src/contracts/Counter.json");
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});

