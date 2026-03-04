import { Alchemy, Network } from 'alchemy-sdk';

export type SupportedChainId = 1 | 8453 | 11155111 | 84532;

function chainIdToAlchemyNetwork(chainId: SupportedChainId): Network {
  switch (chainId) {
    case 1:
      return Network.ETH_MAINNET;
    case 11155111:
      return Network.ETH_SEPOLIA;
    case 8453:
      return Network.BASE_MAINNET;
    case 84532:
      return Network.BASE_SEPOLIA;
    default: {
      // Exhaustive check
      const _never: never = chainId;
      return _never;
    }
  }
}

export function getAlchemy(chainId: SupportedChainId) {
  const apiKey = process.env.ALCHEMY_API_KEY;
  if (!apiKey) {
    throw new Error('Missing env var ALCHEMY_API_KEY');
  }

  return new Alchemy({
    apiKey,
    network: chainIdToAlchemyNetwork(chainId),
  });
}

