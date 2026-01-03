import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import TestScreen from '@/pages/TestScreen';
import EntryScreen from '@/pages/EntryScreen';
import MarketplaceScreen from '@/pages/MarketplaceScreen';
import AssetDetailScreen from '@/pages/AssetDetailScreen';
import DealScreen from '@/pages/DealScreen';
import CompletionScreen from '@/pages/CompletionScreen';
import ListAssetScreen from '@/pages/ListAssetScreen';
import DealHistoryScreen from '@/pages/DealHistoryScreen';
import { DealProvider } from '@/context/DealContext';
import '@/App.css';

function App() {
  return (
    <DealProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/test" element={<TestScreen />} />
            <Route path="/" element={<EntryScreen />} />
            <Route path="/marketplace" element={<MarketplaceScreen />} />
            <Route path="/asset/:id" element={<AssetDetailScreen />} />
            <Route path="/deal/:id" element={<DealScreen />} />
            <Route path="/completion/:id" element={<CompletionScreen />} />
            <Route path="/list-asset" element={<ListAssetScreen />} />
            <Route path="/history" element={<DealHistoryScreen />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" />
      </div>
    </DealProvider>
  );
}

export default App;
