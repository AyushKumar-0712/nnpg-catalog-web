import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Product } from '../types';
import { Search, ListFilter } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('order_index', { ascending: true });
    
    if (data) setProducts(data as Product[]);
    if (error) console.error(error);
    setLoading(false);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col relative pb-6">
      <div className="sticky top-0 z-10 bg-white px-4 py-4 mb-2 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={20} className="text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-100 rounded-xl leading-5 bg-white shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1e293b] sm:text-base font-medium transition duration-150 ease-in-out"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="h-[48px] w-[48px] bg-[#1e293b] text-white rounded-xl flex items-center justify-center shadow-md">
            <ListFilter size={24} />
          </button>
        </div>
      </div>

      <div className="px-4">
        <div className="mb-4">
          <h4 className="text-xs font-bold text-teal-700 tracking-wider uppercase mb-1">Featured Inventory</h4>
          <div className="flex justify-between items-baseline">
            <h2 className="text-3xl font-black text-[#1y293b] tracking-tight">Curated Picks</h2>
            <span className="text-sm font-bold text-teal-700 cursor-pointer hover:underline">See all</span>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-40">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e293b]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {filteredProducts.length === 0 && (
              <div className="col-span-2 text-center text-gray-500 py-10 font-medium">
                No products found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
