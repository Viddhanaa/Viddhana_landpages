// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "./RWAToken.sol";

/**
 * @title RWAFactory
 * @author VIDDHANA Team
 * @notice Factory contract for creating and managing RWA (Real World Asset) tokens
 * @dev Deploys new RWAToken contracts and maintains registry of all created tokens
 * 
 * Key Features:
 * - Create new RWA tokens with asset metadata
 * - Track all deployed RWA tokens
 * - Compliance checks via KYC tier verification
 * - Asset registration and management
 */
contract RWAFactory is Ownable, ReentrancyGuard {
    /// @notice Compliance module for KYC verification
    address public complianceModule;

    /// @notice Oracle module for price feeds
    address public oracleModule;

    /// @notice Minimum KYC tier required to create RWA tokens
    uint8 public minCreatorKycTier;

    /// @notice Counter for generating unique asset IDs
    uint256 private assetIdCounter;

    /// @notice Structure for registered asset information
    struct AssetInfo {
        address tokenAddress;
        string name;
        string symbol;
        address custodian;
        string legalDocHash;
        uint256 totalSupply;
        uint256 createdAt;
        bool isActive;
    }

    /// @notice Mapping of asset ID to asset information
    mapping(bytes32 => AssetInfo) public assets;

    /// @notice Array of all created asset IDs
    bytes32[] public allAssetIds;

    /// @notice Mapping of token address to asset ID
    mapping(address => bytes32) public tokenToAssetId;

    /// @notice Mapping of custodian to their assets
    mapping(address => bytes32[]) public custodianAssets;

    /// @notice Approved custodians
    mapping(address => bool) public approvedCustodians;

    /// @notice Emitted when a new RWA token is created
    event RWATokenCreated(
        bytes32 indexed assetId,
        address indexed tokenAddress,
        string name,
        string symbol,
        address indexed custodian,
        uint256 totalSupply
    );

    /// @notice Emitted when an asset is registered
    event AssetRegistered(
        bytes32 indexed assetId,
        address indexed tokenAddress,
        address indexed custodian
    );

    /// @notice Emitted when an asset is deactivated
    event AssetDeactivated(bytes32 indexed assetId);

    /// @notice Emitted when an asset is reactivated
    event AssetReactivated(bytes32 indexed assetId);

    /// @notice Emitted when a custodian is approved
    event CustodianApproved(address indexed custodian);

    /// @notice Emitted when a custodian is revoked
    event CustodianRevoked(address indexed custodian);

    /// @notice Emitted when compliance module is updated
    event ComplianceModuleUpdated(address indexed oldModule, address indexed newModule);

    /// @notice Emitted when oracle module is updated
    event OracleModuleUpdated(address indexed oldModule, address indexed newModule);

    /// @notice Error when caller doesn't meet KYC requirements
    error InsufficientKycTier();

    /// @notice Error when custodian is not approved
    error CustodianNotApproved();

    /// @notice Error when asset already exists
    error AssetAlreadyExists();

    /// @notice Error when asset doesn't exist
    error AssetNotFound();

    /// @notice Error when address is zero
    error ZeroAddress();

    /// @notice Error when invalid parameters
    error InvalidParameters();

    /**
     * @notice Deploys the RWA Factory
     * @param owner_ Address of the contract owner
     */
    constructor(address owner_) Ownable(owner_) {
        minCreatorKycTier = 2; // Require intermediate KYC by default
    }

    /**
     * @notice Creates a new RWA token for a real world asset
     * @param name Token name
     * @param symbol Token symbol
     * @param totalSupply Total supply of tokens to mint
     * @param custodian Address of the asset custodian
     * @param legalDocHash IPFS hash or URL of legal documentation
     * @return assetId The unique identifier for the asset
     * @return tokenAddress The address of the deployed token contract
     */
    function createRWAToken(
        string calldata name,
        string calldata symbol,
        uint256 totalSupply,
        address custodian,
        string calldata legalDocHash
    ) 
        external 
        nonReentrant 
        returns (bytes32 assetId, address tokenAddress) 
    {
        // Validate inputs
        if (bytes(name).length == 0 || bytes(symbol).length == 0) revert InvalidParameters();
        if (totalSupply == 0) revert InvalidParameters();
        if (custodian == address(0)) revert ZeroAddress();
        if (!approvedCustodians[custodian]) revert CustodianNotApproved();

        // Check KYC tier of creator
        if (!_checkKycTier(msg.sender, minCreatorKycTier)) revert InsufficientKycTier();

        // Generate unique asset ID
        assetId = _generateAssetId(name, symbol, custodian);
        if (assets[assetId].tokenAddress != address(0)) revert AssetAlreadyExists();

        // Deploy new RWA token
        RWAToken newToken = new RWAToken(
            name,
            symbol,
            totalSupply,
            assetId,
            custodian,
            legalDocHash,
            owner()
        );
        tokenAddress = address(newToken);

        // Configure token modules
        if (complianceModule != address(0)) {
            newToken.setComplianceModule(complianceModule);
        }
        if (oracleModule != address(0)) {
            newToken.setOracleModule(oracleModule);
        }

        // Register asset
        _registerAsset(assetId, tokenAddress, name, symbol, custodian, legalDocHash, totalSupply);

        emit RWATokenCreated(assetId, tokenAddress, name, symbol, custodian, totalSupply);
    }

    /**
     * @notice Registers an existing RWA token (for migration purposes)
     * @param tokenAddress Address of existing RWA token
     * @param name Token name
     * @param symbol Token symbol
     * @param custodian Custodian address
     * @param legalDocHash Legal documentation hash
     * @param totalSupply Total supply
     * @return assetId The generated asset ID
     */
    function registerExistingToken(
        address tokenAddress,
        string calldata name,
        string calldata symbol,
        address custodian,
        string calldata legalDocHash,
        uint256 totalSupply
    ) 
        external 
        onlyOwner 
        returns (bytes32 assetId) 
    {
        if (tokenAddress == address(0)) revert ZeroAddress();
        if (tokenToAssetId[tokenAddress] != bytes32(0)) revert AssetAlreadyExists();

        assetId = _generateAssetId(name, symbol, custodian);
        _registerAsset(assetId, tokenAddress, name, symbol, custodian, legalDocHash, totalSupply);

        emit AssetRegistered(assetId, tokenAddress, custodian);
    }

    /**
     * @notice Approves a custodian to create RWA tokens
     * @param custodian Address to approve
     */
    function approveCustodian(address custodian) external onlyOwner {
        if (custodian == address(0)) revert ZeroAddress();
        approvedCustodians[custodian] = true;
        emit CustodianApproved(custodian);
    }

    /**
     * @notice Revokes custodian approval
     * @param custodian Address to revoke
     */
    function revokeCustodian(address custodian) external onlyOwner {
        approvedCustodians[custodian] = false;
        emit CustodianRevoked(custodian);
    }

    /**
     * @notice Deactivates an asset (prevents trading)
     * @param assetId Asset to deactivate
     */
    function deactivateAsset(bytes32 assetId) external onlyOwner {
        if (assets[assetId].tokenAddress == address(0)) revert AssetNotFound();
        assets[assetId].isActive = false;
        emit AssetDeactivated(assetId);
    }

    /**
     * @notice Reactivates a deactivated asset
     * @param assetId Asset to reactivate
     */
    function reactivateAsset(bytes32 assetId) external onlyOwner {
        if (assets[assetId].tokenAddress == address(0)) revert AssetNotFound();
        assets[assetId].isActive = true;
        emit AssetReactivated(assetId);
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
     * @notice Sets the minimum KYC tier required to create tokens
     * @param tier Minimum tier (0-3)
     */
    function setMinCreatorKycTier(uint8 tier) external onlyOwner {
        require(tier <= 3, "Invalid tier");
        minCreatorKycTier = tier;
    }

    /**
     * @notice Gets the total number of registered assets
     * @return count Number of assets
     */
    function getAssetCount() external view returns (uint256 count) {
        return allAssetIds.length;
    }

    /**
     * @notice Gets asset information by ID
     * @param assetId Asset identifier
     * @return info Asset information struct
     */
    function getAsset(bytes32 assetId) external view returns (AssetInfo memory info) {
        return assets[assetId];
    }

    /**
     * @notice Gets all assets for a custodian
     * @param custodian Custodian address
     * @return assetIds Array of asset IDs
     */
    function getCustodianAssets(address custodian) 
        external 
        view 
        returns (bytes32[] memory assetIds) 
    {
        return custodianAssets[custodian];
    }

    /**
     * @notice Gets a range of asset IDs (for pagination)
     * @param start Start index
     * @param count Number of items
     * @return assetIds Array of asset IDs
     */
    function getAssetIds(uint256 start, uint256 count) 
        external 
        view 
        returns (bytes32[] memory assetIds) 
    {
        uint256 total = allAssetIds.length;
        if (start >= total) return new bytes32[](0);
        
        uint256 end = start + count;
        if (end > total) end = total;
        
        assetIds = new bytes32[](end - start);
        for (uint256 i = start; i < end; i++) {
            assetIds[i - start] = allAssetIds[i];
        }
    }

    /**
     * @notice Checks if an asset is active
     * @param assetId Asset identifier
     * @return active True if asset is active
     */
    function isAssetActive(bytes32 assetId) external view returns (bool active) {
        return assets[assetId].isActive;
    }

    /**
     * @dev Generates a unique asset ID
     * @param name Token name
     * @param symbol Token symbol
     * @param custodian Custodian address
     * @return assetId Generated asset ID
     */
    function _generateAssetId(
        string calldata name,
        string calldata symbol,
        address custodian
    ) internal returns (bytes32 assetId) {
        assetIdCounter++;
        assetId = keccak256(abi.encodePacked(name, symbol, custodian, assetIdCounter, block.timestamp));
    }

    /**
     * @dev Registers an asset in the tracking mappings
     */
    function _registerAsset(
        bytes32 assetId,
        address tokenAddress,
        string calldata name,
        string calldata symbol,
        address custodian,
        string calldata legalDocHash,
        uint256 totalSupply
    ) internal {
        assets[assetId] = AssetInfo({
            tokenAddress: tokenAddress,
            name: name,
            symbol: symbol,
            custodian: custodian,
            legalDocHash: legalDocHash,
            totalSupply: totalSupply,
            createdAt: block.timestamp,
            isActive: true
        });

        allAssetIds.push(assetId);
        tokenToAssetId[tokenAddress] = assetId;
        custodianAssets[custodian].push(assetId);
    }

    /**
     * @dev Checks if an address meets the required KYC tier
     * @param account Address to check
     * @param requiredTier Required KYC tier
     * @return meets True if requirements are met
     */
    function _checkKycTier(address account, uint8 requiredTier) internal view returns (bool meets) {
        if (complianceModule == address(0)) return true;
        
        (bool success, bytes memory data) = complianceModule.staticcall(
            abi.encodeWithSignature("getKycTier(address)", account)
        );
        
        if (success && data.length >= 32) {
            uint8 tier = abi.decode(data, (uint8));
            return tier >= requiredTier;
        }
        return false;
    }
}
