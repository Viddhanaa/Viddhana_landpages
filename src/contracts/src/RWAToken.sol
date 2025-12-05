// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title RWAToken
 * @author VIDDHANA Team
 * @notice ERC20 token representing a Real World Asset on the VIDDHANA platform
 * @dev Features yield distribution, KYC-based transfer restrictions, and DePIN verification
 * 
 * Key Features:
 * - Yield distribution to token holders
 * - Transfer restrictions based on KYC tier
 * - Oracle price integration
 * - DePIN verification status tracking
 */
contract RWAToken is ERC20, ERC20Pausable, Ownable, ReentrancyGuard {
    /// @notice Unique identifier for the underlying asset
    bytes32 public immutable assetId;

    /// @notice Address of the asset custodian
    address public custodian;

    /// @notice IPFS hash or URL of legal documentation
    string public legalDocHash;

    /// @notice Compliance module for KYC checks
    address public complianceModule;

    /// @notice Oracle module for price feeds
    address public oracleModule;

    /// @notice DePIN verification status
    bool public depinVerified;

    /// @notice Last DePIN verification timestamp
    uint256 public lastDepinVerification;

    /// @notice Minimum KYC tier required for transfers
    uint8 public requiredKycTier;

    /// @notice Total yield distributed to date
    uint256 public totalYieldDistributed;

    /// @notice Accumulated yield per token (scaled by 1e18)
    uint256 public accumulatedYieldPerToken;

    /// @notice Last claimed yield per token for each holder
    mapping(address => uint256) public lastClaimedYieldPerToken;

    /// @notice Unclaimed yield for each holder
    mapping(address => uint256) public unclaimedYield;

    /// @notice Snapshot of balance at last yield claim
    mapping(address => uint256) public lastBalanceSnapshot;

    /// @notice Emitted when yield is distributed
    event YieldDistributed(uint256 amount, uint256 timestamp);

    /// @notice Emitted when yield is claimed
    event YieldClaimed(address indexed holder, uint256 amount);

    /// @notice Emitted when custodian is updated
    event CustodianUpdated(address indexed oldCustodian, address indexed newCustodian);

    /// @notice Emitted when DePIN verification status changes
    event DepinVerificationUpdated(bool verified, uint256 timestamp);

    /// @notice Emitted when compliance module is updated
    event ComplianceModuleUpdated(address indexed oldModule, address indexed newModule);

    /// @notice Emitted when oracle module is updated
    event OracleModuleUpdated(address indexed oldModule, address indexed newModule);

    /// @notice Emitted when required KYC tier is updated
    event RequiredKycTierUpdated(uint8 oldTier, uint8 newTier);

    /// @notice Error when transfer is not allowed by compliance
    error TransferNotAllowed();

    /// @notice Error when caller is not the custodian
    error NotCustodian();

    /// @notice Error when address is zero
    error ZeroAddress();

    /// @notice Error when amount is zero
    error ZeroAmount();

    /// @notice Modifier to restrict functions to custodian
    modifier onlyCustodian() {
        if (msg.sender != custodian) revert NotCustodian();
        _;
    }

    /**
     * @notice Deploys a new RWA token
     * @param name_ Token name
     * @param symbol_ Token symbol
     * @param totalSupply_ Total supply to mint
     * @param assetId_ Unique asset identifier
     * @param custodian_ Address of the asset custodian
     * @param legalDocHash_ Hash/URL of legal documentation
     * @param owner_ Contract owner address
     */
    constructor(
        string memory name_,
        string memory symbol_,
        uint256 totalSupply_,
        bytes32 assetId_,
        address custodian_,
        string memory legalDocHash_,
        address owner_
    ) ERC20(name_, symbol_) Ownable(owner_) {
        if (custodian_ == address(0)) revert ZeroAddress();
        
        assetId = assetId_;
        custodian = custodian_;
        legalDocHash = legalDocHash_;
        requiredKycTier = 1; // Default to basic KYC

        _mint(custodian_, totalSupply_);
    }

    /**
     * @notice Distributes yield to all token holders proportionally
     * @dev Yield is added to accumulatedYieldPerToken for lazy claiming
     */
    function distributeYield() external payable nonReentrant {
        if (msg.value == 0) revert ZeroAmount();
        if (totalSupply() == 0) revert ZeroAmount();

        accumulatedYieldPerToken += (msg.value * 1e18) / totalSupply();
        totalYieldDistributed += msg.value;

        emit YieldDistributed(msg.value, block.timestamp);
    }

    /**
     * @notice Claims accumulated yield for the caller
     * @return amount The amount of yield claimed
     */
    function claimYield() external nonReentrant returns (uint256 amount) {
        _updateYield(msg.sender);
        amount = unclaimedYield[msg.sender];
        
        if (amount > 0) {
            unclaimedYield[msg.sender] = 0;
            (bool success, ) = msg.sender.call{value: amount}("");
            require(success, "Yield transfer failed");
            emit YieldClaimed(msg.sender, amount);
        }
    }

    /**
     * @notice Gets the pending yield for a holder
     * @param holder Address of the token holder
     * @return pending The amount of unclaimed yield
     */
    function pendingYield(address holder) external view returns (uint256 pending) {
        uint256 accYieldPerToken = accumulatedYieldPerToken;
        uint256 lastClaimed = lastClaimedYieldPerToken[holder];
        uint256 balance = balanceOf(holder);
        
        pending = unclaimedYield[holder] + 
                  (balance * (accYieldPerToken - lastClaimed)) / 1e18;
    }

    /**
     * @notice Gets the current asset price from oracle
     * @return price The current price (0 if oracle not set)
     */
    function getAssetPrice() external view returns (uint256 price) {
        if (oracleModule == address(0)) return 0;
        
        // Interface call to oracle module
        (bool success, bytes memory data) = oracleModule.staticcall(
            abi.encodeWithSignature("getPrice(bytes32)", assetId)
        );
        
        if (success && data.length >= 32) {
            price = abi.decode(data, (uint256));
        }
    }

    /**
     * @notice Updates the custodian address
     * @param newCustodian New custodian address
     */
    function updateCustodian(address newCustodian) external onlyOwner {
        if (newCustodian == address(0)) revert ZeroAddress();
        address oldCustodian = custodian;
        custodian = newCustodian;
        emit CustodianUpdated(oldCustodian, newCustodian);
    }

    /**
     * @notice Updates the DePIN verification status
     * @param verified New verification status
     */
    function updateDepinVerification(bool verified) external onlyCustodian {
        depinVerified = verified;
        lastDepinVerification = block.timestamp;
        emit DepinVerificationUpdated(verified, block.timestamp);
    }

    /**
     * @notice Sets the compliance module address
     * @param module New compliance module address
     */
    function setComplianceModule(address module) external onlyOwner {
        address oldModule = complianceModule;
        complianceModule = module;
        emit ComplianceModuleUpdated(oldModule, module);
    }

    /**
     * @notice Sets the oracle module address
     * @param module New oracle module address
     */
    function setOracleModule(address module) external onlyOwner {
        address oldModule = oracleModule;
        oracleModule = module;
        emit OracleModuleUpdated(oldModule, module);
    }

    /**
     * @notice Updates the required KYC tier for transfers
     * @param tier New required KYC tier (0-3)
     */
    function setRequiredKycTier(uint8 tier) external onlyOwner {
        require(tier <= 3, "Invalid tier");
        uint8 oldTier = requiredKycTier;
        requiredKycTier = tier;
        emit RequiredKycTierUpdated(oldTier, tier);
    }

    /**
     * @notice Updates legal documentation hash
     * @param newHash New documentation hash/URL
     */
    function updateLegalDocHash(string calldata newHash) external onlyCustodian {
        legalDocHash = newHash;
    }

    /**
     * @notice Pauses all token transfers
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @notice Unpauses token transfers
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @dev Updates yield accounting before balance changes
     * @param account Address to update yield for
     */
    function _updateYield(address account) internal {
        if (account != address(0)) {
            uint256 accYieldPerToken = accumulatedYieldPerToken;
            uint256 lastClaimed = lastClaimedYieldPerToken[account];
            uint256 balance = lastBalanceSnapshot[account];
            
            if (balance > 0 && accYieldPerToken > lastClaimed) {
                unclaimedYield[account] += (balance * (accYieldPerToken - lastClaimed)) / 1e18;
            }
            
            lastClaimedYieldPerToken[account] = accYieldPerToken;
            lastBalanceSnapshot[account] = balanceOf(account);
        }
    }

    /**
     * @dev Checks if transfer is allowed based on KYC
     * @param from Source address
     * @param to Destination address
     * @return allowed True if transfer is allowed
     */
    function _isTransferAllowed(address from, address to) internal view returns (bool) {
        if (complianceModule == address(0)) return true;
        
        (bool success, bytes memory data) = complianceModule.staticcall(
            abi.encodeWithSignature("isTransferAllowed(address,address,uint8)", from, to, requiredKycTier)
        );
        
        if (success && data.length >= 32) {
            return abi.decode(data, (bool));
        }
        return false;
    }

    /**
     * @dev Hook called before any token transfer
     * @param from Source address
     * @param to Destination address
     * @param amount Amount being transferred
     */
    function _update(
        address from,
        address to,
        uint256 amount
    ) internal override(ERC20, ERC20Pausable) {
        // Update yield accounting
        _updateYield(from);
        _updateYield(to);

        // Check compliance for non-mint/burn transfers
        if (from != address(0) && to != address(0)) {
            if (!_isTransferAllowed(from, to)) revert TransferNotAllowed();
        }

        super._update(from, to, amount);

        // Update balance snapshots after transfer
        if (from != address(0)) {
            lastBalanceSnapshot[from] = balanceOf(from);
        }
        if (to != address(0)) {
            lastBalanceSnapshot[to] = balanceOf(to);
        }
    }

    /**
     * @notice Allows contract to receive ETH for yield distribution
     */
    receive() external payable {
        // Accept ETH for yield distribution
    }
}
