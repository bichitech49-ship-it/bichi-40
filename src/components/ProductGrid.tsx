import React, { useState, useMemo } from 'react';
import { 
  SlidersHorizontal, 
  ArrowUpDown, 
  RotateCcw, 
  Search, 
  Grid, 
  List, 
  Check, 
  Sparkles,
  MapPin
} from 'lucide-react';
import { Product, Category, FilterOptions } from '../types';
import { ProductCard } from './ProductCard';
import { formatNaira } from '../utils/whatsapp';

interface ProductGridProps {
  products: Product[];
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  cartItemIds: string[];
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onOpenQuoteModal: () => void;
  onOpenStoreInfo: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  cartItemIds,
  wishlistIds,
  onToggleWishlist,
  onOpenQuoteModal,
  onOpenStoreInfo,
}) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedCondition, setSelectedCondition] = useState<string>('all');
  const [sortBy, setSortBy] = useState<FilterOptions['sortBy']>('featured');
  const [priceRange, setPriceRange] = useState<number>(2000000);
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);

  // Extract available brands
  const brands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (activeCategory === 'all' || p.category === activeCategory) {
        set.add(p.brand);
      }
    });
    return Array.from(set).sort();
  }, [products, activeCategory]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (activeCategory !== 'all' && p.category !== activeCategory) {
          return false;
        }
        // Brand filter
        if (selectedBrand !== 'all' && p.brand !== selectedBrand) {
          return false;
        }
        // Condition filter
        if (selectedCondition !== 'all' && p.condition !== selectedCondition) {
          return false;
        }
        // Price filter
        if (p.price > priceRange) {
          return false;
        }
        // Stock filter
        if (onlyInStock && !p.inStock) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'discount') {
          const discA = a.originalPrice ? a.originalPrice - a.price : 0;
          const discB = b.originalPrice ? b.originalPrice - b.price : 0;
          return discB - discA;
        }
        // Default: featured first
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, activeCategory, selectedBrand, selectedCondition, priceRange, onlyInStock, sortBy]);

  const resetFilters = () => {
    setSelectedBrand('all');
    setSelectedCondition('all');
    setSortBy('featured');
    setPriceRange(2000000);
    setOnlyInStock(false);
  };

  const hasActiveFilters =
    selectedBrand !== 'all' ||
    selectedCondition !== 'all' ||
    priceRange < 2000000 ||
    onlyInStock ||
    sortBy !== 'featured';

  return (
    <section id="catalog-section" className="py-10 px-4 sm:px-6 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-1">
            <span>Makama Road Store Inventory</span>
            <span>•</span>
            <span>Kaduna, Nigeria</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {activeCategory === 'all' ? 'All Computers & Gadgets' : `${activeCategory.toUpperCase()} Selection`}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Showing <span className="text-white font-bold">{filteredProducts.length}</span> verified gadgets ready for in-store pickup or delivery.
          </p>
        </div>

        {/* Sort and Filter Toggles */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Mobile Filter Trigger */}
          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="md:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold"
          >
            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
            <span>Filters {hasActiveFilters && '(Active)'}</span>
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 bg-slate-800/90 border border-slate-700 rounded-xl px-3 py-1.5 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400 hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as FilterOptions['sortBy'])}
              className="bg-transparent text-white font-semibold outline-none cursor-pointer text-xs"
            >
              <option value="featured" className="bg-slate-900 text-white">Featured Deals</option>
              <option value="price-asc" className="bg-slate-900 text-white">Price: Low to High</option>
              <option value="price-desc" className="bg-slate-900 text-white">Price: High to Low</option>
              <option value="rating" className="bg-slate-900 text-white">Highest Rated</option>
              <option value="discount" className="bg-slate-900 text-white">Biggest Discounts</option>
            </select>
          </div>

          {/* Reset Filters */}
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold hover:bg-rose-500/20 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Desktop Sidebar Filters */}
        <aside className={`lg:col-span-3 ${showFiltersMobile ? 'block' : 'hidden lg:block'} space-y-6 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 h-fit backdrop-blur-md sticky top-24`}>
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
              <span>Filter Catalog</span>
            </h3>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs text-rose-400 hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Brand Filter */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Brand
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedBrand('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  selectedBrand === 'all'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                All Brands
              </button>
              {brands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    selectedBrand === brand
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Condition Filter */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Condition
            </label>
            <div className="space-y-1.5">
              {[
                { id: 'all', label: 'All Conditions' },
                { id: 'Brand New', label: 'Brand New (Sealed Box)' },
                { id: 'UK Used (Grade A+)', label: 'UK Used (Grade A+ Pristine)' },
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCondition(c.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    selectedCondition === c.id
                      ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/40 font-semibold'
                      : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800 border border-transparent'
                  }`}
                >
                  <span>{c.label}</span>
                  {selectedCondition === c.id && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Max Budget
              </label>
              <span className="text-xs font-extrabold text-cyan-400">
                {formatNaira(priceRange)}
              </span>
            </div>
            <input
              type="range"
              min={25000}
              max={2000000}
              step={25000}
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 cursor-pointer h-1.5 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>₦25,000</span>
              <span>₦2,000,000+</span>
            </div>
          </div>

          {/* In Stock Only Toggle */}
          <div className="pt-2 border-t border-slate-800">
            <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-300 select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-cyan-500/20"
              />
              <span>In Stock at Kaduna Store Only</span>
            </label>
          </div>

          {/* Store Reassurance Box */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs space-y-2">
            <div className="font-bold text-white flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Visit Kaduna Shop</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Er 9 Makama Road, Unguwar Kanawa. Test before you pay!
            </p>
            <button
              onClick={onOpenStoreInfo}
              className="text-[11px] text-cyan-400 hover:underline font-semibold"
            >
              Get directions & hours →
            </button>
          </div>

        </aside>

        {/* Product Cards Grid */}
        <main className="lg:col-span-9">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={onSelectProduct}
                  onAddToCart={onAddToCart}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  isInCart={cartItemIds.includes(product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">No matching gadgets found</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                We couldn't find gadgets matching your specific filter criteria. You can reset filters or request a custom laptop quote.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
                >
                  Reset Filters
                </button>
                <button
                  onClick={onOpenQuoteModal}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-semibold text-xs"
                >
                  Request Custom Quote on WhatsApp
                </button>
              </div>
            </div>
          )}
        </main>

      </div>
    </section>
  );
};
