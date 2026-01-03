import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import TestScreen from '@/pages/TestScreen';
import '@/App.css';

function App() {
  return (
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="*" element={<TestScreen />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" />
      </div>
  );
}

export default App;
