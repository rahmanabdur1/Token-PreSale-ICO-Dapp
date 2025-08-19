// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Voting {
    address public owner;

    string[] private proposalDescriptions;
    uint256[] private proposalVoteCounts;
    mapping(uint256 => mapping(address => bool)) private hasAddressVotedOnProposal;

    event ProposalCreated(uint256 indexed proposalId, string description);
    event Voted(uint256 indexed proposalId, address indexed voter);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function createProposal(string memory description) external onlyOwner returns (uint256 proposalId) {
        require(bytes(description).length > 0, "Empty description");
        proposalId = proposalDescriptions.length;
        proposalDescriptions.push(description);
        proposalVoteCounts.push(0);
        emit ProposalCreated(proposalId, description);
    }

    function numProposals() external view returns (uint256) {
        return proposalDescriptions.length;
    }

    function getProposal(uint256 proposalId) external view returns (string memory description, uint256 voteCount) {
        require(proposalId < proposalDescriptions.length, "Invalid id");
        return (proposalDescriptions[proposalId], proposalVoteCounts[proposalId]);
    }

    function vote(uint256 proposalId) external {
        require(proposalId < proposalDescriptions.length, "Invalid id");
        require(!hasAddressVotedOnProposal[proposalId][msg.sender], "Already voted");
        hasAddressVotedOnProposal[proposalId][msg.sender] = true;
        proposalVoteCounts[proposalId] += 1;
        emit Voted(proposalId, msg.sender);
    }
}

