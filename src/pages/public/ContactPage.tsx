import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, FileCheck2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_DETAILS } from '../../lib/companyDetails';
import { buildBreadcrumbSchema, SITE_URL } from '../../lib/seo';
import { usePageSeo } from '../../hooks/usePageSeo';
import { Navbar } from '../../components/public/Navbar';
import { ContactInquiryCard } from '../../components/public/ContactInquiryCard';
import { Footer } from '../../components/public/Footer';
import { RfqModal } from '../../components/public/RfqModal';
import { StickyContactWidget } from '../../components/public/StickyContactWidget';

export const ContactPage: React.FC = () => {
  const [isRfqOpen, setIsRfqOpen] = useState(false);

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: `Contact Export Desk | ${COMPANY_DETAILS.legalName}`,
        url: `${SITE_URL}/contact`,
        mainEntity: {
          '@type': 'MedicalOrganization',
          name: COMPANY_DETAILS.legalName,
          email: COMPANY_DETAILS.contact.email,
          telephone: COMPANY_DETAILS.contact.phone,
          address: {
            '@type': 'PostalAddress',
            streetAddress: `${COMPANY_DETAILS.registeredOffice.line1}, ${COMPANY_DETAILS.registeredOffice.line2}`,
            addressLocality: COMPANY_DETAILS.registeredOffice.city,
            addressRegion: COMPANY_DETAILS.registeredOffice.state,
            postalCode: COMPANY_DETAILS.registeredOffice.pincode,
            addressCountry: 'IN'
          }
        }
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' }
      ])
    ],
    []
  );

  usePageSeo({
    title: 'Contact Commercial Export Desk | ADIVARI PHARMACEUTICALS PRIVATE LIMITED',
    description: `Contact ${COMPANY_DETAILS.legalName} at ${COMPANY_DETAILS.contact.email} or ${COMPANY_DETAILS.contact.phone}. Registered Office: ${COMPANY_DETAILS.registeredOffice.full}. Request wholesale pharmaceutical quotes (CIF/FOB) and CTD dossiers.`,
    canonicalPath: '/contact',
    keywords:
      'contact Adivari Pharmaceuticals, pharmaceutical export inquiry India, info@adivaripharma.com, Paithan Aurangabad pharma company, wholesale injectable quote India',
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
            <span className="text-[#141414] font-semibold">Contact Desk</span>
          </nav>
        </div>

        {/* Contact Header + Statutory Quick Strip */}
        <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-[28px] sm:rounded-[40px] p-6 sm:p-10 border border-[#DFDCD4] shadow-xs space-y-6 text-left">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#DFDCD4] text-[10px] font-mono uppercase font-bold text-[#4A463B]">
                <Building2 className="w-3.5 h-3.5" />
                <span>CORPORATE HEADQUARTERS &amp; EXPORT DESK</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold font-['Plus_Jakarta_Sans'] tracking-tight text-[#141414]">
                Connect With Our International Trade &amp; Regulatory Desk
              </h1>
              <p className="text-xs sm:text-sm text-[#58554D] leading-relaxed">
                Reach <strong>{COMPANY_DETAILS.legalName}</strong> directly for bulk export pricing (CIF/FOB), tender documentation, contract manufacturing, and sample COAs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-1">
                <span className="text-[10px] font-mono text-[#7A7569] uppercase font-bold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#141414]" /> Registered Office
                </span>
                <p className="text-[#141414] font-medium leading-snug">{COMPANY_DETAILS.registeredOffice.full}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-1">
                <span className="text-[10px] font-mono text-[#7A7569] uppercase font-bold flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-[#141414]" /> Direct Phone &amp; WhatsApp
                </span>
                <a href={`tel:${COMPANY_DETAILS.contact.phoneRaw}`} className="text-sm font-bold text-[#141414] hover:underline block">
                  {COMPANY_DETAILS.contact.phone}
                </a>
                <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="text-xs text-[#3B5244] font-semibold hover:underline flex items-center gap-1 pt-0.5">
                  <Mail className="w-3 h-3" /> {COMPANY_DETAILS.contact.email}
                </a>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-1">
                <span className="text-[10px] font-mono text-[#7A7569] uppercase font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" /> FDA MH Drug Licences
                </span>
                <p className="font-mono font-bold text-[#141414]">20B-647243 &amp; 21B-647244</p>
                <p className="text-[11px] text-[#2E7D32] font-mono">Valid up to 07/09/2031</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-1">
                <span className="text-[10px] font-mono text-[#7A7569] uppercase font-bold flex items-center gap-1">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#141414]" /> Statutory Tax IDs
                </span>
                <p className="font-mono text-[#141414] font-bold">CIN: {COMPANY_DETAILS.cin}</p>
                <p className="font-mono text-[#58554D] text-[11px]">GSTIN: {COMPANY_DETAILS.gstin}</p>
              </div>
            </div>
          </div>
        </section>

        <ContactInquiryCard onOpenRfq={() => setIsRfqOpen(true)} />
      </main>

      <Footer onOpenRfq={() => setIsRfqOpen(true)} />
      <RfqModal isOpen={isRfqOpen} onClose={() => setIsRfqOpen(false)} />
      <StickyContactWidget />
    </div>
  );
};

export default ContactPage;
