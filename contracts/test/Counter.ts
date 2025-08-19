import { expect } from "chai";
import { ethers } from "hardhat";

describe("Counter", () => {
	it("increments and decrements", async () => {
		const Counter = await ethers.getContractFactory("Counter");
		const counter = await Counter.deploy();
		await counter.waitForDeployment();

		expect(await counter.get()).to.equal(0n);

		await (await counter.increment()).wait();
		expect(await counter.get()).to.equal(1n);

		await (await counter.decrement()).wait();
		expect(await counter.get()).to.equal(0n);
	});

	it("reverts on underflow", async () => {
		const Counter = await ethers.getContractFactory("Counter");
		const counter = await Counter.deploy();
		await counter.waitForDeployment();

		await expect(counter.decrement()).to.be.revertedWith("Counter: underflow");
	});
});

