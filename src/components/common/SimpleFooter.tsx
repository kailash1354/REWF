import React from 'react';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

const SimpleFooter: React.FC = () => {
  const { settings } = useSiteSettings();

  return (
    <footer className="bg-[#F2EFE9] border-t border-[#E6E0DA] py-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-2 h-2 bg-[#D4755B] rounded-full" />
          <span className="font-manrope font-extralight text-sm text-[#1E293B] uppercase tracking-widest">
            {settings.branding?.siteName || 'BuildEstate'}
          </span>
        </div>

        {/* Copyright */}
        <p className="font-manrope font-extralight text-xs text-[#94A3B8]">
          © {new Date().getFullYear()} {settings.branding?.siteName || 'BuildEstate'}. {settings.footer?.copyrightText}
        </p>
      </div>
    </footer>
  );
};

export default SimpleFooter;
