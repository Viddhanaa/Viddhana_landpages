// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title VDHStaking
 * @author VIDDHANA Team
 * @notice Staking contract for VDH tokens with tiered rewards and lock periods
 * @dev Implements flexible and fixed-term staking with multipliers and fee discounts
 * 
 * Lock Periods & Multipliers:
 * - Flexible (0 days): 1.0x
 * - 30 days: 1.2x
 * - 90 days: 1.5x
 * - 180 days: 2.0x
 * - 365 days: 3.0x
 * 
 * Stake Tiers & Fee Discounts:
 * - Bronze (1,000 VDH): 5%
 * - Silver (10,000 VDH): 15%
 * - Gold (50,000 VDH): 25%
 * - Platinum (250,000 VDH): 40%
 * - Diamond (1,000,000 VDH): 50%
 */
contract VDHStaking is ReentrancyGuard, Pausable, Ownable {
    using SafeERC20 for IERC20;

    /// @notice VDH token contract
    IERC20 public immutable vdhToken;

    /// @notice Base Annual Percentage Yield (5% = 500 basis points)
    uint256 public constant BASE_APY = 500;

    /// @notice Basis points denominator (100% = 10000)
    uint256 public constant BASIS_POINTS = 10000;

    /// @notice Early withdrawal penalty (10%)
    uint256 public constant EARLY_WITHDRAWAL_PENALTY = 1000;

    /// @notice Seconds in a year for APY calculation
    uint256 public constant SECONDS_PER_YEAR = 365 days;

    /// @notice Lock period options in seconds
    uint256 public constant LOCK_FLEXIBLE = 0;
    uint256 public constant LOCK_30_DAYS = 30 days;
    uint256 public constant LOCK_90_DAYS = 90 days;
    uint256 public constant LOCK_180_DAYS = 180 days;
    uint256 public constant LOCK_365_DAYS = 365 days;

    /// @notice Multipliers in basis points (1.0x = 10000)
    uint256 public constant MULTIPLIER_FLEXIBLE = 10000;
    uint256 public constant MULTIPLIER_30_DAYS = 12000;
    uint256 public constant MULTIPLIER_90_DAYS = 15000;
    uint256 public constant MULTIPLIER_180_DAYS = 20000;
    uint256 public constant MULTIPLIER_365_DAYS = 30000;

    /// @notice Stake tier thresholds (in token units, not wei)
    uint256 public constant TIER_BRONZE = 1_000 * 10**18;
    uint256 public constant TIER_SILVER = 10_000 * 10**18;
    uint256 public constant TIER_GOLD = 50_000 * 10**18;
    uint256 public constant TIER_PLATINUM = 250_000 * 10**18;
    uint256 public constant TIER_DIAMOND = 1_000_000 * 10**18;

    /// @notice Fee discounts per tier in basis points
    uint256 public constant DISCOUNT_BRONZE = 500;    // 5%
    uint256 public constant DISCOUNT_SILVER = 1500;   // 15%
    uint256 public constant DISCOUNT_GOLD = 2500;     // 25%
    uint256 public constant DISCOUNT_PLATINUM = 4000; // 40%
    uint256 public constant DISCOUNT_DIAMOND = 5000;  // 50%

    /// @notice Stake tier enumeration
    enum StakeTier { None, Bronze, Silver, Gold, Platinum, Diamond }

    /// @notice Individual stake position
    struct Stake {
        uint256 amount;
        uint256 startTime;
        uint256 lockPeriod;
        uint256 lastClaimTime;
        uint256 accumulatedRewards;
    }

    /// @notice User's staking information
    struct UserInfo {
        uint256 totalStaked;
        uint256 stakeCount;
        mapping(uint256 => Stake) stakes;
    }

    /// @notice Mapping of user address to their staking info
    mapping(address => UserInfo) private userInfo;

    /// @notice Total amount of VDH staked in the contract
    uint256 public totalStaked;

    /// @notice Total rewards distributed
    uint256 public totalRewardsDistributed;

    /// @notice Rewards pool balance
    uint256 public rewardsPool;

    /// @notice Emitted when tokens are staked
    event Staked(
        address indexed user,
        uint256 indexed stakeId,
        uint256 amount,
        uint256 lockPeriod
    );

    /// @notice Emitted when tokens are unstaked
    event Unstaked(
        address indexed user,
        uint256 indexed stakeId,
        uint256 amount,
        uint256 reward,
        uint256 penalty
    );

    /// @notice Emitted when rewards are claimed
    event RewardsClaimed(
        address indexed user,
        uint256 indexed stakeId,
        uint256 amount
    );

    /// @notice Emitted when rewards pool is funded
    event RewardsPoolFunded(address indexed funder, uint256 amount);

    /// @notice Error when lock period is invalid
    error InvalidLockPeriod();

    /// @notice Error when stake amount is zero
    error ZeroAmount();

    /// @notice Error when stake doesn't exist
    error StakeNotFound();

    /// @notice Error when insufficient rewards in pool
    error InsufficientRewardsPool();

    /**
     * @notice Deploys the staking contract
     * @param _vdhToken Address of the VDH token contract
     * @param _owner Address of the contract owner
     */
    constructor(address _vdhToken, address _owner) Ownable(_owner) {
        vdhToken = IERC20(_vdhToken);
    }

    /**
     * @notice Stakes VDH tokens with a specified lock period
     * @param amount Amount of tokens to stake
     * @param lockPeriod Lock period in seconds (0, 30d, 90d, 180d, 365d)
     * @return stakeId The ID of the created stake position
     */
    function stake(uint256 amount, uint256 lockPeriod) 
        external 
        nonReentrant 
        whenNotPaused 
        returns (uint256 stakeId) 
    {
        if (amount == 0) revert ZeroAmount();
        if (!_isValidLockPeriod(lockPeriod)) revert InvalidLockPeriod();

        vdhToken.safeTransferFrom(msg.sender, address(this), amount);

        UserInfo storage user = userInfo[msg.sender];
        stakeId = user.stakeCount;

        user.stakes[stakeId] = Stake({
            amount: amount,
            startTime: block.timestamp,
            lockPeriod: lockPeriod,
            lastClaimTime: block.timestamp,
            accumulatedRewards: 0
        });

        user.totalStaked += amount;
        user.stakeCount++;
        totalStaked += amount;

        emit Staked(msg.sender, stakeId, amount, lockPeriod);
    }

    /**
     * @notice Unstakes tokens and claims rewards
     * @dev Applies penalty if withdrawn before lock period ends
     * @param stakeId The ID of the stake to withdraw
     */
    function unstake(uint256 stakeId) external nonReentrant {
        UserInfo storage user = userInfo[msg.sender];
        Stake storage userStake = user.stakes[stakeId];

        if (userStake.amount == 0) revert StakeNotFound();

        uint256 amount = userStake.amount;
        uint256 reward = _calculateReward(msg.sender, stakeId);
        uint256 penalty = 0;

        // Check if early withdrawal
        bool isEarlyWithdrawal = block.timestamp < userStake.startTime + userStake.lockPeriod;
        
        if (isEarlyWithdrawal && userStake.lockPeriod > 0) {
            penalty = (amount * EARLY_WITHDRAWAL_PENALTY) / BASIS_POINTS;
            reward = 0; // Forfeit rewards on early withdrawal
        }

        uint256 payout = amount - penalty + reward;

        // Check rewards pool has enough for reward
        if (reward > 0 && reward > rewardsPool) revert InsufficientRewardsPool();

        // Update state
        user.totalStaked -= amount;
        totalStaked -= amount;
        
        if (reward > 0) {
            rewardsPool -= reward;
            totalRewardsDistributed += reward;
        }

        // Clear stake
        delete user.stakes[stakeId];

        // Transfer tokens
        vdhToken.safeTransfer(msg.sender, payout);

        emit Unstaked(msg.sender, stakeId, amount, reward, penalty);
    }

    /**
     * @notice Claims accumulated rewards without unstaking
     * @param stakeId The ID of the stake to claim rewards from
     */
    function claimRewards(uint256 stakeId) external nonReentrant {
        UserInfo storage user = userInfo[msg.sender];
        Stake storage userStake = user.stakes[stakeId];

        if (userStake.amount == 0) revert StakeNotFound();

        uint256 reward = _calculateReward(msg.sender, stakeId);
        if (reward == 0) return;

        if (reward > rewardsPool) revert InsufficientRewardsPool();

        userStake.lastClaimTime = block.timestamp;
        userStake.accumulatedRewards = 0;
        rewardsPool -= reward;
        totalRewardsDistributed += reward;

        vdhToken.safeTransfer(msg.sender, reward);

        emit RewardsClaimed(msg.sender, stakeId, reward);
    }

    /**
     * @notice Funds the rewards pool
     * @param amount Amount of tokens to add to rewards pool
     */
    function fundRewardsPool(uint256 amount) external {
        if (amount == 0) revert ZeroAmount();
        vdhToken.safeTransferFrom(msg.sender, address(this), amount);
        rewardsPool += amount;
        emit RewardsPoolFunded(msg.sender, amount);
    }

    /**
     * @notice Gets the stake tier for a user based on total staked amount
     * @param user Address of the user
     * @return StakeTier The user's current stake tier
     */
    function getStakeTier(address user) public view returns (StakeTier) {
        uint256 staked = userInfo[user].totalStaked;
        
        if (staked >= TIER_DIAMOND) return StakeTier.Diamond;
        if (staked >= TIER_PLATINUM) return StakeTier.Platinum;
        if (staked >= TIER_GOLD) return StakeTier.Gold;
        if (staked >= TIER_SILVER) return StakeTier.Silver;
        if (staked >= TIER_BRONZE) return StakeTier.Bronze;
        return StakeTier.None;
    }

    /**
     * @notice Gets the fee discount for a user based on their tier
     * @param user Address of the user
     * @return discount Fee discount in basis points
     */
    function getFeeDiscount(address user) external view returns (uint256 discount) {
        StakeTier tier = getStakeTier(user);
        
        if (tier == StakeTier.Diamond) return DISCOUNT_DIAMOND;
        if (tier == StakeTier.Platinum) return DISCOUNT_PLATINUM;
        if (tier == StakeTier.Gold) return DISCOUNT_GOLD;
        if (tier == StakeTier.Silver) return DISCOUNT_SILVER;
        if (tier == StakeTier.Bronze) return DISCOUNT_BRONZE;
        return 0;
    }

    /**
     * @notice Gets stake details for a user
     * @param user Address of the user
     * @param stakeId ID of the stake
     * @return amount Staked amount
     * @return startTime When stake was created
     * @return lockPeriod Lock duration
     * @return lastClaimTime Last reward claim timestamp
     * @return pendingReward Current pending reward
     */
    function getStake(address user, uint256 stakeId) 
        external 
        view 
        returns (
            uint256 amount,
            uint256 startTime,
            uint256 lockPeriod,
            uint256 lastClaimTime,
            uint256 pendingReward
        ) 
    {
        Stake storage userStake = userInfo[user].stakes[stakeId];
        return (
            userStake.amount,
            userStake.startTime,
            userStake.lockPeriod,
            userStake.lastClaimTime,
            _calculateReward(user, stakeId)
        );
    }

    /**
     * @notice Gets user's total staked amount and stake count
     * @param user Address of the user
     * @return totalUserStaked Total amount staked by user
     * @return stakeCount Number of stake positions
     */
    function getUserInfo(address user) 
        external 
        view 
        returns (uint256 totalUserStaked, uint256 stakeCount) 
    {
        return (userInfo[user].totalStaked, userInfo[user].stakeCount);
    }

    /**
     * @notice Pauses staking operations
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @notice Unpauses staking operations
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @dev Calculates pending reward for a stake
     * @param user Address of the staker
     * @param stakeId ID of the stake
     * @return reward Pending reward amount
     */
    function _calculateReward(address user, uint256 stakeId) 
        internal 
        view 
        returns (uint256 reward) 
    {
        Stake storage userStake = userInfo[user].stakes[stakeId];
        if (userStake.amount == 0) return 0;

        uint256 timeElapsed = block.timestamp - userStake.lastClaimTime;
        uint256 multiplier = _getMultiplier(userStake.lockPeriod);

        // reward = (amount * BASE_APY * multiplier * timeElapsed) / (BASIS_POINTS * 10000 * SECONDS_PER_YEAR)
        reward = (userStake.amount * BASE_APY * multiplier * timeElapsed) / 
                 (BASIS_POINTS * 10000 * SECONDS_PER_YEAR);

        return reward + userStake.accumulatedRewards;
    }

    /**
     * @dev Gets the multiplier for a lock period
     * @param lockPeriod Lock period in seconds
     * @return multiplier Multiplier in basis points (10000 = 1.0x)
     */
    function _getMultiplier(uint256 lockPeriod) internal pure returns (uint256) {
        if (lockPeriod == LOCK_365_DAYS) return MULTIPLIER_365_DAYS;
        if (lockPeriod == LOCK_180_DAYS) return MULTIPLIER_180_DAYS;
        if (lockPeriod == LOCK_90_DAYS) return MULTIPLIER_90_DAYS;
        if (lockPeriod == LOCK_30_DAYS) return MULTIPLIER_30_DAYS;
        return MULTIPLIER_FLEXIBLE;
    }

    /**
     * @dev Validates if a lock period is supported
     * @param lockPeriod Lock period to validate
     * @return valid True if lock period is valid
     */
    function _isValidLockPeriod(uint256 lockPeriod) internal pure returns (bool) {
        return lockPeriod == LOCK_FLEXIBLE ||
               lockPeriod == LOCK_30_DAYS ||
               lockPeriod == LOCK_90_DAYS ||
               lockPeriod == LOCK_180_DAYS ||
               lockPeriod == LOCK_365_DAYS;
    }
}
