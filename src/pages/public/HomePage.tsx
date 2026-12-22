import React, { useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import { Product } from '../../lib/types';
import { COMPANY_DETAILS } from '../../lib/companyDetails';
import { getProductSlug, SITE_URL } from '../../lib/seo';
import { usePageSeo } from '../../hooks/usePageSeo';
import { Navbar } from '../../components/public/Navbar';
import { Hero } from '../../components/public/Hero';
import { TrustBar } from '../../components/public/TrustBar';
import { UnifiedFormulationsCatalog } from '../../components/public/UnifiedFormulationsCatalog';
import { DigitalCatalogueHub } from '../../components/public/DigitalCatalogueHub';
import { InternationalFaqSection } from '../../components/public/InternationalFaqSection';
import { ShowcaseSage } from '../../components/public/ShowcaseSage';
import { ContactInquiryCard } from '../../components/public/ContactInquiryCard';
import { Footer } from '../../components/public/Footer';
import { ProductModal } from '../../components/public/ProductModal';
import { RfqModal } from '../../components/public/RfqModal';
import { StickyContactWidget } from '../../components/public/StickyContactWidget';

export const HomePage: React.FC = () => {
  const { products, categories } = useData();

  const homeSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: COMPANY_DETAILS.legalName,
      url: `${SITE_URL}/`,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/products?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: products.length,
        itemListElement: products.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${p.name} (${p.genericName})`,
          url: `${SITE_URL}/products/${getProductSlug(p)}`
        }))
      }
    }),
    [products]
  );

  usePageSeo({
    title: 'ADIVARI PHARMACEUTICALS PRIVATE LIMITED | WHO-GMP Global Pharmaceutical Exporter',
    description:
      'ADIVARI PHARMACEUTICALS PRIVATE LIMITED supplies WHO-GMP compliant sterile injectables, lyophilized critical care antibiotics, anticoagulants, PPIs, and hepatoprotective formulations across 25+ countries with CTD Modules 1-5 dossiers.',
    canonicalPath: '/',
    structuredData: homeSchema
  });

  // Modals state
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isRfqOpen, setIsRfqOpen] = useState(false);
  const [rfqProductId, setRfqProductId] = useState<string | undefined>(undefined);

  const handleExploreCatalog = () => {
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenRfq = (productId?: string) => {
    setRfqProductId(productId);
    setIsRfqOpen(true);
  };

  const handleProductSelect = (product: Product) => {
    setActiveProduct(product);
  };

  const handleProductQuote = (product: Product) => {
    handleOpenRfq(product.id);
  };

  return (
    <div className="min-h-screen bg-[#ECEAE4] text-[#141414] flex flex-col font-sans">
      {/* Top Header */}
      <Navbar onOpenRfq={handleOpenRfq} />

      {/* 1. Hero Section */}
      <Hero 
        onOpenRfq={handleOpenRfq} 
        onExploreCatalog={handleExploreCatalog}
      />

      {/* 2. Four Feature / Trust Pillars Bar */}
      <TrustBar />

      {/* 3. Single Consolidated Section with Filter, Search & Sort */}
      <UnifiedFormulationsCatalog
        products={products}
        categories={categories}
        onSelect={handleProductSelect}
        onRequestQuote={handleProductQuote}
        onOpenBulkRfq={() => handleOpenRfq()}
      />

      {/* 4. B2B Digital Export Catalogue & International Regulatory Hub */}
      <DigitalCatalogueHub onOpenRfq={handleOpenRfq} />

      {/* 6. WHO-GMP Cleanroom Standards Showcase */}
      <ShowcaseSage onOpenRfq={handleOpenRfq} />

      {/* 7. International Pharma Importer & Trade FAQ Section */}
      <InternationalFaqSection onOpenRfq={handleOpenRfq} />

      {/* 8. Contact Coordinates & Quick Express Lead Inquiry Form */}
      <ContactInquiryCard onOpenRfq={handleOpenRfq} />

      {/* 9. Minimalist Footer */}
      <Footer onOpenRfq={handleOpenRfq} />

      {/* Interactive Modals */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onRequestQuote={handleProductQuote}
      />

      <RfqModal
        isOpen={isRfqOpen}
        onClose={() => setIsRfqOpen(false)}
        preSelectedProductId={rfqProductId}
      />

      {/* Refined Executive Sticky Contact Hub (Calling + WhatsApp) */}
      <StickyContactWidget />
    </div>
  );
};
