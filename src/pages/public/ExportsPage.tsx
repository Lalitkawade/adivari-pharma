import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Plane, Ship, ShieldCheck, Truck } from 'lucide-react';
import { COMPANY_DETAILS } from '../../lib/companyDetails';
import { buildBreadcrumbSchema, SITE_URL } from '../../lib/seo';
import { usePageSeo } from '../../hooks/usePageSeo';
import { Navbar } from '../../components/public/Navbar';
import { DigitalCatalogueHub } from '../../components/public/DigitalCatalogueHub';
import { InternationalFaqSection } from '../../components/public/InternationalFaqSection';
import { Footer } from '../../components/public/Footer';
import { RfqModal } from '../../components/public/RfqModal';
import { StickyContactWidget } from '../../components/public/StickyContactWidget';

export const ExportsPage: React.FC = () => {
  const [isRfqOpen, setIsRfqOpen] = useState(false);

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Global Pharmaceutical Export & Contract Manufacturing',
        provider: {
          '@type': 'MedicalOrganization',
          name: COMPANY_DETAILS.legalName,
          url: `${SITE_URL}/`
        },
        areaServed: [
          'Latin America',
          'Middle East',
          'Southeast Asia',
          'Africa',
          'Central Asia'
        ],
        serviceType: 'International Pharmaceutical Wholesale Export, CTD Dossier Supply, Private Label OEM Manufacturing',
        url: `${SITE_URL}/exports`
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Global Exports', path: '/exports' }
      ])
    ],
    []
  );

  usePageSeo({
    title: 'Global Pharmaceutical Exports (CIF / FOB India) | ADIVARI PHARMACEUTICALS',
    description:
      'Pharmaceutical export operations from India to 25+ countries across Latin America, GCC Middle East, ASEAN Southeast Asia, Africa, and CIS. Reefer ocean freight via JNPT Port and air cargo via Mumbai BOM Airport with full CTD dossiers.',
    canonicalPath: '/exports',
    keywords:
      'pharmaceutical exporter from India, pharma export to Latin America Mexico Brazil, pharma export to UAE Saudi Arabia GCC, pharma export to Vietnam Philippines ASEAN, pharma export to Kenya Nigeria Africa, JNPT Mumbai CIF FOB pharmaceutical shipments, private label OEM pharma India',
    structuredData
  });

  return (
    <div className="min-h-screen bg-[#ECEAE4] text-[#141414] flex flex-col font-sans">
      <Navbar onOpenRfq={() => setIsRfqOpen(true)} />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
          <nav className="flex items-center gap-2 text-xs text-[#7A7569]" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#141414] transition-colors font-medium">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#141414] font-semibold">Global Exports</span>
          </nav>
        </div>

        {/* Hero Summary */}
        <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-[#4A463B] text-white rounded-[28px] sm:rounded-[40px] p-6 sm:p-12 shadow-md space-y-6">
            <div className="max-w-3xl space-y-3 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono uppercase font-bold text-[#E2CA40]">
                <Globe2 className="w-3.5 h-3.5" />
                <span>25+ EXPORT DESTINATIONS &bull; JNPT &amp; BOM GATEWAY</span>
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-['Plus_Jakarta_Sans'] tracking-tight leading-[1.12] text-white">
                International Pharmaceutical Export &amp; Cold-Chain Logistics
              </h1>
              <p className="text-xs sm:text-sm text-[#D8D4C8] leading-relaxed">
                <strong>{COMPANY_DETAILS.legalName}</strong> coordinates compliant bulk pharmaceutical exports, national tender fulfillment, and multilingual private-label manufacturing under CIF, FOB, CFR, and EXW Incoterms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                <Ship className="w-5 h-5 text-[#E2CA40]" />
                <h2 className="font-bold text-white text-sm">JNPT Nhava Sheva Seaport</h2>
                <p className="text-[#CBC7BB]">FCL / LCL temperature-controlled reefer sea shipments for high-volume hospital tenders.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                <Plane className="w-5 h-5 text-[#E2CA40]" />
                <h2 className="font-bold text-white text-sm">Mumbai Air Hub (BOM)</h2>
                <p className="text-[#CBC7BB]">Priority air freight with digital temperature data-loggers for critical care injectables.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                <ShieldCheck className="w-5 h-5 text-[#E2CA40]" />
                <h2 className="font-bold text-white text-sm">Consular &amp; Chamber Legalization</h2>
                <p className="text-[#CBC7BB]">COPP, Free Sale Certificate, GMP, COA, and bilingual cartons (EN / ES / FR / AR / RU).</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => setIsRfqOpen(true)}
                className="btn-sensiq-white justify-center whitespace-nowrap"
              >
                <span>Request Commercial Proforma (CIF/FOB)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <Link
                to="/products"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Truck className="w-3.5 h-3.5 text-[#E2CA40]" />
                <span>Explore Export Formulations</span>
              </Link>
            </div>
          </div>
        </section>

        <DigitalCatalogueHub onOpenRfq={() => setIsRfqOpen(true)} />
        <InternationalFaqSection onOpenRfq={() => setIsRfqOpen(true)} />
      </main>

      <Footer onOpenRfq={() => setIsRfqOpen(true)} />
      <RfqModal isOpen={isRfqOpen} onClose={() => setIsRfqOpen(false)} />
      <StickyContactWidget />
    </div>
  );
};

export default ExportsPage;
