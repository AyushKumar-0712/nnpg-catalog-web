import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Quotation from './pages/Quotation';
import QRCodePage from './pages/QRCodePage';
import { Home as HomeIcon, Grid, ShoppingCart, QrCode } from 'lucide-react';
import { Toaster } from 'react-hot-toast';

function TopBar() {
  return (
    <div className="bg-[#1e293b] text-white px-4 py-3 flex items-center justify-between shadow-md">
      <div className="flex-1"></div>
      <h1 className="text-xl font-black tracking-widest text-white">ASIAN</h1>
      <div className="flex-1 flex justify-end">
        <div className="w-8 h-8 rounded-full border border-teal-400 flex items-center justify-center">
          <span className="text-teal-400 font-bold text-sm">A</span>
        </div>
      </div>
    </div>
  );
}

function BottomNav() {
  return (
    <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 pb-[env(safe-area-inset-bottom)] px-2 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-between items-center h-16 max-w-md mx-auto">
        <NavLink to="/" end className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-teal-600 font-bold' : 'text-gray-400'}`}>
          {({ isActive }) => (
            <>
              <HomeIcon size={22} className={isActive ? 'fill-current' : ''} />
              <span className="text-[10px] uppercase tracking-wider font-semibold">Home</span>
            </>
          )}
        </NavLink>
        <NavLink to="/categories" className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-teal-600 font-bold' : 'text-gray-400'}`}>
          {({ isActive }) => (
            <>
              <Grid size={22} className={isActive ? 'fill-current' : ''} />
              <span className="text-[10px] uppercase tracking-wider font-semibold">Categories</span>
            </>
          )}
        </NavLink>
        <NavLink to="/quotation" className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-teal-600 font-bold' : 'text-gray-400'}`}>
          {({ isActive }) => (
            <>
              <ShoppingCart size={22} className={isActive ? 'fill-current' : ''} />
              <span className="text-[10px] uppercase tracking-wider font-semibold">Cart</span>
            </>
          )}
        </NavLink>
        <NavLink to="/qr" className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-teal-600 font-bold' : 'text-gray-400'}`}>
          {({ isActive }) => (
            <>
              <QrCode size={22} className={isActive ? 'fill-current' : ''} />
              <span className="text-[10px] uppercase tracking-wider font-semibold">QR Link</span>
            </>
          )}
        </NavLink>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 flex justify-center pb-20">
        <div className="w-full max-w-md bg-white shadow-2xl min-h-screen flex flex-col relative text-gray-900">
          <Toaster position="top-center" toastOptions={{ style: { background: '#1e293b', color: '#fff', fontSize: '14px', borderRadius: '1rem' } }} />
          <TopBar />
          <main className="flex-1 w-full bg-white relative overflow-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/quotation" element={<Quotation />} />
              <Route path="/qr" element={<QRCodePage />} />
            </Routes>
          </main>
        </div>
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;
