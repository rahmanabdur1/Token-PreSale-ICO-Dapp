import { expect } from "chai";
import { ethers } from "hardhat";

describe("Voting", function () {
  it("deploys and allows owner to create a proposal, and users to vote", async function () {
    const [owner, voter] = await ethers.getSigners();
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.connect(owner).deploy();
    await voting.waitForDeployment();

    const tx = await voting.connect(owner).createProposal("Proposal A");
    await tx.wait();

    const count = await voting.numProposals();
    expect(count).to.equal(1n);

    const before = await voting.getProposal(0);
    expect(before[0]).to.equal("Proposal A");
    expect(before[1]).to.equal(0n);

    await voting.connect(voter).vote(0);
    const after = await voting.getProposal(0);
    expect(after[1]).to.equal(1n);
  });

  it("prevents double voting", async function () {
    const [owner, voter] = await ethers.getSigners();
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.connect(owner).deploy();
    await voting.waitForDeployment();

    await voting.connect(owner).createProposal("Only once");
    await voting.connect(voter).vote(0);
    await expect(voting.connect(voter).vote(0)).to.be.revertedWith("Already voted");
  });
});

