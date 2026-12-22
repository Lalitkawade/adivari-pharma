import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck,
  FileText,
  Globe2,
  Package,
  Phone,
  ShieldCheck,
  Thermometer
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { COMPANY_DETAILS } from '../../lib/companyDetails';
import { buildBreadcrumbSchema, findProductBySlug, getProductSlug, SITE_URL } from '../../lib/seo';
import { usePageSeo } from '../../hooks/usePageSeo';
import { Navbar } from '../../components/public/Navbar';
import { Footer } from '../../components/public/Footer';
import { RfqModal } from '../../components/public/RfqModal';
import { StickyContactWidget } from '../../components/public/StickyContactWidget';

export const ProductDetailPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const { products } = useData();
  const [isRfqOpen, setIsRfqOpen] = useState(false);

  const product = useMemo(() => findProductBySlug(products, slug), [products, slug]);

  const relatedProducts = useMemo(() => {
    if (!product) return products.slice(0, 3);
    const sameCategory = products.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [products, product]);

  const canonicalPath = product ? `/products/${getProductSlug(product)}` : `/products/${slug}`;

  const structuredData = useMemo(() => {
    if (!product) {
      return buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' }
      ]);
    }

    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${product.name} (${product.genericName})`,
        description: product.description || product.indications,
        sku: product.id,
        mpn: product.casNumber || product.id,
        category: product.category,
        image: `${SITE_URL}${product.image}`,
        url: `${SITE_URL}${canonicalPath}`,
        brand: {
          '@type': 'Brand',
          name: COMPANY_DETAILS.legalName
        },
        manufacturer: {
          '@type': 'Organization',
          name: COMPANY_DETAILS.legalName
        },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Active Molecule (API)', value: product.genericName },
          { '@type': 'PropertyValue', name: 'Strength / Potency', value: product.strength },
          { '@type': 'PropertyValue', name: 'Dosage Form', value: product.dosageForm },
          { '@type': 'PropertyValue', name: 'Pharmacopeia Grade', value: product.pharmacopeia || 'USP' },
          { '@type': 'PropertyValue', name: 'Shelf Life', value: product.shelfLife },
          { '@type': 'PropertyValue', name: 'CTD Dossier Status', value: 'Modules 1-5 Available' },
          ...(product.casNumber
            ? [{ '@type': 'PropertyValue', name: 'CAS Registry Number', value: product.casNumber }]
            : [])
        ],
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}${canonicalPath}`,
          seller: {
            '@type': 'Organization',
            name: COMPANY_DETAILS.legalName
          }
        }
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: product.name, path: canonicalPath }
      ])
    ];
  }, [product, canonicalPath]);

  usePageSeo({
    title: product
      ? `${product.name} — ${product.genericName} | ${COMPANY_DETAILS.brandName}`
      : `Product Monograph | ${COMPANY_DETAILS.legalName}`,
    description: product
      ? `${product.name} (${product.genericName}) — Strength: ${product.strength}. ${product.dosageForm}. ${product.indications} Exported globally with WHO-GMP compliance and CTD Modules 1-5 dossier by ${COMPANY_DETAILS.legalName}.`
      : `Pharmaceutical formulation specifications and export dossiers from ${COMPANY_DETAILS.legalName}.`,
    canonicalPath,
    keywords: product
      ? `${product.name}, ${product.genericName}, ${product.strength}, ${product.category}, ${product.pharmacopeia || 'USP'} exporter India, Adivari Pharmaceuticals`
      : 'Adivari Pharmaceuticals product catalog',
    ogImage: product?.image || '/images/hero-aesthetic.jpg',
    ogType: 'product',
    structuredData
  });

  if (!product) {
    return (
      <div className="min-h-screen bg-[#ECEAE4] text-[#141414] flex flex-col font-sans">
        <Navbar onOpenRfq={() => setIsRfqOpen(true)} />
        <main className="flex-1 max-w-4xl mx-auto px-4 py-20 text-center space-y-5">
          <Package className="w-12 h-12 mx-auto text-[#7A7569]" />
          <h1 className="text-2xl sm:text-3xl font-extrabold font-['Plus_Jakarta_Sans']">
            Formulation Not Found
          </h1>
          <p className="text-sm text-[#58554D] max-w-md mx-auto">
            The requested product monograph could not be located. Browse our active WHO-GMP formulations portfolio below.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/products" className="btn-sensiq-black">
              <ArrowLeft className="w-4 h-4" />
              <span>View All Products</span>
            </Link>
          </div>
        </main>
        <Footer onOpenRfq={() => setIsRfqOpen(true)} />
        <RfqModal isOpen={isRfqOpen} onClose={() => setIsRfqOpen(false)} />
        <StickyContactWidget />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#ECEAE4] text-[#141414] flex flex-col font-sans">
      <Navbar onOpenRfq={() => setIsRfqOpen(true)} />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#7A7569]" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#141414] transition-colors font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#141414] transition-colors font-medium">
              Products
            </Link>
            <span>/</span>
            <span className="text-[#141414] font-semibold truncate">{product.name}</span>
          </nav>
        </div>

        {/* Product Monograph Main Card */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-[28px] sm:rounded-[40px] p-5 sm:p-10 border border-[#DFDCD4] shadow-sm space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Studio Product Packaging */}
              <div className="lg:col-span-5 bg-[#FAF9F5] rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 border border-[#DFDCD4] flex items-center justify-center">
                <img
                  src={product.image}
                  alt={`${product.name} - ${product.genericName}`}
                  className="w-full max-h-80 object-contain"
                />
              </div>

              {/* Overview & Primary CTAs */}
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F3EC] border border-[#DFDCD4] text-[10px] font-mono uppercase font-bold text-[#4A463B]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E2CA40]" />
                    <span>{product.category}</span>
                  </span>
                  {product.pharmacopeia && (
                    <span className="px-2.5 py-1 rounded-full bg-[#FAF9F5] text-[#58554D] text-[10px] font-mono font-bold border border-[#DFDCD4]">
                      {product.pharmacopeia} Grade
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#141414] text-white">
                    WHO-GMP &amp; CTD READY
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#141414] font-['Plus_Jakarta_Sans'] tracking-tight">
                  {product.name}
                </h1>

                <p className="text-sm sm:text-base font-semibold text-[#3B5244]">
                  {product.genericName} &bull; <span className="font-mono">{product.strength}</span>
                </p>

                <p className="text-xs sm:text-sm text-[#58554D] leading-relaxed">
                  {product.description}
                </p>

                <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] text-xs text-[#4A463B] flex items-start sm:items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5 sm:mt-0" />
                  <span className="font-medium">
                    Full CTD / ACTD Dossier (Modules 1–5), WHO-format COPP, Free Sale Certificate (FSC), and COA ready for international registration.
                  </span>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    onClick={() => setIsRfqOpen(true)}
                    className="btn-sensiq-black justify-center py-3 px-6 text-xs whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Request Commercial Quotation</span>
                  </button>
                  <a
                    href={COMPANY_DETAILS.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sensiq-white justify-center py-3 px-5 text-xs whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>WhatsApp Export Desk</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Complete Regulatory & Technical Specification Table */}
            <div className="pt-6 border-t border-[#EFECE5] space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-[#141414] font-['Plus_Jakarta_Sans'] flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-[#4A463B]" />
                <span>Technical Specifications &amp; Regulatory Metadata</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4]">
                  <span className="text-[#8A857A] font-mono text-[10px] uppercase block mb-1">Active Pharmaceutical Ingredient (API)</span>
                  <span className="text-[#141414] font-semibold block">{product.genericName}</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4]">
                  <span className="text-[#8A857A] font-mono text-[10px] uppercase block mb-1">Strength / Potency</span>
                  <span className="text-[#141414] font-semibold font-mono block">{product.strength}</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4]">
                  <span className="text-[#8A857A] font-mono text-[10px] uppercase block mb-1">Dosage Form</span>
                  <span className="text-[#141414] font-semibold block">{product.dosageForm}</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4]">
                  <span className="text-[#8A857A] font-mono text-[10px] uppercase block mb-1">Primary Packaging</span>
                  <span className="text-[#141414] font-semibold block">{product.packaging}</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4]">
                  <span className="text-[#8A857A] font-mono text-[10px] uppercase block mb-1">Shelf Life &amp; Stability</span>
                  <span className="text-[#141414] font-semibold flex items-center gap-1.5 font-mono">
                    <Clock className="w-3.5 h-3.5 text-[#4A463B]" />
                    <span>{product.shelfLife} (Zone IVb)</span>
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4]">
                  <span className="text-[#8A857A] font-mono text-[10px] uppercase block mb-1">CAS Registry Number &amp; Monograph</span>
                  <span className="text-[#141414] font-semibold font-mono block">
                    {product.casNumber ? `CAS ${product.casNumber}` : 'Standard API'} &bull; {product.pharmacopeia || 'USP'}
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] sm:col-span-2 lg:col-span-2">
                  <span className="text-[#8A857A] font-mono text-[10px] uppercase block mb-1">Storage Conditions</span>
                  <span className="text-[#141414] font-semibold flex items-center gap-1.5 font-mono">
                    <Thermometer className="w-3.5 h-3.5 text-[#4A463B] shrink-0" />
                    <span>{product.storage}</span>
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4]">
                  <span className="text-[#8A857A] font-mono text-[10px] uppercase block mb-1">Export Incoterms &amp; Dispatch</span>
                  <span className="text-[#141414] font-semibold flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5 text-[#4A463B] shrink-0" />
                    <span>CIF / FOB / CFR (JNPT &amp; BOM)</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Clinical Indications & Export Markets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
              <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-2">
                <h3 className="font-mono font-bold text-[#141414] uppercase tracking-wider text-xs">
                  Clinical Indications &amp; Hospital Applications
                </h3>
                <p className="text-[#58554D] leading-relaxed">{product.indications}</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-2">
                <h3 className="font-mono font-bold text-[#141414] uppercase tracking-wider text-xs">
                  Active Export Territories &amp; Documentation
                </h3>
                <p className="text-[#58554D] leading-relaxed">
                  <strong>Markets:</strong> {product.exportMarkets.join(', ')}
                </p>
                <p className="text-[#58554D] leading-relaxed flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                  <span>Supplier: {COMPANY_DETAILS.legalName} (Drug Lic. 20B-647243 &amp; 21B-647244)</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Formulations (Internal SEO Cross-Linking) */}
        {relatedProducts.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[#141414] font-['Plus_Jakarta_Sans']">
                Related Pharmaceutical Formulations
              </h2>
              <Link to="/products" className="text-xs font-semibold text-[#141414] hover:underline flex items-center gap-1">
                <span>View Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/products/${getProductSlug(rel)}`}
                  className="bg-white rounded-3xl p-5 border border-[#DFDCD4] hover:border-[#141414] transition-all flex items-center gap-4 group"
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="w-20 h-16 object-contain rounded-xl bg-[#FAF9F5] p-1 border border-[#EFECE5] shrink-0"
                  />
                  <div className="min-w-0 text-left">
                    <p className="text-[10px] font-mono text-[#7A7569] uppercase truncate">{rel.category}</p>
                    <h3 className="text-sm font-bold text-[#141414] group-hover:text-[#D96B43] truncate">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-[#58554D] truncate">{rel.genericName}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer onOpenRfq={() => setIsRfqOpen(true)} />

      <RfqModal
        isOpen={isRfqOpen}
        onClose={() => setIsRfqOpen(false)}
        preSelectedProductId={product.id}
      />

      <StickyContactWidget />
    </div>
  );
};

export default ProductDetailPage;
