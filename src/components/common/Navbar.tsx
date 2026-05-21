import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { settings } = useSiteSettings();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = React.useState(false);
  const profileMenuRef = React.useRef<HTMLDivElement | null>(null);

  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0.82, 0.96]);
  const backdropBlur = useTransform(scrollY, [0, 100], ['blur(8px)', 'blur(16px)']);

  const navLinks = React.useMemo(() => {
    return (settings.navigation?.items || [])
      .filter((item: any) => item.enabled)
      .filter((item: any) => settings.featureFlags?.aiHubEnabled || item.path !== '/ai-hub');
  }, [settings]);

  const announcement = settings.homepage?.announcement;
  const showAnnouncement = Boolean(
    (settings.featureFlags?.announcementBarEnabled || announcement?.enabled) &&
      announcement?.text?.trim()
  );

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleLogout = () => {
    logout();
    setIsProfileMenuOpen(false);
    closeMobileMenu();
    navigate('/');
  };

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'BE';

  return (
    <>
      {showAnnouncement && (
        <div className="bg-[#111827] text-white">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-2 text-center text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p className="font-manrope text-sm text-white/90">{announcement.text}</p>
            {announcement.ctaLabel && announcement.ctaUrl && (
              <Link
                to={announcement.ctaUrl}
                className="font-manrope text-sm font-semibold text-[#F8C7B8] transition-colors hover:text-white"
              >
                {announcement.ctaLabel}
              </Link>
            )}
          </div>
        </div>
      )}

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{ backgroundColor: `rgba(255, 255, 255, ${bgOpacity.get()})`, backdropFilter: backdropBlur }}
        className="sticky top-0 z-50 border-b border-[#E6D5C3]"
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3" onClick={closeMobileMenu}>
            <img src={settings.branding?.logoUrl || '/logo.png'} alt={settings.branding?.siteName || 'BuildEstate'} className="h-9 w-auto" />
            <span className="font-fraunces text-xl font-bold text-[#111827] sm:text-2xl">
              {settings.branding?.siteName || 'BuildEstate'}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link: any) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-manrope transition-colors ${
                  isActive(link.path)
                    ? 'text-[#D4755B] font-semibold'
                    : 'text-[#374151] hover:text-[#D4755B]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated && user ? (
              <>
                <Link
                  to="/my-listings"
                  className={`font-manrope transition-colors ${
                    isActive('/my-listings')
                      ? 'text-[#D4755B] font-semibold'
                      : 'text-[#374151] hover:text-[#D4755B]'
                  }`}
                >
                  My Listings
                </Link>
                <Link
                  to="/add-property"
                  className="rounded-xl bg-[#D4755B] px-5 py-2.5 font-manrope font-bold text-white transition-all hover:bg-[#B86851] hover:shadow-lg"
                >
                  + List Property
                </Link>

                <div className="relative" ref={profileMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsProfileMenuOpen((open) => !open)}
                    className="flex min-h-[44px] items-center gap-3 rounded-2xl border border-[#E6E0DA] bg-white px-3 py-2 shadow-sm transition-all hover:border-[#D4755B] hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#111827] text-sm font-bold text-white">
                      {user.avatarUrl ? (
                        <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
                      ) : (
                        initials
                      )}
                    </div>
                    <div className="text-left">
                      <p className="font-manrope text-sm font-semibold text-[#111827]">{user.name}</p>
                      <p className="font-manrope text-xs text-[#6B7280]">{user.role === 'admin' ? 'Administrator' : 'Account'}</p>
                    </div>
                    <span className="material-icons text-[#6B7280]">expand_more</span>
                  </button>

                  {isProfileMenuOpen && (
                    <div className="absolute right-0 top-[calc(100%+0.75rem)] w-72 overflow-hidden rounded-2xl border border-[#E6E0DA] bg-white shadow-2xl">
                      <div className="border-b border-[#F2E7E1] bg-[#FAF5F2] p-4">
                        <p className="font-manrope text-sm font-semibold text-[#111827]">{user.name}</p>
                        <p className="font-manrope text-xs text-[#6B7280]">{user.email}</p>
                      </div>

                      <div className="p-2">
                        <Link to="/profile" onClick={() => setIsProfileMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 font-manrope text-sm text-[#374151] transition-colors hover:bg-[#F8F6F6]">
                          <span className="material-icons text-[#D4755B]">account_circle</span>
                          Profile Dashboard
                        </Link>
                        <Link to="/profile?tab=notifications" onClick={() => setIsProfileMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 font-manrope text-sm text-[#374151] transition-colors hover:bg-[#F8F6F6]">
                          <span className="material-icons text-[#D4755B]">notifications</span>
                          Notifications
                        </Link>
                        <Link to="/profile?tab=settings" onClick={() => setIsProfileMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 font-manrope text-sm text-[#374151] transition-colors hover:bg-[#F8F6F6]">
                          <span className="material-icons text-[#D4755B]">settings</span>
                          Settings
                        </Link>
                        {user.role === 'admin' && (
                          <Link to="/admin/dashboard" onClick={() => setIsProfileMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 font-manrope text-sm text-[#374151] transition-colors hover:bg-[#F8F6F6]">
                            <span className="material-icons text-[#D4755B]">shield</span>
                            Admin Dashboard
                          </Link>
                        )}
                      </div>

                      <div className="border-t border-[#F2E7E1] p-2">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left font-manrope text-sm font-semibold text-[#B42318] transition-colors hover:bg-[#FEF3F2]"
                        >
                          <span className="material-icons">logout</span>
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/signin"
                  className="px-4 py-2 font-manrope font-semibold text-[#374151] transition-colors hover:text-[#D4755B]"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-xl bg-[#D4755B] px-6 py-2.5 font-manrope font-bold text-white transition-all hover:bg-[#B86851] hover:shadow-lg"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            className="rounded-lg p-2.5 text-[#374151] transition-colors hover:text-[#D4755B] md:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            type="button"
          >
            <span className="font-material-icons text-2xl">{isMobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="absolute left-0 top-16 max-h-[calc(100vh-4rem)] w-full overflow-y-auto border-b border-[#E6D5C3] bg-white px-4 py-4 shadow-lg sm:top-20 sm:max-h-[calc(100vh-5rem)] sm:px-6 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link: any) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`rounded-xl px-3 py-3 font-manrope text-base transition-colors ${
                    isActive(link.path)
                      ? 'bg-[#FAF5F2] text-[#D4755B] font-semibold'
                      : 'text-[#374151] hover:bg-[#F8F6F6] hover:text-[#D4755B]'
                  }`}
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="my-4 border-t border-gray-100 pt-4">
              {isAuthenticated && user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-2xl border border-[#E6E0DA] bg-[#FAF8F4] p-3">
                    <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#111827] text-sm font-bold text-white">
                      {user.avatarUrl ? (
                        <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
                      ) : (
                        initials
                      )}
                    </div>
                    <div>
                      <p className="font-manrope text-sm font-semibold text-[#111827]">{user.name}</p>
                      <p className="font-manrope text-xs text-[#6B7280]">{user.email}</p>
                    </div>
                  </div>
                  <Link to="/profile" className="block rounded-xl px-3 py-3 font-manrope font-semibold text-[#374151] hover:bg-[#F8F6F6]" onClick={closeMobileMenu}>
                    Profile Dashboard
                  </Link>
                  <Link to="/profile?tab=notifications" className="block rounded-xl px-3 py-3 font-manrope font-semibold text-[#374151] hover:bg-[#F8F6F6]" onClick={closeMobileMenu}>
                    Notifications
                  </Link>
                  <Link to="/my-listings" className="block rounded-xl px-3 py-3 font-manrope font-semibold text-[#374151] hover:bg-[#F8F6F6]" onClick={closeMobileMenu}>
                    My Listings
                  </Link>
                  <Link to="/add-property" className="block rounded-xl bg-[#D4755B] px-6 py-3 text-center font-manrope font-bold text-white transition-all hover:bg-[#B86851]" onClick={closeMobileMenu}>
                    + List Property
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin/dashboard" className="block rounded-xl px-3 py-3 font-manrope font-semibold text-[#374151] hover:bg-[#F8F6F6]" onClick={closeMobileMenu}>
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-xl px-3 py-3 text-left font-manrope font-semibold text-[#B42318] hover:bg-[#FEF3F2]"
                    type="button"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link to="/signin" className="rounded-xl px-3 py-3 font-manrope font-semibold text-[#374151] hover:bg-[#F8F6F6]" onClick={closeMobileMenu}>
                    Sign In
                  </Link>
                  <Link to="/signup" className="rounded-xl bg-[#D4755B] px-6 py-3 text-center font-manrope font-bold text-white transition-all hover:bg-[#B86851]" onClick={closeMobileMenu}>
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.nav>
    </>
  );
};

export default Navbar;
