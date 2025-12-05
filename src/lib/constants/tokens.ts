// Token Addresses for VIDDHANA Platform
// These are placeholder addresses - replace with actual deployed contract addresses

export const VDH_TOKEN_ADDRESS = '0x0000000000000000000000000000000000000001' as const;
export const VDH_STAKING_ADDRESS = '0x0000000000000000000000000000000000000002' as const;
export const RWA_FACTORY_ADDRESS = '0x0000000000000000000000000000000000000003' as const;
export const GOVERNANCE_ADDRESS = '0x0000000000000000000000000000000000000004' as const;

export const CHAIN_ID = 1; // Ethereum Mainnet - update for Atlas Chain

export const TOKEN_DECIMALS = 18;

export const STAKING_CONTRACT_CONFIG = {
  address: VDH_STAKING_ADDRESS,
  abi: [
    {
      name: 'stake',
      type: 'function',
      inputs: [
        { name: 'amount', type: 'uint256' },
        { name: 'lockDuration', type: 'uint256' },
      ],
      outputs: [],
    },
    {
      name: 'unstake',
      type: 'function',
      inputs: [{ name: 'positionId', type: 'uint256' }],
      outputs: [],
    },
    {
      name: 'claimRewards',
      type: 'function',
      inputs: [],
      outputs: [],
    },
    {
      name: 'compound',
      type: 'function',
      inputs: [],
      outputs: [],
    },
  ] as const,
};
