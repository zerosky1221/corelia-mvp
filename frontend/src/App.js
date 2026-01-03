import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import TestScreen from '@/pages/TestScreen';
// import EntryScreen from '@/pages/EntryScreen';
// import MarketplaceScreen from '@/pages/MarketplaceScreen';
// import AssetDetailScreen from '@/pages/AssetDetailScreen';
// import DealScreen from '@/pages/DealScreen';
// import CompletionScreen from '@/pages/CompletionScreen';
// import ListAssetScreen from '@/pages/ListAssetScreen';
// import DealHistoryScreen from '@/pages/DealHistoryScreen';
// import { DealProvider } from '@/context/DealContext';
import '@/App.css';

function App() {
  return (
    // <DealProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="*" element={<TestScreen />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" />
      </div>
    // </DealProvider>
  );
}

export default App;
