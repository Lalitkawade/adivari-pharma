import React from 'react';
import { Phone } from 'lucide-react';
import { AGENCY_CREDIT } from '../../lib/companyDetails';

interface AgencyCreditProps {
  variant?: 'footer' | 'admin-card' | 'admin-sidebar';
}

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-3 h-3' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.83C9.36 7.83 9.09 7.89 8.87 8.13C8.65 8.38 8.02 8.97 8.02 10.17C8.02 11.38 8.9 12.54 9.02 12.71C9.15 12.87 10.74 15.33 13.18 16.38C13.76 16.63 14.21 16.78 14.57 16.89C15.15 17.08 15.68 17.05 16.1 16.99C16.57 16.92 17.54 16.4 17.74 15.83C17.95 15.26 17.95 14.77 17.89 14.67C17.82 14.57 17.66 14.51 17.41 14.39C17.16 14.26 15.94 13.66 15.71 13.58C15.49 13.49 15.32 13.45 15.16 13.7C15 13.94 14.53 14.51 14.39 14.67C14.24 14.83 14.1 14.85 13.85 14.72C13.6 14.6 12.79 14.33 11.84 13.49C11.1 12.83 10.6 12.02 10.46 11.77C10.31 11.53 10.44 11.39 10.57 11.27C10.68 11.16 10.81 10.98 10.94 10.83C11.06 10.69 11.11 10.58 11.19 10.42C11.27 10.25 11.23 10.11 11.17 9.99C11.11 9.86 10.64 8.71 10.44 8.24C10.25 7.78 10.06 7.84 9.91 7.83C9.77 7.83 9.62 7.83 9.53 7.83Z" />
  </svg>
);

export const AgencyCredit: React.FC<AgencyCreditProps> = ({ variant = 'footer' }) => {
  if (variant === 'admin-sidebar') {
    return (
      <div className="pt-2.5 border-t border-[#E2DBD0] text-[10px] text-[#6F7D74] space-y-1.5">
        <p className="leading-tight">
          {AGENCY_CREDIT.label}{' '}
          <span className="font-bold text-[#1C221E]">{AGENCY_CREDIT.name}</span>
        </p>
        <div className="flex items-center gap-2">
          <a
            href={`tel:${AGENCY_CREDIT.phoneRaw}`}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#DDD5C7] text-[#3B5244] hover:border-[#3B5244] font-mono font-semibold transition-colors"
            title={`Call ${AGENCY_CREDIT.name}`}
          >
            <Phone className="w-2.5 h-2.5" />
            <span>{AGENCY_CREDIT.phoneDisplay}</span>
          </a>
          <a
            href={AGENCY_CREDIT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EBF5EE] border border-[#CDE1D4] text-[#256D3B] hover:bg-[#DCF0E2] font-semibold transition-colors"
            title={`WhatsApp ${AGENCY_CREDIT.name}`}
          >
            <WhatsAppGlyph className="w-2.5 h-2.5 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  if (variant === 'admin-card') {
    return (
      <div className="pt-3 border-t border-[#EFEBE3] text-center space-y-1.5">
        <p className="text-[11px] text-[#738278]">
          {AGENCY_CREDIT.label}{' '}
          <span className="font-bold text-[#1C221E]">{AGENCY_CREDIT.name}</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px]">
          <a
            href={`tel:${AGENCY_CREDIT.phoneRaw}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-[#DDD5C8] text-[#3B4940] hover:border-[#6E8E7C] font-mono font-semibold transition-colors"
            title={`Call ${AGENCY_CREDIT.name}`}
          >
            <Phone className="w-3 h-3 text-[#3B5244]" />
            <span>{AGENCY_CREDIT.phoneDisplay}</span>
          </a>
          <a
            href={AGENCY_CREDIT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF5EE] border border-[#CDE1D4] text-[#256D3B] hover:bg-[#DCF0E2] font-semibold transition-colors"
            title={`WhatsApp ${AGENCY_CREDIT.name}`}
          >
            <WhatsAppGlyph className="w-3 h-3 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1.5 text-[11px] text-[#CBC7BB]">
      <span>
        {AGENCY_CREDIT.label}{' '}
        <span className="font-semibold text-[#E2CA40]">{AGENCY_CREDIT.name}</span>
      </span>
      <span className="hidden sm:inline text-white/30">•</span>
      <div className="inline-flex items-center gap-2">
        <a
          href={`tel:${AGENCY_CREDIT.phoneRaw}`}
          className="inline-flex items-center gap-1 text-white hover:text-[#E2CA40] font-mono transition-colors"
          title={`Call ${AGENCY_CREDIT.name}`}
        >
          <Phone className="w-3 h-3 text-[#E2CA40] shrink-0" />
          <span>{AGENCY_CREDIT.phoneDisplay}</span>
        </a>
        <a
          href={AGENCY_CREDIT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[10px] font-medium transition-colors"
          title={`WhatsApp ${AGENCY_CREDIT.name}`}
        >
          <WhatsAppGlyph className="w-2.5 h-2.5 text-[#25D366] shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
