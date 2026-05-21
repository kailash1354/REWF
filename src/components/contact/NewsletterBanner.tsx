import React from 'react';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

const NewsletterBanner: React.FC = () => {
  const { settings } = useSiteSettings();

  return (
    <section className="bg-[#C05621] py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left - Text Content */}
          <div className="flex-1 text-white">
            <h2 className="font-syne font-bold text-3xl mb-3">
              Latest Assistance? Reach Us!
            </h2>
            <p className="font-manrope font-extralight text-lg opacity-90">
              Sign up for our newsletter to get the latest listings, tips, and exclusive offers.
            </p>
          </div>

          {/* Right - Contact CTA */}
          <div className="flex-1 max-w-[500px] w-full">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
              <p className="font-manrope text-sm text-white/80">
                Connect directly with our advisory team for listing help, property sourcing, and booking assistance.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`mailto:${settings.footer?.contactEmail || 'hello@buildestate.com'}`}
                  className="flex-1 rounded-xl bg-white px-5 py-3.5 text-center font-manrope text-base font-bold text-[#C05621] transition-all hover:bg-[#F2EFE9]"
                >
                  Email Us
                </a>
                <a
                  href={`tel:${settings.footer?.contactPhone || '+919876543210'}`}
                  className="flex-1 rounded-xl border border-white/30 px-5 py-3.5 text-center font-manrope text-base font-bold text-white transition-all hover:bg-white/10"
                >
                  Call Support
                </a>
              </div>
              <button
                type="button"
                onClick={() => (window.location.href = '/contact')}
                className="mt-3 w-full rounded-xl border border-white/20 px-5 py-3.5 font-manrope text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Open Contact Page
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterBanner;
