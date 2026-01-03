import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import EntryScreen from '@/pages/EntryScreen';
import MarketplaceScreen from '@/pages/MarketplaceScreen';
import AssetDetailScreen from '@/pages/AssetDetailScreen';
import DealScreen from '@/pages/DealScreen';
import CompletionScreen from '@/pages/CompletionScreen';
import ListAssetScreen from '@/pages/ListAssetScreen';
import DealHistoryScreen from '@/pages/DealHistoryScreen';
import ProfileScreen from '@/pages/ProfileScreen';
import { DealProvider } from '@/context/DealContext';
import '@/App.css';

function App() {
  return (
    <DealProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<EntryScreen />} />
            <Route path="/marketplace" element={<MarketplaceScreen />} />
            <Route path="/asset/:id" element={<AssetDetailScreen />} />
            <Route path="/deal/:id" element={<DealScreen />} />
            <Route path="/completion/:id" element={<CompletionScreen />} />
            <Route path="/list-asset" element={<ListAssetScreen />} />
            <Route path="/history" element={<DealHistoryScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" />
      </div>
    </DealProvider>
  );
}

export default App;
