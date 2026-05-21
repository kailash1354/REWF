import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
};

const knownInternalRoutes = new Set([
  '/',
  '/properties',
  '/ai-hub',
  '/about',
  '/contact',
  '/profile',
  '/my-listings',
  '/signin',
  '/signup',
  '/add-property',
]);

const Footer: React.FC = () => {
  const { settings } = useSiteSettings();
  const socialLinks = settings.footer?.socialLinks || [];
  const policyLinks = settings.footer?.policyLinks || [];
  const navLinks = (settings.navigation?.items || []).filter((item: any) => item.enabled);

  return (
    <footer className="bg-[#111827] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-6 flex items-center gap-3">
              <img
                src={settings.branding?.logoUrl || '/logo.png'}
                alt={settings.branding?.siteName || 'BuildEstate'}
                className="h-10 w-auto brightness-0 invert"
              />
              <span className="font-fraunces text-2xl font-bold">{settings.branding?.siteName || 'BuildEstate'}</span>
            </Link>
            <p className="mb-6 font-manrope text-sm font-light leading-relaxed text-[#9CA3AF]">
              {settings.footer?.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((item: any) => {
                const Icon = iconMap[item.label?.toLowerCase()] || Linkedin;
                return (
                  <a
                    key={`${item.label}-${item.url}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all hover:bg-[#D4755B]"
                  >
                    <Icon className="h-5 w-5 text-[#9CA3AF] transition-colors group-hover:text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-syne text-lg font-bold text-white">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((item: any) => (
                <li key={item.path}>
                  <Link to={item.path} className="inline-block font-manrope text-sm font-light text-[#9CA3AF] transition-all hover:pl-2 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/profile" className="inline-block font-manrope text-sm font-light text-[#9CA3AF] transition-all hover:pl-2 hover:text-white">
                  Account Center
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-syne text-lg font-bold text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li>
                <div className="flex items-start gap-3 font-manrope text-sm font-light text-[#9CA3AF]">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#D4755B]" />
                  <span className="leading-relaxed">
                    {(settings.footer?.addressLines || []).map((line: string) => (
                      <React.Fragment key={line}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </span>
                </div>
              </li>
              <li>
                <a href={`tel:${settings.footer?.contactPhone || ''}`} className="flex items-center gap-3 font-manrope text-sm font-light text-[#9CA3AF] transition-colors hover:text-white">
                  <Phone className="h-5 w-5 flex-shrink-0 text-[#D4755B]" />
                  <span>{settings.footer?.contactPhone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.footer?.contactEmail || ''}`} className="flex items-center gap-3 font-manrope text-sm font-light text-[#9CA3AF] transition-colors hover:text-white">
                  <Mail className="h-5 w-5 flex-shrink-0 text-[#D4755B]" />
                  <span>{settings.footer?.contactEmail}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="font-space-mono text-xs uppercase tracking-[0.28em] text-[#F8C7B8]">Build Better</p>
            <h4 className="mt-3 font-fraunces text-3xl font-semibold text-white">Run your next move with confidence.</h4>
            <p className="mt-3 font-manrope text-sm font-light leading-relaxed text-[#C7CDD4]">
              Discover premium inventory, manage saved homes, and coordinate viewings from one clean account experience.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link to="/properties" className="rounded-xl bg-[#D4755B] px-4 py-3 text-center font-manrope text-sm font-bold text-white transition-all hover:bg-[#B86851]">
                Browse Properties
              </Link>
              <Link to="/contact" className="rounded-xl border border-white/15 px-4 py-3 text-center font-manrope text-sm font-semibold text-white transition-all hover:bg-white/5">
                Talk to an Advisor
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-center font-manrope text-sm font-light text-[#6B7280] md:text-left">
            © {new Date().getFullYear()} {settings.branding?.siteName || 'BuildEstate'}. {settings.footer?.copyrightText}
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {policyLinks.map((item: any) => {
              const isInternal = item.url?.startsWith('/');
              const canNavigateInternally = isInternal && knownInternalRoutes.has(item.url);
              const className = 'font-manrope text-sm font-light text-[#6B7280] transition-colors hover:text-white';

              if (canNavigateInternally) {
                return (
                  <Link key={`${item.label}-${item.url}`} to={item.url} className={className}>
                    {item.label}
                  </Link>
                );
              }

              if (!isInternal) {
                return (
                  <a key={`${item.label}-${item.url}`} href={item.url} className={className}>
                    {item.label}
                  </a>
                );
              }

              return (
                <span key={`${item.label}-${item.url}`} className="font-manrope text-sm font-light text-[#6B7280]">
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
