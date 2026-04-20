import { useCartStore } from '../store/cartStore';
import { Trash2, Plus, Minus, ImageIcon } from 'lucide-react';

export default function Quotation() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCartStore();

  const handleInputChange = (productId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value);
    if (isNaN(val) || val < 1) val = 1;
    updateQuantity(productId, val);
  };

  const total = getTotalPrice();

  return (
    <div className="flex flex-col h-full bg-white min-h-[calc(100vh-128px)]">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-1">Quotation</h1>
        <p className="text-xs font-bold text-gray-500 tracking-widest uppercase">
          {items.length} ITEMS PREPARED
        </p>
      </div>

      <div className="flex-1 px-5 pt-4 pb-32">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.productId} className="bg-white rounded-[1.5rem] p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center flex-shrink-0 border border-gray-50">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={24} className="text-gray-300" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-[15px] font-bold text-[#1e293b] leading-tight pr-2">
                    {item.productName}
                  </h3>
                  <span className="text-[15px] font-black text-[#1e293b]">
                    ₹{item.netPrice.toFixed(2)}
                  </span>
                </div>
                <div className="text-xs text-gray-400 font-medium mb-3">
                  Unit: {item.unit}
                </div>
                
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center justify-between bg-gray-50 rounded-xl px-1 py-1 border border-gray-100 w-28">
                    <button 
                      onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                      className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-black transition"
                    >
                      <Minus size={14} />
                    </button>
                    <input 
                      type="number" 
                      value={item.quantity}
                      onChange={(e) => handleInputChange(item.productId, e)}
                      className="w-10 text-center text-sm font-bold bg-transparent outline-none focus:ring-0 appearance-none p-0"
                      style={{ WebkitAppearance: 'none', margin: 0 }}
                    />
                    <button 
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-black transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                  >
                    <Trash2 size={20} className="fill-current" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {items.length > 0 && (
            <button 
              onClick={clearCart}
              className="mt-6 w-full py-4 px-4 bg-white border border-gray-200 text-[#64748b] rounded-2xl font-bold text-xs tracking-widest uppercase hover:bg-gray-50 transition"
            >
              Clear Cart Session
            </button>
          )}

          {items.length === 0 && (
            <div className="text-center text-gray-500 py-20 font-medium">
              No items added to quotation.
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-[64px] left-0 right-0 max-w-md mx-auto w-full px-4 mb-2 pointer-events-none">
        <div className="bg-[#1e293b] text-white rounded-[2rem] p-6 shadow-2xl pointer-events-auto">
          <h2 className="text-2xl font-bold mb-4 tracking-tight">Estimate Summary</h2>
          <div className="flex justify-between items-baseline">
            <span className="text-[15px] font-medium text-gray-300">Subtotal</span>
            <span className="text-3xl font-black">₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
