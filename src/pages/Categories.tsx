import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Category, Product, Company } from '../types';
import ProductCard from '../components/ProductCard';
import { ChevronDown, Printer, List } from 'lucide-react';

export default function Categories() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedCategoryId) {
      fetchCategoryProducts(selectedCategoryId);
    } else {
      setProducts([]);
    }
  }, [selectedCategoryId]);

  const fetchInitialData = async () => {
    // Fetch companies
    const { data: companiesData } = await supabase.from('companies').select('*').order('name');
    if (companiesData && companiesData.length > 0) {
      setCompanies(companiesData as Company[]);
      const defaultCompany = companiesData[0].id;
      setSelectedCompanyId(defaultCompany);
      fetchCategoriesForCompany(defaultCompany);
    }
  };

  const fetchCategoriesForCompany = async (companyId: string) => {
    const { data } = await supabase
      .from('categories')
      .select('*')
      .eq('company_id', companyId)
      .order('name');
      
    if (data && data.length > 0) {
      setCategories(data as Category[]);
      setSelectedCategoryId(data[0].id);
    } else {
      setCategories([]);
      setSelectedCategoryId('');
    }
  };

  const handleCompanyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const cid = e.target.value;
    setSelectedCompanyId(cid);
    fetchCategoriesForCompany(cid);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategoryId(e.target.value);
  };

  const fetchCategoryProducts = async (categoryId: string) => {
    setLoading(true);
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('category_id', categoryId)
      .order('order_index');
      
    if (data) setProducts(data as Product[]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col relative pb-6 px-4 pt-6">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xs font-bold tracking-widest text-[#64748b] uppercase">Companies</h3>
        <div className="flex space-x-3 text-[#1e293b]">
          <Printer size={20} />
          <List size={20} />
        </div>
      </div>
      
      <div className="relative mb-6">
        <select 
          value={selectedCompanyId} 
          onChange={handleCompanyChange}
          className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-base font-bold rounded-2xl py-4 flex pl-4 pr-10 shadow-sm outline-none"
        >
          {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
          <ChevronDown size={20} />
        </div>
      </div>

      <h3 className="text-xs font-bold tracking-widest text-[#64748b] uppercase mb-2">Categories</h3>
      <div className="relative mb-6">
        <select 
          value={selectedCategoryId} 
          onChange={handleCategoryChange}
          className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-base font-bold rounded-2xl py-4 flex pl-4 pr-10 shadow-sm outline-none"
        >
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          {categories.length === 0 && <option value="">No categories found</option>}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
          <ChevronDown size={20} />
        </div>
      </div>

      {selectedCategoryId && (
        <div className="mt-2">
          {loading ? (
            <div className="flex justify-center items-center h-40">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e293b]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
               {products.map((product) => (
                  <ProductCard key={product.id} product={product} horizontal />
               ))}
               {products.length === 0 && (
                  <div className="col-span-1 text-center text-gray-500 py-10 font-medium">
                    No products found in this category
                  </div>
               )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
