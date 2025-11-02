import React, { useState, useEffect } from 'react';
import BottomNav from './components/BottomNav';
import WalletScreen from './components/screens/WalletScreen';
import MarketScreen from './components/screens/MarketScreen';
import SwapScreen from './components/screens/SwapScreen';
import EarnScreen from './components/screens/EarnScreen';
import DiscoverScreen from './components/screens/DiscoverScreen';
import CoinDetailScreen from './components/screens/CoinDetailScreen';
import SettingsScreen from './components/screens/SettingsScreen';
import { Tab, CryptoAsset, Account, Transaction } from './types';
import WelcomeScreen from './components/screens/WelcomeScreen';
import { initialMarketData, initialPortfolioData, initialUserAccounts, initialUserAssets, transactionHistory } from './constants';

const App: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Wallet);
  const [selectedCoin, setSelectedCoin] = useState<CryptoAsset | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  // Global app state
  const [currency, setCurrency] = useState(() => localStorage.getItem('walletCurrency') || 'USD');

  // State to hold live data, initialized with mock data
  const [portfolioData, setPortfolioData] = useState(initialPortfolioData);
  const [marketData, setMarketData] = useState<CryptoAsset[]>(initialMarketData);
  const [userAssets, setUserAssets] = useState<CryptoAsset[]>(initialUserAssets);
  const [userAccounts, setUserAccounts] = useState<Account[]>(initialUserAccounts);
  const [transactions, setTransactions] = useState<Transaction[]>(transactionHistory);
  
  // Persist currency setting
  useEffect(() => {
    localStorage.setItem('walletCurrency', currency);
  }, [currency]);

  useEffect(() => {
    // Live data fetching is disabled to prevent network errors in the sandbox environment.
    // The application will use the initial mock data.
    /*
    const fetchData = async () => {
      try {
        const coinIds = initialMarketData.map(coin => coin.coingeckoId).join(',');
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.toLowerCase()}&ids=${coinIds}`);
        if (!response.ok) {
          throw new Error('Failed to fetch market data');
        }
        const liveData: any[] = await response.json();

        const liveDataMap = new Map(liveData.map(coin => [coin.id, coin]));

        // Update market data with live prices
        const newMarketData = initialMarketData.map(coin => {
          const data = liveDataMap.get(coin.coingeckoId);
          return data ? {
            ...coin,
            price: data.current_price,
            change24h: data.price_change_percentage_24h,
            marketCap: data.market_cap,
          } : coin;
        });
        setMarketData(newMarketData);
        
        // Use functional update for userAccounts to ensure we're using the latest state
        setUserAccounts(currentAccounts =>
            currentAccounts.map(account => {
                const data = liveDataMap.get(account.asset.coingeckoId);
                if(data) {
                    const newBalanceFiat = account.balanceCrypto * data.current_price;
                    return {...account, balanceFiat: newBalanceFiat, asset: {...account.asset, price: data.current_price}};
                }
                return account;
            })
        );
        
        // Use functional update for userAssets to get the latest state,
        // then calculate new total value and update portfolio state from within.
        setUserAssets(currentAssets => {
            let newTotalValue = 0;
            const updatedAssets = currentAssets.map(asset => {
               const data = liveDataMap.get(asset.coingeckoId);
               if (data && typeof asset.balanceCrypto === 'number') {
                 const newBalanceFiat = asset.balanceCrypto * data.current_price;
                 newTotalValue += newBalanceFiat;
                 return { ...asset, price: data.current_price, change24h: data.price_change_percentage_24h, balanceFiat: newBalanceFiat };
               }
                // Fallback for assets without a crypto balance or live data
                newTotalValue += asset.balanceFiat || 0;
               return asset;
            });
            
            // Now update portfolioData based on the freshly calculated newTotalValue
            const oldTotalValue = initialPortfolioData.totalValue;
            const scaleFactor = oldTotalValue > 0 ? newTotalValue / oldTotalValue : 0;

            const scaledChartData = Object.entries(initialPortfolioData.chartData).reduce((acc, [key, data]) => {
                acc[key] = data.map(point => ({ ...point, value: parseFloat((point.value * scaleFactor).toFixed(2)) }));
                return acc;
            }, {} as typeof initialPortfolioData.chartData);

            setPortfolioData(prevData => ({
                ...prevData,
                totalValue: newTotalValue,
                chartData: scaledChartData,
            }));

            return updatedAssets;
        });

      } catch (error) {
        console.error("Error fetching live crypto data:", error);
      }
    };

    fetchData(); // Initial fetch
    const interval = setInterval(fetchData, 30000); // Fetch every 30 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
    */
  }, [currency]); // Re-fetch data when currency changes
  
  const handleUpdateAssetBalance = async (assetId: string, newCryptoBalance: number) => {
    const liveMarketAsset = marketData.find(c => c.id === assetId);
    if (!liveMarketAsset) return;

    const oldAsset = userAssets.find(a => a.id === assetId);
    const oldCryptoBalance = oldAsset?.balanceCrypto ?? 0;
    const balanceDifference = newCryptoBalance - oldCryptoBalance;

    let newTransactions: Transaction[] = [];

    if (balanceDifference > 0) {
        // Fetching historical data is disabled to prevent network errors.
        // Falling back to a single transaction.
         newTransactions.push({
            id: `tx${transactions.length + 1}`,
            type: 'Receive',
            asset: { ...liveMarketAsset, chartData: undefined },
            amountCrypto: balanceDifference,
            amountFiat: balanceDifference * liveMarketAsset.price,
            date: new Date().toISOString(),
            status: 'Completed',
        });
    } else if (balanceDifference < 0) {
        // Decrease in balance: Create a single "Send" transaction
        newTransactions.push({
            id: `tx${transactions.length + 1}`,
            type: 'Send',
            asset: { ...liveMarketAsset, chartData: undefined },
            amountCrypto: Math.abs(balanceDifference),
            amountFiat: Math.abs(balanceDifference) * liveMarketAsset.price,
            date: new Date().toISOString(),
            status: 'Completed',
        });
    }

    if (newTransactions.length > 0) {
        setTransactions(prev => 
            [...prev, ...newTransactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        );
    }

    const price = liveMarketAsset.price;
    const newFiatBalance = newCryptoBalance * price;

    const newUserAssets = userAssets.map(asset =>
      asset.id === assetId
        ? { ...asset, balanceCrypto: newCryptoBalance, balanceFiat: newFiatBalance, price: price }
        : asset
    );
    setUserAssets(newUserAssets);

    const newUserAccounts = userAccounts.map(account =>
      account.asset.id === assetId
        ? { ...account, balanceCrypto: newCryptoBalance, balanceFiat: newFiatBalance, asset: { ...account.asset, price: price } }
        : account
    );
    setUserAccounts(newUserAccounts);

    const newTotalValue = newUserAssets.reduce((sum, asset) => sum + (asset.balanceFiat || 0), 0);

    setPortfolioData(prevData => {
      const oldTotalValue = initialPortfolioData.totalValue;
      const scaleFactor = oldTotalValue > 0 ? newTotalValue / oldTotalValue : 1;

      const scaledChartData = Object.entries(initialPortfolioData.chartData).reduce((acc, [key, data]) => {
        acc[key] = data.map(point => ({ ...point, value: parseFloat((point.value * scaleFactor).toFixed(2)) }));
        return acc;
      }, {} as typeof initialPortfolioData.chartData);
      
      return {
        ...prevData,
        totalValue: newTotalValue,
        chartData: scaledChartData,
      };
    });
  };

  if (showWelcome) {
    return <WelcomeScreen onEnter={() => setShowWelcome(false)} />;
  }

  const renderScreen = () => {
    if (showSettings) {
        return <SettingsScreen 
            onBack={() => setShowSettings(false)} 
            userAccounts={userAccounts}
            currency={currency}
            setCurrency={setCurrency}
        />;
    }

    if (selectedCoin) {
      // Ensure the selected coin has the latest data
      const liveCoinData = marketData.find(c => c.id === selectedCoin.id) || selectedCoin;
      const userAssetData = userAssets.find(a => a.id === selectedCoin.id);
      return <CoinDetailScreen 
        coin={liveCoinData} 
        userAsset={userAssetData} 
        onBack={() => setSelectedCoin(null)} 
        transactions={transactions} 
        currency={currency}
      />;
    }
    
    switch (activeTab) {
      case Tab.Wallet:
        return <WalletScreen 
          setActiveTab={setActiveTab} 
          setSelectedCoin={setSelectedCoin} 
          portfolioData={portfolioData}
          userAssets={userAssets}
          userAccounts={userAccounts}
          transactions={transactions}
          handleUpdateAssetBalance={handleUpdateAssetBalance}
          onOpenSettings={() => setShowSettings(true)}
          currency={currency}
        />;
      case Tab.Market:
        return <MarketScreen marketData={marketData} setSelectedCoin={setSelectedCoin} />;
      case Tab.Swap:
        return <SwapScreen marketData={marketData} />;
      case Tab.Earn:
        return <EarnScreen currency={currency} />;
      case Tab.Discover:
        return <DiscoverScreen />;
      default:
        return <WalletScreen 
          setActiveTab={setActiveTab} 
          setSelectedCoin={setSelectedCoin}
          portfolioData={portfolioData}
          userAssets={userAssets}
          userAccounts={userAccounts}
          transactions={transactions}
          handleUpdateAssetBalance={handleUpdateAssetBalance}
          onOpenSettings={() => setShowSettings(true)}
          currency={currency}
        />;
    }
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <div className="max-w-md mx-auto bg-[#0D0D0D] min-h-screen flex flex-col shadow-2xl">
        <main className="flex-grow pb-20 overflow-y-auto">
          {renderScreen()}
        </main>
        {!selectedCoin && !showSettings && <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />}
      </div>
    </div>
  );
};

export default App;