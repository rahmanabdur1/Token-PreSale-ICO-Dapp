// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
	uint256 private value;

	event Incremented(address indexed account, uint256 newValue);
	event Decremented(address indexed account, uint256 newValue);

	function get() external view returns (uint256) {
		return value;
	}

	function increment() external {
		unchecked { value += 1; }
		emit Incremented(msg.sender, value);
	}

	function decrement() external {
		require(value > 0, "Counter: underflow");
		unchecked { value -= 1; }
		emit Decremented(msg.sender, value);
	}
}

