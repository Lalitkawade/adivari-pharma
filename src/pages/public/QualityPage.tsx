import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, FileCheck2, FlaskConical, Microscope, ShieldCheck } from 'lucide-react';
import { COMPANY_DETAILS } from '../../lib/companyDetails';
import { buildBreadcrumbSchema, SITE_URL } from '../../lib/seo';
import { usePageSeo } from '../../hooks/usePageSeo';
import { Navbar } from '../../components/public/Navbar';
import { ShowcaseSage } from '../../components/public/ShowcaseSage';
import { Footer } from '../../components/public/Footer';
import { RfqModal } from '../../components/public/RfqModal';
import { StickyContactWidget } from '../../components/public/StickyContactWidget';

export const QualityPage: React.FC = () => {
  const [isRfqOpen, setIsRfqOpen] = useState(false);

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `WHO-GMP Quality & Regulatory Compliance | ${COMPANY_DETAILS.legalName}`,
        url: `${SITE_URL}/quality`,
        description:
          'WHO-GMP manufacturing partner standards, ISO 9001:2015 alignment, CTD/eCTD Modules 1-5 registration dossiers, ICH Climatic Zone IVb stability studies, and FDA Maharashtra Drug Licences 20B-647243 & 21B-647244.'
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Quality & Compliance', path: '/quality' }
      ])
    ],
    []
  );

  usePageSeo({
    title: 'WHO-GMP Quality, CTD Dossiers & Drug Licensing | ADIVARI PHARMACEUTICALS',
    description:
      'Discover quality assurance standards, WHO-GMP compliant partner facilities, CTD Modules 1-5 dossiers, ICH Zone IVb stability, COPP, COA, and FDA Maharashtra Drug Licences 20B-647243 & 21B-647244.',
    canonicalPath: '/quality',
    keywords:
      'WHO-GMP pharmaceutical supplier India, CTD Module 1 to 5 dossier India, ICH Zone IVb stability pharma, Certificate of Pharmaceutical Product COPP India, FDA Maharashtra Drug Licence 20B 21B, ISO 9001 2015 pharma quality',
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
            <span className="text-[#141414] font-semibold">Quality &amp; Regulatory Compliance</span>
          </nav>
        </div>

        {/* Compliance Hero */}
        <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-[28px] sm:rounded-[40px] p-6 sm:p-10 border border-[#DFDCD4] shadow-xs space-y-6 text-left">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#DFDCD4] text-[10px] font-mono uppercase font-bold text-[#4A463B]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>REGULATORY GOVERNANCE &amp; QUALITY ASSURANCE</span>
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-['Plus_Jakarta_Sans'] tracking-tight text-[#141414] leading-[1.12]">
                WHO-GMP Quality Standards &amp; International Dossier Readiness
              </h1>
              <p className="text-xs sm:text-sm text-[#58554D] leading-relaxed">
                Every injectable and oral formulation supplied by <strong>{COMPANY_DETAILS.legalName}</strong> undergoes validated sterility, bacterial endotoxin, particulate matter, and HPLC assay testing aligned with <strong>USP, BP, and IP</strong> monographs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-5 rounded-3xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-2">
                <FlaskConical className="w-5 h-5 text-[#141414]" />
                <h2 className="font-bold text-sm text-[#141414]">Aseptic Grade A Lines</h2>
                <p className="text-[#58554D]">Class 100 laminar airflow, automated depyrogenation tunnels, and terminal 0.22 micron filtration.</p>
              </div>
              <div className="p-5 rounded-3xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-2">
                <FileCheck2 className="w-5 h-5 text-[#141414]" />
                <h2 className="font-bold text-sm text-[#141414]">CTD &amp; ACTD Modules 1–5</h2>
                <p className="text-[#58554D]">Complete registration documentation, COPP in WHO format, Free Sale Certificates, and Site Master Files.</p>
              </div>
              <div className="p-5 rounded-3xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-2">
                <Microscope className="w-5 h-5 text-[#141414]" />
                <h2 className="font-bold text-sm text-[#141414]">ICH Zone IVb Stability</h2>
                <p className="text-[#58554D]">Real-time (30°C / 75% RH) and accelerated (40°C / 75% RH) studies validating shelf life in tropical climates.</p>
              </div>
              <div className="p-5 rounded-3xl bg-[#FAF9F5] border border-[#DFDCD4] space-y-2">
                <Award className="w-5 h-5 text-[#2E7D32]" />
                <h2 className="font-bold text-sm text-[#141414]">Licensed Entity (FDA MH)</h2>
                <p className="text-[#58554D]">Form 20B ({COMPANY_DETAILS.drugLicences[0].no}) &amp; 21B ({COMPANY_DETAILS.drugLicences[1].no}) valid through 07/09/2031.</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#DFDCD4] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <p className="font-bold text-[#141414] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                  <span>Corporate Registry: CIN {COMPANY_DETAILS.cin} &bull; GSTIN {COMPANY_DETAILS.gstin}</span>
                </p>
                <p className="text-[#58554D]">
                  Need sample COAs, COPPs, or a CTD Module 3 quality review for Ministry of Health filing?
                </p>
              </div>
              <button
                onClick={() => setIsRfqOpen(true)}
                className="btn-sensiq-black justify-center whitespace-nowrap shrink-0"
              >
                <span>Request Regulatory Pack</span>
              </button>
            </div>
          </div>
        </section>

        <ShowcaseSage onOpenRfq={() => setIsRfqOpen(true)} />
      </main>

      <Footer onOpenRfq={() => setIsRfqOpen(true)} />
      <RfqModal isOpen={isRfqOpen} onClose={() => setIsRfqOpen(false)} />
      <StickyContactWidget />
    </div>
  );
};

export default QualityPage;
