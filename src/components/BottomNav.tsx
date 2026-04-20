import { NavLink } from 'react-router-dom';
import { Home, Grid, FileText, QrCode } from 'lucide-react';

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 pb-[env(safe-area-inset-bottom)] px-4 z-50">
      <div className="flex justify-between items-center h-16 max-w-md mx-auto">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full space-y-1 ${
              isActive ? 'text-black' : 'text-gray-400'
            }`
          }
        >
          <Home size={24} />
          <span className="text-[10px] font-medium">Home</span>
        </NavLink>
        
        <NavLink
          to="/categories"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full space-y-1 ${
              isActive ? 'text-black' : 'text-gray-400'
            }`
          }
        >
          <Grid size={24} />
          <span className="text-[10px] font-medium">Categories</span>
        </NavLink>
        
        <NavLink
          to="/quotation"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full space-y-1 ${
              isActive ? 'text-black' : 'text-gray-400'
            }`
          }
        >
          <FileText size={24} />
          <span className="text-[10px] font-medium">Quotation</span>
        </NavLink>

        <NavLink
          to="/qr"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full space-y-1 ${
              isActive ? 'text-black' : 'text-gray-400'
            }`
          }
        >
          <QrCode size={24} />
          <span className="text-[10px] font-medium">QR Link</span>
        </NavLink>
      </div>
    </div>
  );
}
