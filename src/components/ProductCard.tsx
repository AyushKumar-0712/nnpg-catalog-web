import { useState } from 'react';
import type { Product } from '../types';
import { useCartStore } from '../store/cartStore';
import { ImageIcon, Plus, Minus } from 'lucide-react';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  horizontal?: boolean;
}

export default function ProductCard({ product, horizontal = false }: ProductCardProps) {
  const [qty, setQty] = useState<number>(1);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    if (qty > 0) {
      addToCart(product, qty);
      toast.success(`${qty}x ${product.name} added to cart!`);
      setQty(1); // reset after add
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value);
    if (isNaN(val) || val < 1) val = 1;
    setQty(val);
  };

  if (horizontal) {
    return (
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
        {/* Image */}
        <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0 border border-gray-100">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <ImageIcon size={28} className="text-gray-300" />
          )}
        </div>

        {/* Info & Controls */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-[#1e293b] leading-snug mb-0.5">{product.name}</h3>
          <div className="flex items-baseline space-x-1 mb-3">
            <span className="text-base font-black text-[#1e293b]">₹{Number(product.sales_price).toFixed(2)}</span>
            <span className="text-xs text-gray-400 font-medium tracking-wide">/ {product.unit}</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Qty control */}
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-1 border border-gray-100 w-28 flex-shrink-0">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-black transition"
              >
                <Minus size={14} />
              </button>
              <input
                type="number"
                value={qty}
                onChange={handleInputChange}
                className="w-10 text-center text-sm font-bold bg-transparent outline-none focus:ring-0 appearance-none"
                style={{ WebkitAppearance: 'none', margin: 0 }}
              />
              <button
                onClick={() => setQty(qty + 1)}
                className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-black transition"
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-[#1e293b] text-white py-2 rounded-xl text-xs font-bold tracking-wider hover:bg-[#0f172a] active:scale-[0.98] transition shadow-md"
            >
              ADD TO CART
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="aspect-square bg-gray-50 rounded-xl mb-3 overflow-hidden flex items-center justify-center">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <ImageIcon size={32} className="text-gray-300" />
        )}
      </div>
      
      <div className="flex-1 flex flex-col">
        <h3 className="text-sm font-bold text-[#1e293b] leading-snug mb-1">{product.name}</h3>
        <div className="flex items-baseline space-x-1 mb-3">
          <span className="text-lg font-black text-[#1e293b]">₹{Number(product.sales_price).toFixed(2)}</span>
          <span className="text-xs text-gray-400 font-medium tracking-wide">/ {product.unit}</span>
        </div>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between bg-gray-50 rounded-lg p-1.5 mb-3 border border-gray-100">
            <button 
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-black transition"
            >
              <Minus size={16} />
            </button>
            <input 
              type="number" 
              value={qty}
              onChange={handleInputChange}
              className="w-12 text-center text-sm font-bold bg-transparent outline-none focus:ring-0 appearance-none"
              style={{ WebkitAppearance: 'none', margin: 0 }}
            />
            <button 
              onClick={() => setQty(qty + 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-black transition"
            >
              <Plus size={16} />
            </button>
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="w-full bg-[#1e293b] text-white py-3 rounded-xl text-xs font-bold tracking-wider hover:bg-[#0f172a] active:scale-[0.98] transition shadow-md"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}
