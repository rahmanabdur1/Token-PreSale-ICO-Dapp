// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface ERC20 {
    function transfer(address recipient, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    function symbol() external view returns (string memory);
    function totalSupply() external view returns (uint256);
    function name() external view returns (string memory);
}

contract TokenICO {
    address public owner;
    address public tokenAddress;
    uint256 public tokenSalePrice;
    uint256 public soldTokens;

    modifier onlyOwner() {
        require(msg.sender == owner, "Not the contract owner");
        _;
    }

    constructor(address _tokenAddress, uint256 _tokenSalePrice) {
        owner = msg.sender;
        tokenAddress = _tokenAddress;
        tokenSalePrice = _tokenSalePrice;
    }

    function updateToken(address _tokenAddress) public onlyOwner {
        tokenAddress = _tokenAddress;
    }

    function updateTokenSalePrice(uint256 _tokenSalePrice) external onlyOwner {
        tokenSalePrice = _tokenSalePrice;
    }

    function multiply(uint256 a, uint256 b) internal pure returns (uint256 c) {
        c = a * b;
        require(a == 0 || c / b == a, "Multiplication overflow");
    }

    function buyTokens(uint256 _tokenAmount) external payable {
        require(msg.value == multiply(_tokenAmount, tokenSalePrice), "Insufficient ether provided for the token purchase");

        ERC20 token = ERC20(tokenAddress);
        require(_tokenAmount <= token.balanceOf(address(this)), "Not enough tokens available for sale");
        require(token.transfer(msg.sender, _tokenAmount), "Token transfer failed");

        payable(owner).transfer(msg.value);
        soldTokens += _tokenAmount;
    }

    function getTokenDetails()
        public
        view
        returns (
            string memory name,
            string memory symbol,
            uint256 supply,
            uint256 balance,
            uint256 tokenPrice,
            address _tokenAddress
        )
    {
        ERC20 token = ERC20(tokenAddress);

        return (
            token.name(),
            token.symbol(),
            token.totalSupply(),
            token.balanceOf(address(this)),
            tokenSalePrice,
            tokenAddress
        );
    }

    function transferToOwner(uint256 amount) external onlyOwner {
        require(address(this).balance >= amount, "Insufficient ether in contract");
        (bool success, ) = owner.call{value: amount}("");
        require(success, "Transfer failed");
    }

    function transferEther(address payable _receive, uint256 _amount) external onlyOwner {
        require(address(this).balance >= _amount, "Insufficient ether in contract");
        (bool success, ) = _receive.call{value: _amount}("");
        require(success, "Transfer failed");
    }

    function withdrawAllTokens() public onlyOwner {
        ERC20 token = ERC20(tokenAddress);
        uint256 balance = token.balanceOf(address(this));
        require(balance > 0, "No tokens to withdraw");
        require(token.transfer(owner, balance), "Token transfer failed");
    }
}
