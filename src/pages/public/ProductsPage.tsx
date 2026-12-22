import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText, PackageCheck, ShieldCheck } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Product } from '../../lib/types';
import { COMPANY_DETAILS } from '../../lib/companyDetails';
import { buildBreadcrumbSchema, getProductSlug, SITE_URL } from '../../lib/seo';
import { usePageSeo } from '../../hooks/usePageSeo';
import { Navbar } from '../../components/public/Navbar';
import { UnifiedFormulationsCatalog } from '../../components/public/UnifiedFormulationsCatalog';
import { Footer } from '../../components/public/Footer';
import { ProductModal } from '../../components/public/ProductModal';
import { RfqModal } from '../../components/public/RfqModal';
import { StickyContactWidget } from '../../components/public/StickyContactWidget';

export const ProductsPage: React.FC = () => {
  const { products, categories } = useData();
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isRfqOpen, setIsRfqOpen] = useState(false);
  const [rfqProductId, setRfqProductId] = useState<string | undefined>(undefined);

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `Pharmaceutical Products Portfolio | ${COMPANY_DETAILS.legalName}`,
        url: `${SITE_URL}/products`,
        description:
          'WHO-GMP certified pharmaceutical formulations portfolio including critical care antibiotics, carbapenems, polymyxins, anticoagulants, PPIs, and hepatoprotective products for global export.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        numberOfItems: products.length,
        itemListElement: products.map((p, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `${p.name} (${p.genericName})`,
          url: `${SITE_URL}/products/${getProductSlug(p)}`
        }))
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products Portfolio', path: '/products' }
      ])
    ],
    [products]
  );

  usePageSeo({
    title: 'Pharmaceutical Products Portfolio | ADIVARI PHARMACEUTICALS PRIVATE LIMITED',
    description:
      'Browse the complete WHO-GMP product catalog of Adivari Pharmaceuticals: Tigecycline, Meropenem, Colistimethate Sodium, Cefoperazone & Sulbactam, Cefuroxime, Minocycline, Heparin Sodium, Esomeprazole, and Glutathione with CTD dossiers.',
    canonicalPath: '/products',
    keywords:
      'Adivari Pharmaceuticals products, pharmaceutical injectables catalog India, WHO-GMP antibiotics exporter, Tigecycline 50mg injection, Meropenem 500mg 1gm injection, Colistimethate 1 2 3 4.5 MIU, Glutathione 600mg injection and tablets, Heparin Sodium 5000 25000 IU',
    structuredData
  });

  const handleOpenRfq = (productId?: string) => {
    setRfqProductId(productId);
    setIsRfqOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#ECEAE4] text-[#141414] flex flex-col font-sans">
      <Navbar onOpenRfq={handleOpenRfq} />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
          <nav className="flex items-center gap-2 text-xs text-[#7A7569]" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#141414] transition-colors font-medium">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#141414] font-semibold">Products Portfolio</span>
          </nav>
        </div>

        {/* Hero Banner */}
        <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-[28px] sm:rounded-[40px] p-6 sm:p-10 border border-[#DFDCD4] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#DFDCD4] text-[10px] font-mono uppercase font-bold text-[#4A463B]">
                <PackageCheck className="w-3.5 h-3.5 text-[#141414]" />
                <span>WHO-GMP FORMULATIONS DIRECTORY • {products.length} PRODUCTS</span>
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#141414] font-['Plus_Jakarta_Sans'] leading-[1.12]">
                Sterile Injectables &amp; Therapeutic Product Portfolio
              </h1>
              <p className="text-xs sm:text-sm text-[#58554D] leading-relaxed">
                Explore complete monographs, USP/IP pharmacopeial standards, CAS numbers, strengths, and CTD Modules 1–5 dossier availability for every formulation exported by <strong>{COMPANY_DETAILS.legalName}</strong>.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono text-[#4A463B]">
                <span className="inline-flex items-center gap-1 bg-[#FAF9F5] px-3 py-1 rounded-full border border-[#DFDCD4]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
                  FDA MH Lic: 20B-647243 &amp; 21B-647244
                </span>
                <span className="inline-flex items-center gap-1 bg-[#FAF9F5] px-3 py-1 rounded-full border border-[#DFDCD4]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32]" />
                  Zone IVb Stability Data
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <button
                onClick={() => handleOpenRfq()}
                className="btn-sensiq-black justify-center whitespace-nowrap text-xs py-3 px-6"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Request Bulk RFQ</span>
              </button>
              <Link
                to="/exports"
                className="btn-sensiq-white justify-center whitespace-nowrap text-xs py-3 px-6"
              >
                <span>Export Corridors &amp; Incoterms</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Full Searchable Catalog Grid */}
        <UnifiedFormulationsCatalog
          products={products}
          categories={categories}
          onSelect={(prod) => setActiveProduct(prod)}
          onRequestQuote={(prod) => handleOpenRfq(prod.id)}
          onOpenBulkRfq={() => handleOpenRfq()}
        />
      </main>

      <Footer onOpenRfq={handleOpenRfq} />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onRequestQuote={(prod) => handleOpenRfq(prod.id)}
      />

      <RfqModal
        isOpen={isRfqOpen}
        onClose={() => setIsRfqOpen(false)}
        preSelectedProductId={rfqProductId}
      />

      <StickyContactWidget />
    </div>
  );
};

export default ProductsPage;
