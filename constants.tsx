import React from 'react';
import { CryptoAsset, Account, StakingPosition, DappProvider, Transaction } from './types';
import { BitcoinIcon, EthereumIcon, TetherIcon, XRPIcon, BNBCoinIcon } from './components/icons/CryptoIcons';

const generateChartData = (base: number, points: number, volatility: number) => {
    let data = [];
    let value = base;
    for (let i = 0; i < points; i++) {
        data.push({ name: `p${i}`, value: parseFloat(value.toFixed(2)) });
        value *= 1 + (Math.random() - 0.5) * volatility;
        if (value < 0) value = 0;
    }
    return data;
};

const createCoinChartData = (price: number) => ({
    '1D': generateChartData(price * (1 + (Math.random() - 0.5) * 0.1), 24, 0.02),
    '1W': generateChartData(price * (1 + (Math.random() - 0.5) * 0.2), 7, 0.05),
    '1M': generateChartData(price * (1 + (Math.random() - 0.5) * 0.4), 30, 0.08),
    '1Y': generateChartData(price * (1 + (Math.random() - 0.5) * 2), 12, 0.2),
    'ALL': generateChartData(price / (2 + Math.random() * 5), 24, 0.4),
});


const btc: CryptoAsset = { id: 'btc', name: 'Bitcoin', ticker: 'BTC', icon: <BitcoinIcon />, price: 108966.64, change24h: 7.33, marketCap: 12161000000000, rank: 1, coingeckoId: 'bitcoin', balanceCrypto: 0.05, balanceFiat: 5448.33, chartData: createCoinChartData(108966.64) };
const eth: CryptoAsset = { id: 'eth', name: 'Ethereum', ticker: 'ETH', icon: <EthereumIcon />, price: 2634.38, change24h: 2.98, marketCap: 317584000000, rank: 2, coingeckoId: 'ethereum', balanceCrypto: 0.25, balanceFiat: 658.60, chartData: createCoinChartData(2634.38) };
const usdt: CryptoAsset = { id: 'usdt', name: 'Tether', ticker: 'USDT', icon: <TetherIcon />, price: 1.00, change24h: 0.02, marketCap: 152966000000, rank: 3, coingeckoId: 'tether', balanceCrypto: 125.50, balanceFiat: 125.50, chartData: createCoinChartData(1.00) };
const xrp: CryptoAsset = { id: 'xrp', name: 'XRP', ticker: 'XRP', icon: <XRPIcon />, price: 2.29, change24h: 2.34, marketCap: 134432000000, rank: 4, coingeckoId: 'ripple', balanceCrypto: 20, balanceFiat: 45.80, chartData: createCoinChartData(2.29) };
const bnb: CryptoAsset = { id: 'bnb', name: 'Binance coin', ticker: 'BNB', icon: <BNBCoinIcon />, price: 681.88, change24h: -2.34, marketCap: 99393000000, rank: 5, coingeckoId: 'binancecoin', balanceCrypto: 0.01, balanceFiat: 6.82, chartData: createCoinChartData(681.88) };


export const initialPortfolioData = {
  totalValue: 6287.83,
  performance: {
    '1D': { change: 1.55, changeAmount: 96.12 },
    '1W': { change: 12.34, changeAmount: 342.04 },
    '1M': { change: 8.21, changeAmount: 280.50 },
    '1Y': { change: 45.67, changeAmount: 1970.30 },
    'ALL': { change: 112.8, changeAmount: 3340.10 },
  },
  chartData: {
    '1D': generateChartData(6191, 24, 0.02),
    '1W': generateChartData(5945, 7, 0.05),
    '1M': generateChartData(5807, 30, 0.08),
    '1Y': generateChartData(4317, 12, 0.2),
    'ALL': generateChartData(2947, 24, 0.4),
  }
};

export const initialMarketData: CryptoAsset[] = [btc, eth, usdt, xrp, bnb];
export const initialUserAssets: CryptoAsset[] = [btc, eth, usdt, xrp, bnb];
export const initialUserAccounts: Account[] = [
    { id: '1', name: 'Bitcoin Account 1', asset: btc, balanceFiat: 5448.33, balanceCrypto: 0.05 },
    { id: '2', name: 'Ethereum Main', asset: eth, balanceFiat: 658.60, balanceCrypto: 0.25 },
    { id: '3', name: 'Tether Wallet', asset: usdt, balanceFiat: 125.50, balanceCrypto: 125.50 },
];

export const stakingData: StakingPosition[] = [
    { asset: eth, stakedAmountCrypto: 5, stakedAmountFiat: 13171.9, apy: 4.5, rewardsFiat: 1240.50 },
    { asset: usdt, stakedAmountCrypto: 10000, stakedAmountFiat: 10000, apy: 8.0, rewardsFiat: 1850.18 },
    { asset: bnb, stakedAmountCrypto: 2, stakedAmountFiat: 1363.76, apy: 2.3, rewardsFiat: 58.00 }
];

export const recentlyUsedDapps = [
    { name: 'Velora', icon: 'https://picsum.photos/seed/velora/48/48' },
    { name: 'Moonpay', icon: 'https://picsum.photos/seed/moonpay/48/48' },
    { name: '1inch', icon: 'https://picsum.photos/seed/1inch/48/48' },
    { name: 'Stakkit', icon: 'https://picsum.photos/seed/stakkit/48/48' },
    { name: 'Coinbase', icon: 'https://picsum.photos/seed/coinbase/48/48' },
];

export const dappProviders: DappProvider[] = [
    { name: 'Lido', url: 'https://lido.fi', icon: 'https://picsum.photos/seed/lido/64/64', category: 'STAKE/EARN/MANAGE', description: 'Liquid staking for Ethereum' },
    { name: 'Kiln Defi', url: 'https://kiln.fi', icon: 'https://picsum.photos/seed/kiln/64/64', category: 'STAKE/EARN/MANAGE', description: 'Staking platform for multiple assets' },
    { name: 'Magic Eden', url: 'https://magiceden.io', icon: 'https://picsum.photos/seed/magic/64/64', category: 'NFT', description: 'The leading NFT marketplace on Solana' },
    { name: 'Uniswap', url: 'https://uniswap.org', icon: 'https://picsum.photos/seed/uniswap/64/64', category: 'DEFI', description: 'Decentralized trading protocol' },
    { name: 'Aave', url: 'https://aave.com', icon: 'https://picsum.photos/seed/aave/64/64', category: 'DEFI', description: 'Decentralized lending and borrowing' }
];

export const transactionHistory: Transaction[] = [
    // Bitcoin (Total: 0.05 BTC)
    { id: 'tx1', type: 'Receive', asset: btc, amountCrypto: 0.02, amountFiat: 2179.33, date: '2024-07-21', status: 'Completed' },
    { id: 'tx2', type: 'Receive', asset: btc, amountCrypto: 0.03, amountFiat: 3269.00, date: '2024-07-15', status: 'Completed' },
    
    // Ethereum (Total: 0.25 ETH)
    { id: 'tx3', type: 'Receive', asset: eth, amountCrypto: 0.5, amountFiat: 1317.19, date: '2024-07-20', status: 'Completed' },
    { id: 'tx4', type: 'Send', asset: eth, amountCrypto: 0.25, amountFiat: 658.59, date: '2024-07-18', status: 'Completed' },
    
    // Tether (Total: 125.50 USDT)
    { id: 'tx5', type: 'Receive', asset: usdt, amountCrypto: 100.0, amountFiat: 100.0, date: '2024-07-19', status: 'Completed' },
    { id: 'tx6', type: 'Receive', asset: usdt, amountCrypto: 25.5, amountFiat: 25.5, date: '2024-07-12', status: 'Completed' },

    // XRP (Total: 20 XRP)
    { id: 'tx7', type: 'Receive', asset: xrp, amountCrypto: 50, amountFiat: 114.50, date: '2024-07-10', status: 'Completed' },
    { id: 'tx8', type: 'Send', asset: xrp, amountCrypto: 30, amountFiat: 68.70, date: '2024-07-09', status: 'Failed' },

    // Binance Coin (Total: 0.01 BNB)
    { id: 'tx9', type: 'Receive', asset: bnb, amountCrypto: 0.01, amountFiat: 6.82, date: '2024-06-30', status: 'Completed' },
];