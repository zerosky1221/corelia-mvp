import { createContext, useContext, useState, useEffect } from 'react';

// ROLES
export const USER_ROLES = {
  BUYER: 'buyer',
  SELLER: 'seller',
  ARBITER: 'arbiter',
  OBSERVER: 'observer',
};

// DEAL STATE MACHINE
export const DEAL_STATES = {
  INIT: 'init',
  LOCKED: 'locked',
  PAYMENT_SENT: 'payment_sent',
  ASSET_TRANSFER: 'asset_transfer',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  DISPUTE: 'dispute',
  REVIEW: 'review',
  RESOLUTION: 'resolution',
  CANCELLED: 'cancelled',
};

// ASSET TYPES
export const ASSET_TYPES = {
  PHYSICAL: 'physical',
  DIGITAL: 'digital',
  HYBRID: 'hybrid',
  SERVICE: 'service',
};

// ASSET CATEGORIES
export const ASSET_CATEGORIES = {
  // Digital
  TELEGRAM_USERNAME: { type: ASSET_TYPES.DIGITAL, label: 'Telegram Username', verification: ['blockchain_hash', 'ownership_proof'] },
  TELEGRAM_GIFT: { type: ASSET_TYPES.DIGITAL, label: 'Telegram Gift', verification: ['blockchain_hash'] },
  TELEGRAM_STICKER: { type: ASSET_TYPES.DIGITAL, label: 'Telegram Sticker', verification: ['blockchain_hash'] },
  NFT: { type: ASSET_TYPES.DIGITAL, label: 'NFT', verification: ['blockchain_hash', 'smart_contract'] },
  ENS_DOMAIN: { type: ASSET_TYPES.DIGITAL, label: 'ENS Domain', verification: ['blockchain_hash', 'ownership_proof'] },
  DIGITAL_COLLECTIBLE: { type: ASSET_TYPES.DIGITAL, label: 'Digital Collectible', verification: ['blockchain_hash'] },
  
  // Physical
  CAR: { type: ASSET_TYPES.PHYSICAL, label: 'Car', verification: ['documents', 'photos', 'inspection'] },
  WATCH: { type: ASSET_TYPES.PHYSICAL, label: 'Watch', verification: ['certificate', 'photos'] },
  ART: { type: ASSET_TYPES.PHYSICAL, label: 'Art', verification: ['certificate', 'photos', 'expert_opinion'] },
  REAL_ESTATE: { type: ASSET_TYPES.PHYSICAL, label: 'Real Estate', verification: ['documents', 'inspection'] },
  
  // Hybrid
  NFT_PHYSICAL: { type: ASSET_TYPES.HYBRID, label: 'NFT + Physical', verification: ['blockchain_hash', 'photos', 'certificate'] },
  
  // Service (future)
  SERVICE: { type: ASSET_TYPES.SERVICE, label: 'Service', verification: ['contract'] },
};

// MOCK DATA with enhanced trust signals
const MOCK_ASSETS = [
  {
    id: 'asset-1',
    name: '@premium_handle',
    category: 'Telegram Username',
    categoryKey: 'TELEGRAM_USERNAME',
    assetType: ASSET_TYPES.DIGITAL,
    price: 1250,
    owner: 'trader_xyz',
    ownerTrustScore: 92,
    ownerRating: 4.8,
    ownerTotalDeals: 45,
    status: 'available',
    pastDeals: 8,
    priceIndicator: 'fair',
    description: 'Premium Telegram username with high memorability and brand potential.',
    blockchainHash: '0x7d8a9e2f3c4b5a6e1d9f8c7b2a3e5d6f',
    verificationStatus: 'verified',
    documents: ['ownership_proof'],
    history: [
      { date: '2024-01-15', action: 'Listed', price: 1250, hash: '0x7d8a9e2f' },
      { date: '2024-01-10', action: 'Purchased', price: 1100, hash: '0x3c4b5a6e' },
      { date: '2023-12-20', action: 'Listed', price: 1100, hash: '0x1d9f8c7b' },
    ]
  },
  {
    id: 'asset-2',
    name: 'CryptoPunk #7543',
    category: 'NFT',
    categoryKey: 'NFT',
    assetType: ASSET_TYPES.DIGITAL,
    price: 4500,
    owner: 'collector_pro',
    ownerTrustScore: 88,
    ownerRating: 4.9,
    ownerTotalDeals: 23,
    status: 'available',
    pastDeals: 3,
    priceIndicator: 'cheap',
    description: 'Rare CryptoPunk NFT with unique attributes. Verified authentic.',
    blockchainHash: '0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6',
    verificationStatus: 'verified',
    documents: ['smart_contract', 'authenticity'],
    history: [
      { date: '2024-01-18', action: 'Listed', price: 4500, hash: '0xa1b2c3d4' },
      { date: '2023-11-05', action: 'Purchased', price: 5200, hash: '0xe5f6a7b8' },
    ]
  },
  {
    id: 'asset-3',
    name: '@crypto_king',
    category: 'Telegram Username',
    categoryKey: 'TELEGRAM_USERNAME',
    assetType: ASSET_TYPES.DIGITAL,
    price: 890,
    owner: 'user_alpha',
    ownerTrustScore: 95,
    ownerRating: 5.0,
    ownerTotalDeals: 67,
    status: 'available',
    pastDeals: 15,
    priceIndicator: 'fair',
    description: 'Popular crypto-themed username with established reputation.',
    blockchainHash: '0xf1e2d3c4b5a6978869504132a3b4c5d6',
    verificationStatus: 'verified',
    documents: ['ownership_proof'],
    history: [
      { date: '2024-01-20', action: 'Listed', price: 890, hash: '0xf1e2d3c4' },
    ]
  },
  {
    id: 'asset-4',
    name: 'Domain: tech.eth',
    category: 'ENS Domain',
    categoryKey: 'ENS_DOMAIN',
    assetType: ASSET_TYPES.DIGITAL,
    price: 3200,
    owner: 'domain_trader',
    ownerTrustScore: 78,
    ownerRating: 4.2,
    ownerTotalDeals: 12,
    status: 'in_deal',
    pastDeals: 5,
    priceIndicator: 'overpriced',
    description: 'Premium ENS domain with tech keyword. High visibility potential.',
    blockchainHash: '0x9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d',
    verificationStatus: 'verified',
    documents: ['ownership_proof', 'blockchain_record'],
    history: [
      { date: '2024-01-22', action: 'In Deal', price: 3200, hash: '0x9a8b7c6d' },
      { date: '2024-01-15', action: 'Listed', price: 3200, hash: '0x5e4f3a2b' },
    ]
  },
  {
    id: 'asset-5',
    name: 'Bored Ape #2341',
    category: 'NFT',
    categoryKey: 'NFT',
    assetType: ASSET_TYPES.DIGITAL,
    price: 8900,
    owner: 'nft_master',
    ownerTrustScore: 91,
    ownerRating: 4.7,
    ownerTotalDeals: 34,
    status: 'available',
    pastDeals: 2,
    priceIndicator: 'fair',
    description: 'Authentic Bored Ape Yacht Club NFT with verified provenance.',
    blockchainHash: '0x3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e',
    verificationStatus: 'verified',
    documents: ['smart_contract', 'authenticity', 'provenance'],
    history: [
      { date: '2024-01-19', action: 'Listed', price: 8900, hash: '0x3b4c5d6e' },
    ]
  },
];

const DealContext = createContext();

export const useDeal = () => {
  const context = useContext(DealContext);
  if (!context) {
    throw new Error('useDeal must be used within a DealProvider');
  }
  return context;
};

export const DealProvider = ({ children }) => {
  const [assets, setAssets] = useState(MOCK_ASSETS);
  const [deals, setDeals] = useState([]);
  const [currentUser, setCurrentUser] = useState({
    id: 'user-001',
    name: 'You',
    role: USER_ROLES.BUYER,
    trustScore: 85,
    rating: 4.6,
    totalDeals: 12,
    verificationStatus: 'verified',
  });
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

    const savedUser = localStorage.getItem('corelia_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('corelia_deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('corelia_assets', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem('corelia_user', JSON.stringify(currentUser));
  }, [currentUser]);

  const getAssetById = (id) => {
    return assets.find(asset => asset.id === id);
  };

  const getDealById = (id) => {
    return deals.find(deal => deal.id === id);
  };

  const getUserRole = (dealId) => {
    const deal = getDealById(dealId);
    if (!deal) return null;
    return deal.buyerId === currentUser.id ? USER_ROLES.BUYER : USER_ROLES.SELLER;
  };

  const canPerformAction = (dealId, action) => {
    const deal = getDealById(dealId);
    if (!deal) return false;

    const userRole = getUserRole(dealId);
    const state = deal.state;

    // State machine permissions
    const permissions = {
      [DEAL_STATES.INIT]: {
        [USER_ROLES.BUYER]: ['cancel'],
        [USER_ROLES.SELLER]: ['lock_asset', 'cancel'],
      },
      [DEAL_STATES.LOCKED]: {
        [USER_ROLES.BUYER]: ['send_payment', 'cancel_with_penalty'],
        [USER_ROLES.SELLER]: ['cancel_with_refund'],
      },
      [DEAL_STATES.PAYMENT_SENT]: {
        [USER_ROLES.BUYER]: ['raise_dispute'],
        [USER_ROLES.SELLER]: ['confirm_payment', 'raise_dispute'],
      },
      [DEAL_STATES.ASSET_TRANSFER]: {
        [USER_ROLES.BUYER]: ['confirm_receipt', 'raise_dispute'],
        [USER_ROLES.SELLER]: ['raise_dispute'],
      },
      [DEAL_STATES.CONFIRMED]: {
        [USER_ROLES.BUYER]: [],
        [USER_ROLES.SELLER]: [],
      },
      [DEAL_STATES.DISPUTE]: {
        [USER_ROLES.BUYER]: ['provide_evidence'],
        [USER_ROLES.SELLER]: ['provide_evidence'],
        [USER_ROLES.ARBITER]: ['review', 'resolve'],
      },
    };

    return permissions[state]?.[userRole]?.includes(action) || false;
  };

  const createDeal = (assetId, role = USER_ROLES.BUYER) => {
    const asset = getAssetById(assetId);
    if (!asset) return null;

    const isBuyer = role === USER_ROLES.BUYER;

    const newDeal = {
      id: `deal-${Date.now()}`,
      assetId: asset.id,
      asset: asset,
      buyerId: isBuyer ? currentUser.id : 'other-user',
      sellerId: isBuyer ? 'other-user' : currentUser.id,
      buyer: isBuyer ? currentUser.name : asset.owner,
      seller: isBuyer ? asset.owner : currentUser.name,
      state: DEAL_STATES.INIT,
      currentStep: 1,
      totalSteps: 4,
      steps: [
        { id: 1, label: 'Asset Locked', state: DEAL_STATES.LOCKED, status: 'pending', timestamp: null, by: null },
        { id: 2, label: 'Payment Sent', state: DEAL_STATES.PAYMENT_SENT, status: 'pending', timestamp: null, by: null },
        { id: 3, label: 'Asset Transfer', state: DEAL_STATES.ASSET_TRANSFER, status: 'pending', timestamp: null, by: null },
        { id: 4, label: 'Completed', state: DEAL_STATES.COMPLETED, status: 'pending', timestamp: null, by: null },
      ],
      commission: asset.price * 0.015, // 1.5% commission
      totalAmount: asset.price + (asset.price * 0.015),
      escrowStatus: 'pending',
      timeline: [
        { timestamp: new Date().toISOString(), event: 'Deal initiated', actor: isBuyer ? 'buyer' : 'seller' }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setDeals(prev => [...prev, newDeal]);
    setCurrentDeal(newDeal);

    // Update asset status
    setAssets(prev => prev.map(a => 
      a.id === assetId ? { ...a, status: 'in_deal' } : a
    ));

    return newDeal;
  };

  const transitionDealState = (dealId, newState, actor = 'system') => {
    setDeals(prev => prev.map(deal => {
      if (deal.id === dealId) {
        const timeline = [
          ...deal.timeline,
          { timestamp: new Date().toISOString(), event: `State changed to ${newState}`, actor }
        ];

        return {
          ...deal,
          state: newState,
          timeline,
          updatedAt: new Date().toISOString(),
        };
      }
      return deal;
    }));
  };

  const updateDealStep = (dealId, step, status = 'completed') => {
    const deal = getDealById(dealId);
    if (!deal) return;

    const userRole = getUserRole(dealId);

    setDeals(prev => prev.map(d => {
      if (d.id === dealId) {
        const updatedSteps = d.steps.map(s => 
          s.id === step ? { ...s, status, timestamp: new Date().toISOString(), by: userRole } : s
        );
        
        let newState = d.state;
        let newCurrentStep = d.currentStep;
        let escrowStatus = d.escrowStatus;
        
        if (step === 1 && status === 'completed') {
          newState = DEAL_STATES.LOCKED;
          newCurrentStep = 2;
          escrowStatus = 'locked';
        } else if (step === 2 && status === 'completed') {
          newState = DEAL_STATES.PAYMENT_SENT;
          newCurrentStep = 3;
          escrowStatus = 'payment_received';
        } else if (step === 3 && status === 'completed') {
          newState = DEAL_STATES.ASSET_TRANSFER;
          newCurrentStep = 4;
        } else if (step === 4 && status === 'completed') {
          newState = DEAL_STATES.COMPLETED;
          escrowStatus = 'released';
        }

        const timeline = [
          ...d.timeline,
          { timestamp: new Date().toISOString(), event: `Step ${step} completed`, actor: userRole }
        ];
        
        return {
          ...d,
          steps: updatedSteps,
          state: newState,
          currentStep: newCurrentStep,
          escrowStatus,
          timeline,
          updatedAt: new Date().toISOString(),
        };
      }
      return d;
    }));
  };

  const raiseDispute = (dealId, reason, evidence = []) => {
    setDeals(prev => prev.map(deal => {
      if (deal.id === dealId) {
        const timeline = [
          ...deal.timeline,
          { timestamp: new Date().toISOString(), event: 'Dispute raised', actor: getUserRole(dealId), details: reason }
        ];

        return {
          ...deal,
          state: DEAL_STATES.DISPUTE,
          dispute: {
            reason,
            raisedBy: getUserRole(dealId),
            raisedAt: new Date().toISOString(),
            evidence,
            status: 'pending_review',
          },
          timeline,
          updatedAt: new Date().toISOString(),
        };
      }
      return deal;
    }));
  };

  const completeDeal = (dealId) => {
    const deal = getDealById(dealId);
    if (!deal) return;

    setDeals(prev => prev.map(d => {
      if (d.id === dealId) {
        const timeline = [
          ...d.timeline,
          { timestamp: new Date().toISOString(), event: 'Deal completed successfully', actor: 'system' }
        ];

        return {
          ...d,
          state: DEAL_STATES.COMPLETED,
          currentStep: 4,
          escrowStatus: 'released',
          steps: d.steps.map(s => ({ ...s, status: 'completed', timestamp: new Date().toISOString() })),
          completedAt: new Date().toISOString(),
          timeline,
        };
      }
      return d;
    }));

    // Update asset status and seller stats
    setAssets(prev => prev.map(a => 
      a.id === deal.assetId ? { 
        ...a, 
        status: 'sold', 
        pastDeals: (a.pastDeals || 0) + 1,
        ownerTotalDeals: (a.ownerTotalDeals || 0) + 1,
      } : a
    ));
  };

  const addAsset = (assetData) => {
    const categoryInfo = ASSET_CATEGORIES[assetData.categoryKey] || {};
    
    const newAsset = {
      id: `asset-${Date.now()}`,
      ...assetData,
      assetType: categoryInfo.type || ASSET_TYPES.DIGITAL,
      status: 'available',
      pastDeals: 0,
      owner: currentUser.name,
      ownerTrustScore: currentUser.trustScore,
      ownerRating: currentUser.rating,
      ownerTotalDeals: currentUser.totalDeals,
      blockchainHash: `0x${Math.random().toString(16).substr(2, 32)}`,
      verificationStatus: 'pending',
      documents: [],
      history: [
        { date: new Date().toISOString().split('T')[0], action: 'Listed', price: assetData.price, hash: `0x${Math.random().toString(16).substr(2, 8)}` },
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
        currentUser,
        currentDeal,
        getAssetById,
        getDealById,
        getUserRole,
        canPerformAction,
        createDeal,
        transitionDealState,
        updateDealStep,
        raiseDispute,
        completeDeal,
        addAsset,
        setCurrentDeal,
        setCurrentUser,
        DEAL_STATES,
        USER_ROLES,
        ASSET_TYPES,
        ASSET_CATEGORIES,
      }}
    >
      {children}
    </DealContext.Provider>
  );
};
