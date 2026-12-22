import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../lib/types';
import { getProductSlug } from '../../lib/seo';
import { 
  X, 
  FileText, 
  ShieldCheck, 
  CheckCircle2, 
  Package, 
  Thermometer, 
  Clock, 
  Globe, 
  FileCheck
} from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestQuote: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ 
  product, 
  onClose, 
  onRequestQuote 
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#141414]/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-3xl my-auto bg-white border border-[#DFDCD4] rounded-[24px] sm:rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-5 border-b border-[#EFECE5] flex items-center justify-between gap-3 bg-[#FAF9F5] shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <span className="p-2 sm:p-2.5 rounded-full bg-[#141414] text-white shrink-0">
              <FileCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm sm:text-lg font-bold text-[#141414] font-['Plus_Jakarta_Sans'] tracking-tight leading-snug">
                Technical Specifications &amp; CTD Dossier
              </h3>
              <p className="text-[10px] sm:text-xs text-[#635F55] font-mono truncate">
                Regulatory Dossier • ADIVARI PHARMACEUTICALS PRIVATE LIMITED
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#8A857A] hover:text-[#141414] hover:bg-[#F3F0EA] transition-colors shrink-0"
            aria-label="Close specifications"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-8 flex-1 overflow-y-auto space-y-5 sm:space-y-6 text-xs min-w-0">
          
          {/* Top Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
            <div className="md:col-span-5 bg-[#FAF9F5] p-3 sm:p-5 rounded-[20px] sm:rounded-[24px] border border-[#DFDCD4] flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-full max-h-48 sm:max-h-52 object-contain"
              />
            </div>
            
            <div className="md:col-span-7 space-y-2.5 sm:space-y-3 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-[#F5F3EC] border border-[#DFDCD4] text-[10px] font-mono uppercase font-bold text-[#4A463B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E2CA40] shrink-0" />
                  <span className="truncate">{product.category}</span>
                </div>
                {product.pharmacopeia && (
                  <span className="px-2.5 py-1 rounded-full bg-[#F3F0EA] text-[#58554D] text-[10px] font-mono border border-[#DFDCD4] whitespace-nowrap">
                    {product.pharmacopeia} Grade
                  </span>
                )}
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#141414] text-white whitespace-nowrap">
                  WHO-GMP
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#141414] font-['Plus_Jakarta_Sans'] tracking-tight break-words">
                {product.name}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#58554D] break-words">
                {product.genericName}
              </p>
              <p className="text-xs text-[#635F55] leading-relaxed break-words">
                {product.description}
              </p>

              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] text-[11px] sm:text-xs text-[#4A463B] flex items-start sm:items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#141414] shrink-0 mt-0.5 sm:mt-0" />
                <span className="font-medium leading-snug">Full CTD Format Dossier (Modules 1–5) ready for rapid health authority registration.</span>
              </div>
            </div>
          </div>

          {/* Specifications Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#141414] uppercase tracking-wider flex items-center gap-2">
              <Package className="w-4 h-4 text-[#4A463B] shrink-0" />
              <span>Specifications &amp; Dosage Form</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] min-w-0">
                <span className="text-[#8A857A] font-mono text-[10px] block mb-0.5 sm:mb-1">Dosage Form:</span>
                <span className="text-[#141414] font-semibold break-words block">{product.dosageForm}</span>
              </div>
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] min-w-0">
                <span className="text-[#8A857A] font-mono text-[10px] block mb-0.5 sm:mb-1">Strength / Potency:</span>
                <span className="text-[#141414] font-semibold break-words block">{product.strength}</span>
              </div>
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] min-w-0">
                <span className="text-[#8A857A] font-mono text-[10px] block mb-0.5 sm:mb-1">Primary Packaging:</span>
                <span className="text-[#141414] font-semibold break-words block">{product.packaging}</span>
              </div>
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] min-w-0">
                <span className="text-[#8A857A] font-mono text-[10px] block mb-0.5 sm:mb-1">Shelf Life:</span>
                <span className="text-[#141414] font-semibold flex items-center gap-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-[#4A463B] shrink-0" />
                  <span>{product.shelfLife}</span>
                </span>
              </div>
              {product.casNumber && (
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] min-w-0">
                  <span className="text-[#8A857A] font-mono text-[10px] block mb-0.5 sm:mb-1">CAS Registry Number:</span>
                  <span className="text-[#141414] font-semibold font-mono break-words block">{product.casNumber}</span>
                </div>
              )}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] min-w-0">
                <span className="text-[#8A857A] font-mono text-[10px] block mb-0.5 sm:mb-1">Export Dossier Status:</span>
                <span className="text-[#141414] font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#141414] shrink-0" />
                  <span>CTD Modules 1–5 Available</span>
                </span>
              </div>
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] sm:col-span-2 min-w-0">
                <span className="text-[#8A857A] font-mono text-[10px] block mb-0.5 sm:mb-1">Storage Conditions:</span>
                <span className="text-[#141414] font-semibold flex items-start sm:items-center gap-1.5 font-mono">
                  <Thermometer className="w-3.5 h-3.5 text-[#4A463B] shrink-0 mt-0.5 sm:mt-0" />
                  <span className="break-words">{product.storage}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Clinical Indications */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-[#141414] uppercase tracking-wider">
              Clinical Indications
            </h4>
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] text-[#58554D] leading-relaxed break-words">
              {product.indications}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-5 bg-[#FAF9F5] border-t border-[#EFECE5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] sm:text-xs font-mono text-[#8A857A] text-left break-words min-w-0 space-y-1">
            <div>
              Export Markets: <span className="text-[#141414] font-semibold">{product.exportMarkets.join(', ')}</span>
            </div>
            <Link
              to={`/products/${getProductSlug(product)}`}
              onClick={onClose}
              className="inline-block text-[#3B5244] font-bold hover:underline"
            >
              Open Full Monograph Page &rarr;
            </Link>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto shrink-0">
            <button
              onClick={onClose}
              className="btn-sensiq-white py-2.5 px-5 text-xs w-full sm:w-auto justify-center font-medium whitespace-nowrap"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onRequestQuote(product);
              }}
              className="btn-sensiq-black py-2.5 px-6 text-xs w-full sm:w-auto justify-center font-semibold whitespace-nowrap"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Request Quotation</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
