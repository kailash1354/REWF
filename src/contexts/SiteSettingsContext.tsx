import React, { createContext, useContext, useEffect, useState } from 'react';
import { settingsAPI } from '../services/api';

const fallbackSettings = {
  branding: {
    siteName: 'BuildEstate',
    logoUrl: '/logo.png',
    faviconUrl: '/favicon.ico',
    primaryColor: '#D4755B',
    accentColor: '#111827',
  },
  navigation: {
    items: [
      { label: 'Home', path: '/', enabled: true },
      { label: 'Properties', path: '/properties', enabled: true },
      { label: 'AI Property Hub', path: '/ai-hub', enabled: true },
      { label: 'About', path: '/about', enabled: true },
      { label: 'Contact', path: '/contact', enabled: true },
    ],
  },
  homepage: {
    announcement: { enabled: false, text: '', ctaLabel: '', ctaUrl: '' },
    heroEyebrow: 'AI-Powered Real Estate',
    heroTitle: 'Discover Your Dream Home with AI Intelligence',
    heroHighlight: 'Dream Home',
    heroDescription:
      'Experience the future of real estate with intelligent matching, curated listings, and premium property discovery built around your lifestyle.',
    primaryCtaLabel: 'Explore Properties',
    primaryCtaUrl: '/properties',
    secondaryCtaLabel: 'AI Property Hub',
    secondaryCtaUrl: '/ai-hub',
    socialProofText: 'Trusted by serious buyers, sellers, and investors across India.',
  },
  footer: {
    description:
      'AI-powered real estate platform connecting you with your next property through intelligent discovery and modern, transparent workflows.',
    copyrightText: 'All rights reserved.',
    contactEmail: 'hello@buildestate.com',
    contactPhone: '+91 98765 43210',
    addressLines: ['502, Devpath Building', 'Near Torrent Lab', 'Ashram Road, Ahmedabad'],
    socialLinks: [
      { label: 'facebook', url: 'https://facebook.com' },
      { label: 'twitter', url: 'https://twitter.com' },
      { label: 'instagram', url: 'https://instagram.com' },
      { label: 'linkedin', url: 'https://linkedin.com' },
      { label: 'youtube', url: 'https://youtube.com' },
    ],
    policyLinks: [
      { label: 'Privacy Policy', url: '/privacy' },
      { label: 'Terms of Service', url: '/terms' },
      { label: 'Cookie Policy', url: '/cookies' },
      { label: 'Sitemap', url: '/sitemap.xml' },
    ],
  },
  seo: {
    defaultTitle: 'Premium Real Estate Platform',
    defaultDescription:
      'BuildEstate offers AI-powered property search, location trends analysis, and investment insights to find your perfect property in India.',
  },
  featureFlags: {
    aiHubEnabled: true,
    userListingsEnabled: true,
    announcementBarEnabled: false,
  },
};

interface SiteSettingsContextValue {
  settings: typeof fallbackSettings;
  isLoading: boolean;
  refresh: () => Promise<void>;
}

const SiteSettingsContext = createContext<SiteSettingsContextValue | undefined>(undefined);

export const SiteSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState(fallbackSettings);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = async () => {
    try {
      const response = await settingsAPI.get();
      if (response.data?.settings) {
        setSettings(response.data.settings);
      }
    } catch (error) {
      console.error('Failed to load site settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return <SiteSettingsContext.Provider value={{ settings, isLoading, refresh }}>{children}</SiteSettingsContext.Provider>;
};

export const useSiteSettings = () => {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    throw new Error('useSiteSettings must be used within SiteSettingsProvider');
  }
  return context;
};
