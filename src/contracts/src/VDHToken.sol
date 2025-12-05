// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title VDHToken
 * @author VIDDHANA Team
 * @notice The native utility token for the VIDDHANA ecosystem
 * @dev ERC20 token with fixed supply, burn functionality, and emergency pause
 * 
 * Key Features:
 * - Fixed supply of 1 billion tokens minted at deployment
 * - Deflationary through burn mechanism
 * - Emergency pause capability for owner
 * - 18 decimal precision
 */
contract VDHToken is ERC20, ERC20Burnable, ERC20Pausable, Ownable {
    /// @notice Total fixed supply: 1 billion tokens with 18 decimals
    uint256 public constant TOTAL_SUPPLY = 1_000_000_000 * 10**18;

    /// @notice Total amount of tokens burned
    uint256 public totalBurned;

    /// @notice Emitted when tokens are burned
    /// @param burner Address that burned the tokens
    /// @param amount Amount of tokens burned
    event TokensBurned(address indexed burner, uint256 amount);

    /// @notice Emitted when contract is paused
    /// @param by Address that paused the contract
    event EmergencyPaused(address indexed by);

    /// @notice Emitted when contract is unpaused
    /// @param by Address that unpaused the contract
    event EmergencyUnpaused(address indexed by);

    /**
     * @notice Deploys the VDH token and mints the entire supply to the deployer
     * @dev Supply is fixed at deployment and no further minting is possible
     * @param initialOwner Address to receive the initial supply and ownership
     */
    constructor(address initialOwner) 
        ERC20("VIDDHANA", "VDH") 
        Ownable(initialOwner) 
    {
        _mint(initialOwner, TOTAL_SUPPLY);
    }

    /**
     * @notice Returns the number of decimals used for token amounts
     * @return uint8 The number of decimals (18)
     */
    function decimals() public pure override returns (uint8) {
        return 18;
    }

    /**
     * @notice Burns tokens from the caller's balance
     * @dev Updates totalBurned counter and emits TokensBurned event
     * @param amount The amount of tokens to burn
     */
    function burn(uint256 amount) public override {
        super.burn(amount);
        totalBurned += amount;
        emit TokensBurned(msg.sender, amount);
    }

    /**
     * @notice Burns tokens from a specified account (requires allowance)
     * @dev Updates totalBurned counter and emits TokensBurned event
     * @param account The account to burn tokens from
     * @param amount The amount of tokens to burn
     */
    function burnFrom(address account, uint256 amount) public override {
        super.burnFrom(account, amount);
        totalBurned += amount;
        emit TokensBurned(account, amount);
    }

    /**
     * @notice Pauses all token transfers in case of emergency
     * @dev Can only be called by the contract owner
     */
    function pause() external onlyOwner {
        _pause();
        emit EmergencyPaused(msg.sender);
    }

    /**
     * @notice Resumes token transfers after emergency pause
     * @dev Can only be called by the contract owner
     */
    function unpause() external onlyOwner {
        _unpause();
        emit EmergencyUnpaused(msg.sender);
    }

    /**
     * @notice Returns the circulating supply (total supply minus burned tokens)
     * @return uint256 The current circulating supply
     */
    function circulatingSupply() external view returns (uint256) {
        return TOTAL_SUPPLY - totalBurned;
    }

    /**
     * @dev Internal function to update token balances
     * @param from Source address
     * @param to Destination address
     * @param value Amount to transfer
     */
    function _update(
        address from,
        address to,
        uint256 value
    ) internal override(ERC20, ERC20Pausable) {
        super._update(from, to, value);
    }
}
