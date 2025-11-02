import { ReactNode } from 'react';

export enum Tab {
  Wallet = 'Wallet',
  Market = 'Market',
  Swap = 'Swap',
  Earn = 'Earn',
  Discover = 'Discover',
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface CryptoAsset {
  id: string;
  name: string;
  ticker: string;
  icon: ReactNode;
  price: number;
  change24h: number;
  marketCap: number;
  rank: number;
  coingeckoId: string;
  balanceCrypto?: number;
  balanceFiat?: number;
  chartData?: { [key: string]: ChartDataPoint[] };
}

export interface Account {
  id: string;
  name: string;
  asset: CryptoAsset;
  balanceFiat: number;
  balanceCrypto: number;
}

export interface StakingPosition {
  asset: CryptoAsset;
  stakedAmountCrypto: number;
  stakedAmountFiat: number;
  apy: number;
  rewardsFiat: number;
}

export interface DappProvider {
  name: string;
  url: string;
  icon: string;
  category: 'ALL' | 'DEFI' | 'STAKE/EARN/MANAGE' | 'SERVICES' | 'NFT';
  description: string;
}

export interface Transaction {
  id: string;
  type: 'Send' | 'Receive';
  asset: CryptoAsset;
  amountCrypto: number;
  amountFiat: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
}