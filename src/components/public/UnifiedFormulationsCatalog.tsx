import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Product, Category } from '../../lib/types';
import { getProductSlug } from '../../lib/seo';
import { 
  Search, 
  ArrowUpDown, 
  X, 
  FileText, 
  Sparkles, 
  PackageCheck, 
  ArrowRight, 
  Eye, 
  CheckCircle2,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

interface UnifiedFormulationsCatalogProps {
  products: Product[];
  categories: Category[];
  onSelect: (product: Product) => void;
  onRequestQuote: (product: Product) => void;
  onOpenBulkRfq: () => void;
}

export const UnifiedFormulationsCatalog: React.FC<UnifiedFormulationsCatalogProps> = ({
  products,
  categories,
  onSelect,
  onRequestQuote,
  onOpenBulkRfq
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'recommended' | 'name-asc' | 'name-desc' | 'strength' | 'category'>('recommended');

  // Extract category names list (with 'All' at the beginning)
  const categoryNames = useMemo(() => {
    const names = ['All'];
    categories.forEach(cat => {
      if (!names.includes(cat.name)) {
        names.push(cat.name);
      }
    });
    // Also include any categories present in products that might not be in categories list
    products.forEach(p => {
      if (p.category && !names.includes(p.category)) {
        names.push(p.category);
      }
    });
    return names;
  }, [categories, products]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    // 1. Filter
    const filtered = products.filter(product => {
      const matchesCategory = 
        selectedCategory === 'All' || product.category === selectedCategory;

      const matchesSearch = 
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.genericName.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.strength.toLowerCase().includes(query) ||
        product.indications.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        (product.pharmacopeia && product.pharmacopeia.toLowerCase().includes(query)) ||
        product.exportMarkets.some(m => m.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });

    // 2. Sort
    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'strength':
          return a.strength.localeCompare(b.strength);
        case 'category':
          return a.category.localeCompare(b.category);
        case 'recommended':
        default:
          return 0; // maintain original curated order
      }
    });
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('recommended');
  };

  return (
    <section 
      id="catalog" 
      className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full scroll-mt-20"
      aria-label="Formulations Portfolio and Product Catalog"
    >
      {/* Anchor targets to cleanly redirect legacy links to this unified section */}
      <span id="core-products" className="scroll-mt-24 pointer-events-none opacity-0" />
      <span id="recommended" className="scroll-mt-24 pointer-events-none opacity-0" />
      <span id="formulations" className="scroll-mt-24 pointer-events-none opacity-0" />

      {/* Main Container Card matching SensIQ Editorial Aesthetic */}
      <div className="bg-white rounded-[28px] sm:rounded-[44px] p-4 sm:p-10 lg:p-12 border border-[#DFDCD4] shadow-sm space-y-6 sm:space-y-8">
        
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 pb-5 sm:pb-6 border-b border-[#EFECE5]">
          <div className="space-y-2 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F3EC] border border-[#DFDCD4] text-[10px] font-mono uppercase font-bold text-[#4A463B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E2CA40]" />
              <span>PHARMACEUTICAL PRODUCTS PORTFOLIO</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold text-[#141414] font-['Plus_Jakarta_Sans'] tracking-tight leading-tight">
              Pharmaceutical Products Portfolio
            </h2>

            <p className="text-xs sm:text-sm text-[#635F55] leading-relaxed">
              Explore the official pharmaceutical portfolio of <strong className="font-semibold text-[#141414]">ADIVARI PHARMACEUTICALS PRIVATE LIMITED</strong> across multiple therapeutic categories, including tablets, capsules, injectables, critical care medicines, anti-infectives, and specialty healthcare solutions.
            </p>
          </div>

          {/* Top Right Action Button */}
          <div className="flex items-center gap-3 shrink-0 w-full lg:w-auto">
            <button
              onClick={onOpenBulkRfq}
              className="w-full sm:w-auto btn-sensiq-black text-xs py-3 px-6 font-semibold flex items-center justify-center gap-2 shadow-sm whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Submit Bulk RFQ</span>
            </button>
          </div>
        </div>

        {/* Portfolio Visual Showcase Banner: Tablets, Capsules, Injectables, Critical Care with Botanical Theme */}
        <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden border border-[#DFDCD4] bg-[#FAF9F5] shadow-xs group">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[24/9] w-full overflow-hidden bg-[#FAF8F4]">
            <img 
              src="/images/portfolio-showcase-banner.jpg" 
              alt="ADIVARI PHARMACEUTICALS - Tablets, Capsules, Sterile Injectables, Critical Care, Anti-Infectives Portfolio"
              className="w-full h-full object-cover object-center transform group-hover:scale-[1.015] transition-transform duration-700 ease-out"
            />
            {/* Soft subtle gradient scrim for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
            
            {/* Category Badges Overlay */}
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-5 right-3 sm:right-5 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#141414] text-[10px] sm:text-xs font-semibold shadow-xs border border-white/60">
                  Tablets &amp; Capsules
                </span>
                <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#141414] text-[10px] sm:text-xs font-semibold shadow-xs border border-white/60">
                  Sterile Injectables
                </span>
                <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#141414] text-[10px] sm:text-xs font-semibold shadow-xs border border-white/60">
                  Critical Care &amp; Anti-Infectives
                </span>
              </div>
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E2CA40]" />
                <span>WHO-GMP Validated Formulations</span>
              </span>
            </div>
          </div>
        </div>

        {/* Filter, Search & Sort Control Toolbar */}
        <div className="space-y-4">
          
          {/* Row 1: Search & Sort Dropdown */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8A857A] absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by brand name, active molecule, indication, USP..."
                className="w-full bg-[#FAF9F5] border border-[#DFDCD4] text-[#141414] rounded-full pl-9 pr-8 py-2.5 text-xs focus:outline-none focus:border-[#141414] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-[#8A857A] hover:text-[#141414]"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort & Counter Controls */}
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-[11px] sm:text-xs font-mono text-[#7A7569]">
                Showing <strong className="text-[#141414]">{filteredAndSortedProducts.length}</strong> of {products.length}
              </span>

              {/* Sort Dropdown */}
              <div className="relative flex items-center gap-1.5 sm:gap-2 bg-[#FAF9F5] border border-[#DFDCD4] rounded-full px-3 py-1.5 text-xs shrink-0">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#8A857A] shrink-0" />
                <span className="text-[#7A7569] font-medium hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-[#141414] font-semibold text-xs focus:outline-none cursor-pointer pr-1"
                >
                  <option value="recommended">Recommended</option>
                  <option value="name-asc">Product Name (A → Z)</option>
                  <option value="name-desc">Product Name (Z → A)</option>
                  <option value="strength">Strength / Potency</option>
                  <option value="category">Category</option>
                </select>
              </div>
            </div>

          </div>

          {/* Row 2: Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
            {categoryNames.map((catName) => {
              const isSelected = selectedCategory === catName;
              return (
                <button
                  key={catName}
                  onClick={() => setSelectedCategory(catName)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0 ${
                    isSelected
                      ? 'bg-[#141414] text-white shadow-sm'
                      : 'bg-[#F6F4ED] text-[#58554D] hover:bg-[#EAE6DC] border border-[#DFDCD4]'
                  }`}
                >
                  {catName === 'All' ? 'All Formulations' : catName}
                </button>
              );
            })}
          </div>

        </div>

        {/* Product Cards Grid */}
        {products.length === 0 ? (
          <div className="p-10 sm:p-14 text-center rounded-[28px] sm:rounded-[32px] bg-[#FAF8F4] border border-[#EAE3D6] space-y-3">
            <PackageCheck className="w-12 h-12 text-[#98A69E] mx-auto stroke-[1.5]" />
            <h3 className="text-lg font-bold text-[#1C221E] font-['Plus_Jakarta_Sans']">
              WHO-GMP Formulation Registry
            </h3>
            <p className="text-xs text-[#6F7D74] max-w-md mx-auto">
              Our pharmaceutical portfolio is dynamically synced with our administrative portal. For immediate sourcing, distribution partnerships, or dossier availability inquiries, please reach out directly.
            </p>
            <button
              onClick={onOpenBulkRfq}
              className="btn-sensiq-black text-xs py-2.5 px-6 mx-auto mt-3 font-semibold"
            >
              Request Custom Procurement Quote
            </button>
          </div>
        ) : filteredAndSortedProducts.length === 0 ? (
          <div className="p-10 sm:p-12 text-center rounded-[28px] bg-[#FAF8F4] border border-[#EAE3D6] space-y-3">
            <PackageCheck className="w-12 h-12 text-[#98A69E] mx-auto stroke-[1.5]" />
            <h3 className="text-base font-bold text-[#1C221E] font-['Plus_Jakarta_Sans']">
              No Formulations Found
            </h3>
            <p className="text-xs text-[#6F7D74] max-w-sm mx-auto">
              No product matched your current search &ldquo;{searchQuery}&rdquo; in category &ldquo;{selectedCategory}&rdquo;.
            </p>
            <button
              onClick={handleResetFilters}
              className="btn-sensiq-black text-xs py-2 px-6 mx-auto mt-2"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredAndSortedProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-[#FAF9F5] rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 border border-[#DFDCD4] hover:border-[#141414] transition-all duration-300 flex flex-col justify-between group shadow-2xs hover:shadow-lg min-w-0"
              >
                <div className="min-w-0">
                  
                  {/* Top Tags Bar */}
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E4E0D6] text-[10px] font-mono font-bold text-[#4A463B] min-w-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E2CA40] shrink-0" />
                      <span className="truncate">{prod.category}</span>
                    </span>

                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#ECEAE4] text-[#141414] border border-[#DCD9D0] shrink-0 whitespace-nowrap">
                      {prod.pharmacopeia || 'USP'} Grade
                    </span>
                  </div>

                  {/* Product Studio Image Frame */}
                  <div 
                    onClick={() => onSelect(prod)}
                    className="w-full aspect-[4/3] rounded-2xl bg-white border border-[#E8E4D8] p-2 flex items-center justify-center cursor-pointer overflow-hidden group-hover:border-[#141414] transition-all"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>

                  {/* Product Title, Molecule & Strength (Aligned cleanly without multi-line squeezing) */}
                  <div className="mt-4 space-y-1.5 text-left">
                    <Link
                      to={`/products/${getProductSlug(prod)}`}
                      title={`${prod.name} - View Full Monograph`}
                      className="block group/title"
                    >
                      <h3 className="text-base sm:text-lg font-bold text-[#141414] font-['Plus_Jakarta_Sans'] tracking-tight leading-snug line-clamp-1 group-hover/title:text-[#D96B43] transition-colors">
                        {prod.name}
                      </h3>
                    </Link>

                    <p 
                      title={prod.genericName}
                      className="text-xs text-[#58554D] font-medium line-clamp-1"
                    >
                      {prod.genericName}
                    </p>

                    <div className="pt-0.5 flex items-center gap-1.5 flex-wrap">
                      <span className="inline-flex items-center text-[11px] font-mono font-bold text-[#141414] bg-white px-2.5 py-0.5 rounded-full border border-[#DFDCD4] max-w-full truncate">
                        {prod.strength}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#7A7569] line-clamp-2 pt-1 leading-relaxed min-h-[2.25rem]">
                      {prod.indications || prod.description}
                    </p>
                  </div>

                  {/* Quality & Dossier Specs Rows */}
                  <div className="mt-3.5 pt-3 border-t border-[#EAE6DC] space-y-1.5 text-[11px] font-mono text-[#58554D]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                      <span className="truncate" title={prod.dosageForm}>
                        {prod.dosageForm || 'Quality Assured'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                      <span>CTD Dossier Available</span>
                    </div>
                  </div>

                </div>

                {/* Bottom Actions Row */}
                <div className="pt-3.5 mt-4 border-t border-[#EAE6DC] grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => onSelect(prod)}
                    className="btn-sensiq-white py-2.5 px-3 text-xs font-semibold justify-center gap-1.5 whitespace-nowrap"
                    title="View Technical Dossier & Specifications"
                  >
                    <Eye className="w-3.5 h-3.5 shrink-0" />
                    <span>View Specs</span>
                  </button>

                  <button
                    onClick={() => onRequestQuote(prod)}
                    className="btn-sensiq-black py-2.5 px-3 text-xs font-semibold justify-center gap-1.5 whitespace-nowrap"
                    title="Request Commercial Price Quote"
                  >
                    <span>Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
