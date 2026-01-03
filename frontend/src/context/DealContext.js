import { createContext, useContext, useState, useEffect } from 'react';

const DealContext = createContext();

export const useDeal = () => {
  const context = useContext(DealContext);
  if (!context) {
    throw new Error('useDeal must be used within a DealProvider');
  }
  return context;
};

// Mock data for the MVP
const MOCK_ASSETS = [
  {
    id: 'asset-1',
    name: '@premium_handle',
    category: 'Telegram Username',
    price: 1250,
    owner: 'trader_xyz',
    status: 'available',
    pastDeals: 8,
    priceIndicator: 'fair',
    description: 'Premium Telegram username with high memorability and brand potential.',
    history: [
      { date: '2024-01-15', action: 'Listed', price: 1250 },
      { date: '2024-01-10', action: 'Purchased', price: 1100 },
      { date: '2023-12-20', action: 'Listed', price: 1100 },
    ]
  },
  {
    id: 'asset-2',
    name: 'CryptoPunk #7543',
    category: 'NFT',
    price: 4500,
    owner: 'collector_pro',
    status: 'available',
    pastDeals: 3,
    priceIndicator: 'cheap',
    description: 'Rare CryptoPunk NFT with unique attributes. Verified authentic.',
    history: [
      { date: '2024-01-18', action: 'Listed', price: 4500 },
      { date: '2023-11-05', action: 'Purchased', price: 5200 },
    ]
  },
  {
    id: 'asset-3',
    name: '@crypto_king',
    category: 'Telegram Username',
    price: 890,
    owner: 'user_alpha',
    status: 'available',
    pastDeals: 15,
    priceIndicator: 'fair',
    description: 'Popular crypto-themed username with established reputation.',
    history: [
      { date: '2024-01-20', action: 'Listed', price: 890 },
    ]
  },
  {
    id: 'asset-4',
    name: 'Domain: tech.eth',
    category: 'ENS Domain',
    price: 3200,
    owner: 'domain_trader',
    status: 'in_deal',
    pastDeals: 5,
    priceIndicator: 'overpriced',
    description: 'Premium ENS domain with tech keyword. High visibility potential.',
    history: [
      { date: '2024-01-22', action: 'In Deal', price: 3200 },
      { date: '2024-01-15', action: 'Listed', price: 3200 },
    ]
  },
  {
    id: 'asset-5',
    name: 'Bored Ape #2341',
    category: 'NFT',
    price: 8900,
    owner: 'nft_master',
    status: 'available',
    pastDeals: 2,
    priceIndicator: 'fair',
    description: 'Authentic Bored Ape Yacht Club NFT with verified provenance.',
    history: [
      { date: '2024-01-19', action: 'Listed', price: 8900 },
    ]
  },
];

export const DealProvider = ({ children }) => {
  const [assets, setAssets] = useState(MOCK_ASSETS);
  const [deals, setDeals] = useState([]);
  const [userRole, setUserRole] = useState('buyer'); // buyer or seller
  const [currentDeal, setCurrentDeal] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const savedDeals = localStorage.getItem('corelia_deals');
    if (savedDeals) {
      setDeals(JSON.parse(savedDeals));
    }
    
    const savedAssets = localStorage.getItem('corelia_assets');
    if (savedAssets) {
      setAssets(JSON.parse(savedAssets));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('corelia_deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('corelia_assets', JSON.stringify(assets));
  }, [assets]);

  const getAssetById = (id) => {
    return assets.find(asset => asset.id === id);
  };

  const getDealById = (id) => {
    return deals.find(deal => deal.id === id);
  };

  const createDeal = (assetId, role = 'buyer') => {
    const asset = getAssetById(assetId);
    if (!asset) return null;

    const newDeal = {
      id: `deal-${Date.now()}`,
      assetId: asset.id,
      asset: asset,
      buyerRole: role === 'buyer',
      status: 'initiated', // initiated, asset_locked, payment_pending, confirmation, completed, disputed
      currentStep: 1,
      totalSteps: 4,
      steps: [
        { id: 1, label: 'Asset Locked', status: 'pending', timestamp: null },
        { id: 2, label: 'Payment Pending', status: 'pending', timestamp: null },
        { id: 3, label: 'Confirmation', status: 'pending', timestamp: null },
        { id: 4, label: 'Completed', status: 'pending', timestamp: null },
      ],
      buyer: role === 'buyer' ? 'You' : asset.owner,
      seller: role === 'seller' ? 'You' : asset.owner,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setDeals(prev => [...prev, newDeal]);
    setCurrentDeal(newDeal);
    setUserRole(role);

    // Update asset status
    setAssets(prev => prev.map(a => 
      a.id === assetId ? { ...a, status: 'in_deal' } : a
    ));

    return newDeal;
  };

  const updateDealStep = (dealId, step, status = 'completed') => {
    setDeals(prev => prev.map(deal => {
      if (deal.id === dealId) {
        const updatedSteps = deal.steps.map(s => 
          s.id === step ? { ...s, status, timestamp: new Date().toISOString() } : s
        );
        
        let newStatus = deal.status;
        let newCurrentStep = deal.currentStep;
        
        if (step === 1 && status === 'completed') {
          newStatus = 'asset_locked';
          newCurrentStep = 2;
        } else if (step === 2 && status === 'completed') {
          newStatus = 'payment_pending';
          newCurrentStep = 3;
        } else if (step === 3 && status === 'completed') {
          newStatus = 'confirmation';
          newCurrentStep = 4;
        } else if (step === 4 && status === 'completed') {
          newStatus = 'completed';
        }
        
        return {
          ...deal,
          steps: updatedSteps,
          status: newStatus,
          currentStep: newCurrentStep,
          updatedAt: new Date().toISOString(),
        };
      }
      return deal;
    }));
  };

  const completeDeal = (dealId) => {
    const deal = getDealById(dealId);
    if (!deal) return;

    // Mark all steps as completed
    setDeals(prev => prev.map(d => {
      if (d.id === dealId) {
        return {
          ...d,
          status: 'completed',
          currentStep: 4,
          steps: d.steps.map(s => ({ ...s, status: 'completed', timestamp: new Date().toISOString() })),
          completedAt: new Date().toISOString(),
        };
      }
      return d;
    }));

    // Update asset status to completed deal
    setAssets(prev => prev.map(a => 
      a.id === deal.assetId ? { ...a, status: 'available', pastDeals: (a.pastDeals || 0) + 1 } : a
    ));
  };

  const addAsset = (assetData) => {
    const newAsset = {
      id: `asset-${Date.now()}`,
      ...assetData,
      status: 'available',
      pastDeals: 0,
      owner: 'You',
      history: [
        { date: new Date().toISOString().split('T')[0], action: 'Listed', price: assetData.price },
      ],
    };
    
    setAssets(prev => [...prev, newAsset]);
    return newAsset;
  };

  return (
    <DealContext.Provider
      value={{
        assets,
        deals,
        userRole,
        currentDeal,
        getAssetById,
        getDealById,
        createDeal,
        updateDealStep,
        completeDeal,
        addAsset,
        setCurrentDeal,
      }}
    >
      {children}
    </DealContext.Provider>
  );
};
