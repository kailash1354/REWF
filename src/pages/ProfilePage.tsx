import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useAuth } from '../contexts/AuthContext';
import { userAPI } from '../services/api';
import { formatPrice } from '../utils/formatPrice';

type ProfileTab =
  | 'overview'
  | 'saved'
  | 'recent'
  | 'appointments'
  | 'listings'
  | 'notifications'
  | 'settings'
  | 'security';

interface ProfileDashboardData {
  user: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    avatarUrl?: string;
    bio?: string;
    city?: string;
    company?: string;
    emailPreferences?: Record<string, boolean>;
    accountPreferences?: Record<string, boolean>;
    sessions?: Array<{
      sessionId: string;
      userAgent: string;
      ipAddress: string;
      createdAt: string;
      lastSeenAt: string;
    }>;
  };
  profileCompletion: {
    completed: number;
    total: number;
    percentage: number;
  };
  favorites: any[];
  recentViewed: Array<{ property: any; viewedAt: string }>;
  listings: any[];
  appointments: any[];
  bookingHistory: any[];
  notifications: any[];
  activityHistory: Array<{
    type: string;
    title: string;
    status: string;
    timestamp: string;
    description: string;
  }>;
  stats: {
    savedProperties: number;
    recentViews: number;
    activeListings: number;
    appointments: number;
  };
}

const tabs: Array<{ id: ProfileTab; label: string; icon: string }> = [
  { id: 'overview', label: 'Dashboard', icon: 'dashboard' },
  { id: 'saved', label: 'Saved Homes', icon: 'favorite' },
  { id: 'recent', label: 'Recently Viewed', icon: 'history' },
  { id: 'appointments', label: 'Appointments', icon: 'event' },
  { id: 'listings', label: 'Listings', icon: 'real_estate_agent' },
  { id: 'notifications', label: 'Notifications', icon: 'notifications' },
  { id: 'settings', label: 'Preferences', icon: 'tune' },
  { id: 'security', label: 'Security', icon: 'shield' },
];

const ProfilePage: React.FC = () => {
  const { isAuthenticated, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<ProfileDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [avatarSaving, setAvatarSaving] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });
  const [profileForm, setProfileForm] = useState({
    name: '',
    phone: '',
    bio: '',
    city: '',
    company: '',
  });

  const activeTab = (searchParams.get('tab') as ProfileTab) || 'overview';

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getProfileDashboard();
      const payload = response.data as ProfileDashboardData;
      setData(payload);
      setProfileForm({
        name: payload.user?.name || '',
        phone: payload.user?.phone || '',
        bio: payload.user?.bio || '',
        city: payload.user?.city || '',
        company: payload.user?.company || '',
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load your profile dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/signin', { replace: true });
      return;
    }

    if (isAuthenticated) {
      fetchDashboard();
    }
  }, [isAuthenticated, isLoading, navigate]);

  const setTab = (tab: ProfileTab) => setSearchParams({ tab });

  const initials = useMemo(() => {
    return (data?.user?.name || 'Build Estate')
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }, [data?.user?.name]);

  const handleProfileSave = async () => {
    try {
      setSaving(true);
      await userAPI.updateProfile({
        ...profileForm,
        emailPreferences: data?.user?.emailPreferences,
        accountPreferences: data?.user?.accountPreferences,
      });
      toast.success('Profile updated successfully.');
      await fetchDashboard();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePreference = async (
    preferenceGroup: 'emailPreferences' | 'accountPreferences',
    key: string
  ) => {
    if (!data) return;
    const currentGroup = data.user[preferenceGroup] || {};

    try {
      await userAPI.updateProfile({
        emailPreferences:
          preferenceGroup === 'emailPreferences'
            ? { ...currentGroup, [key]: !currentGroup[key] }
            : data.user.emailPreferences,
        accountPreferences:
          preferenceGroup === 'accountPreferences'
            ? { ...currentGroup, [key]: !currentGroup[key] }
            : data.user.accountPreferences,
      });
      await fetchDashboard();
      toast.success('Preferences updated.');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update preferences.');
    }
  };

  const handlePasswordChange = async () => {
    try {
      setPasswordSaving(true);
      await userAPI.changePassword(passwordForm);
      setPasswordForm({ currentPassword: '', newPassword: '' });
      toast.success('Password updated successfully.');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update password.');
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      setAvatarSaving(true);
      await userAPI.uploadAvatar(formData);
      toast.success('Profile image updated.');
      await fetchDashboard();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to upload profile image.');
    } finally {
      setAvatarSaving(false);
      event.target.value = '';
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setDeletingAccount(true);
      await userAPI.deleteAccount();
      logout();
      toast.success('Your account has been deleted.');
      navigate('/', { replace: true });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete account.');
    } finally {
      setDeletingAccount(false);
    }
  };

  if (isLoading || loading || !data) {
    return (
      <div className="min-h-screen bg-[#FAF8F4]">
        <Navbar />
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6">
              <div className="h-20 w-20 animate-pulse rounded-full bg-[#E6E0DA]" />
              <div className="mt-4 h-6 w-40 animate-pulse rounded bg-[#E6E0DA]" />
              <div className="mt-2 h-4 w-52 animate-pulse rounded bg-[#E6E0DA]" />
            </div>
            <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6">
              <div className="h-8 w-52 animate-pulse rounded bg-[#E6E0DA]" />
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {[...Array(4)].map((_, index) => (
                  <div key={index} className="h-28 animate-pulse rounded-2xl bg-[#F3EDE8]" />
                ))}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const renderPropertyCard = (property: any, meta?: React.ReactNode) => (
    <div key={property._id || property.property?._id} className="rounded-3xl border border-[#E6E0DA] bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="h-40 w-full overflow-hidden rounded-2xl bg-[#F3EDE8] sm:w-44 sm:flex-shrink-0">
          {property.image?.[0] || property.property?.image?.[0] ? (
            <img
              src={property.image?.[0] || property.property?.image?.[0]}
              alt={property.title || property.property?.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#9CA3AF]">
              <span className="material-icons text-4xl">image</span>
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-fraunces text-xl text-[#221410]">{property.title || property.property?.title}</p>
              <p className="mt-1 font-manrope text-sm text-[#6B7280]">{property.location || property.property?.location}</p>
            </div>
            <span className="rounded-full bg-[#FAF5F2] px-3 py-1 font-manrope text-xs font-semibold uppercase tracking-wide text-[#D4755B]">
              {property.status || property.availability || 'Saved'}
            </span>
          </div>
          <p className="mt-3 font-space-mono text-lg font-bold text-[#D4755B]">
            {formatPrice(property.price || property.property?.price || 0)}
          </p>
          {meta ? <div className="mt-3">{meta}</div> : null}
          <div className="mt-4">
            <Link
              to={`/property/${property._id || property.property?._id}`}
              className="inline-flex items-center gap-2 font-manrope text-sm font-semibold text-[#111827] transition-colors hover:text-[#D4755B]"
            >
              View property
              <span className="material-icons text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  const emptyState = (title: string, description: string, cta?: React.ReactNode) => (
    <div className="rounded-[28px] border border-dashed border-[#D7D2CB] bg-[#FFFCFA] px-6 py-14 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EDE8] text-[#D4755B]">
        <span className="material-icons text-3xl">sentiment_satisfied</span>
      </div>
      <h3 className="mt-5 font-fraunces text-2xl text-[#221410]">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg font-manrope text-sm text-[#6B7280]">{description}</p>
      {cta ? <div className="mt-6">{cta}</div> : null}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF8F4]">
      <Navbar />

      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-[104px]">
            <div className="overflow-hidden rounded-[28px] border border-[#E6E0DA] bg-white shadow-[0_24px_50px_-34px_rgba(17,24,39,0.28)]">
              <div className="bg-[#111827] px-6 py-8 text-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white/10 text-xl font-bold">
                    {data.user.avatarUrl ? (
                      <img src={data.user.avatarUrl} alt={data.user.name} className="h-full w-full object-cover" />
                    ) : (
                      initials
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-fraunces text-2xl">{data.user.name}</p>
                    <p className="truncate font-manrope text-sm text-white/70">{data.user.email}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between font-manrope text-xs uppercase tracking-[0.22em] text-white/70">
                    <span>Profile Completion</span>
                    <span>{data.profileCompletion.percentage}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#D4755B] transition-all"
                      style={{ width: `${data.profileCompletion.percentage}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="p-3">
                <nav className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTab(tab.id)}
                      className={`flex min-h-[48px] items-center gap-3 rounded-2xl px-4 py-3 text-left font-manrope text-sm transition-all ${
                        activeTab === tab.id
                          ? 'bg-[#FAF5F2] font-semibold text-[#D4755B]'
                          : 'text-[#374151] hover:bg-[#F8F6F6]'
                      }`}
                    >
                      <span className="material-icons text-lg">{tab.icon}</span>
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          <main className="space-y-6">
            {activeTab === 'overview' && (
              <>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: 'Saved Properties', value: data.stats.savedProperties, icon: 'favorite' },
                    { label: 'Recent Views', value: data.stats.recentViews, icon: 'visibility' },
                    { label: 'Active Listings', value: data.stats.activeListings, icon: 'real_estate_agent' },
                    { label: 'Appointments', value: data.stats.appointments, icon: 'event' },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-[28px] border border-[#E6E0DA] bg-white p-5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-manrope text-sm text-[#6B7280]">{stat.label}</p>
                          <p className="mt-3 font-fraunces text-4xl text-[#221410]">{stat.value}</p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF5F2] text-[#D4755B]">
                          <span className="material-icons">{stat.icon}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                  <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="font-fraunces text-2xl text-[#221410]">Recent Activity</p>
                        <p className="mt-1 font-manrope text-sm text-[#6B7280]">Everything you’ve done across listings, views, and bookings.</p>
                      </div>
                      <button type="button" onClick={() => setTab('recent')} className="font-manrope text-sm font-semibold text-[#D4755B]">
                        Open recent views
                      </button>
                    </div>
                    <div className="space-y-3">
                      {data.activityHistory.length === 0
                        ? emptyState('No activity yet', 'Your recent property activity will appear here as you browse, save, and schedule viewings.')
                        : data.activityHistory.map((item, index) => (
                            <div key={`${item.type}-${index}`} className="rounded-2xl border border-[#F1ECE7] bg-[#FCFAF8] p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-manrope text-sm font-semibold text-[#221410]">{item.title}</p>
                                <span className="font-manrope text-xs text-[#6B7280]">
                                  {new Date(item.timestamp).toLocaleString()}
                                </span>
                              </div>
                              <p className="mt-2 font-manrope text-sm text-[#6B7280]">{item.description}</p>
                            </div>
                          ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                      <p className="font-fraunces text-2xl text-[#221410]">Notifications</p>
                      <div className="mt-4 space-y-3">
                        {data.notifications.length === 0 ? (
                          <p className="font-manrope text-sm text-[#6B7280]">No notifications available right now.</p>
                        ) : (
                          data.notifications.slice(0, 3).map((notification) => (
                            <div key={notification._id} className="rounded-2xl border border-[#F1ECE7] p-4">
                              <p className="font-manrope text-sm font-semibold text-[#221410]">{notification.title}</p>
                              <p className="mt-2 font-manrope text-sm text-[#6B7280]">{notification.message}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                      <p className="font-fraunces text-2xl text-[#221410]">Account Snapshot</p>
                      <div className="mt-4 space-y-3 font-manrope text-sm text-[#6B7280]">
                        <div className="flex items-center justify-between"><span>City</span><span>{data.user.city || 'Not set'}</span></div>
                        <div className="flex items-center justify-between"><span>Company</span><span>{data.user.company || 'Not set'}</span></div>
                        <div className="flex items-center justify-between"><span>Phone</span><span>{data.user.phone || 'Not set'}</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'saved' && (
              <div className="space-y-4">
                {data.favorites.length === 0
                  ? emptyState('No saved properties yet', 'Save listings you love and they’ll appear here for quick access.', <Link to="/properties" className="inline-flex rounded-xl bg-[#D4755B] px-5 py-3 font-manrope font-bold text-white">Browse properties</Link>)
                  : data.favorites.map((property) => renderPropertyCard(property))}
              </div>
            )}

            {activeTab === 'recent' && (
              <div className="space-y-4">
                {data.recentViewed.length === 0
                  ? emptyState('No recent views yet', 'Properties you open will show up here so you can revisit them without losing context.')
                  : data.recentViewed.map((entry) =>
                      renderPropertyCard(entry.property, <p className="font-manrope text-sm text-[#6B7280]">Viewed on {new Date(entry.viewedAt).toLocaleString()}</p>)
                    )}
              </div>
            )}

            {activeTab === 'appointments' && (
              <div className="space-y-4">
                {data.appointments.length === 0
                  ? emptyState('No appointments booked', 'Schedule viewings from any property page and we’ll keep your booking history here.', <Link to="/properties" className="inline-flex rounded-xl bg-[#D4755B] px-5 py-3 font-manrope font-bold text-white">Find a property</Link>)
                  : data.appointments.map((appointment) => (
                      <div key={appointment._id} className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="font-fraunces text-2xl text-[#221410]">{appointment.propertyId?.title || 'Property viewing'}</p>
                            <p className="mt-1 font-manrope text-sm text-[#6B7280]">{appointment.propertyId?.location}</p>
                          </div>
                          <span className="rounded-full bg-[#FAF5F2] px-3 py-1 font-manrope text-xs font-semibold uppercase tracking-wide text-[#D4755B]">
                            {appointment.status}
                          </span>
                        </div>
                        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                          <div className="rounded-2xl bg-[#FCFAF8] p-4">
                            <p className="font-manrope text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">Date</p>
                            <p className="mt-2 font-manrope text-sm font-semibold text-[#221410]">{new Date(appointment.date).toLocaleDateString()}</p>
                          </div>
                          <div className="rounded-2xl bg-[#FCFAF8] p-4">
                            <p className="font-manrope text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">Time</p>
                            <p className="mt-2 font-manrope text-sm font-semibold text-[#221410]">{appointment.time}</p>
                          </div>
                          <div className="rounded-2xl bg-[#FCFAF8] p-4">
                            <p className="font-manrope text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">Meeting</p>
                            <p className="mt-2 font-manrope text-sm font-semibold text-[#221410]">{appointment.meetingPlatform || 'To be assigned'}</p>
                          </div>
                          <div className="rounded-2xl bg-[#FCFAF8] p-4">
                            <p className="font-manrope text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">Booking History</p>
                            <p className="mt-2 font-manrope text-sm font-semibold text-[#221410]">Booked {new Date(appointment.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
              </div>
            )}

            {activeTab === 'listings' && (
              <div className="space-y-4">
                {data.listings.length === 0
                  ? emptyState('No property submissions yet', 'Create your first listing and manage its review lifecycle from this account center.', <Link to="/add-property" className="inline-flex rounded-xl bg-[#D4755B] px-5 py-3 font-manrope font-bold text-white">Add a listing</Link>)
                  : data.listings.map((listing) =>
                      renderPropertyCard(listing, <p className="font-manrope text-sm text-[#6B7280]">Updated on {new Date(listing.updatedAt).toLocaleDateString()}</p>)
                    )}
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                {data.notifications.length === 0
                  ? emptyState('No notifications at the moment', 'Important listing, appointment, and platform updates will appear here.')
                  : data.notifications.map((notification) => (
                      <div key={notification._id} className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="font-fraunces text-2xl text-[#221410]">{notification.title}</p>
                            <p className="mt-2 font-manrope text-sm text-[#6B7280]">{notification.message}</p>
                          </div>
                          <span className="rounded-full bg-[#FAF5F2] px-3 py-1 font-manrope text-xs font-semibold uppercase tracking-wide text-[#D4755B]">
                            {notification.type}
                          </span>
                        </div>
                      </div>
                    ))}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
                <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-fraunces text-3xl text-[#221410]">Personal Information</p>
                      <p className="mt-2 font-manrope text-sm text-[#6B7280]">Manage your account details, public profile, and avatar.</p>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E6E0DA] px-4 py-3 font-manrope text-sm font-semibold text-[#374151]">
                      <span className="material-icons text-[#D4755B]">photo_camera</span>
                      {avatarSaving ? 'Uploading...' : 'Upload photo'}
                      <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
                    </label>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <input className="rounded-2xl border border-[#E6E0DA] px-4 py-3 font-manrope text-base" placeholder="Full name" value={profileForm.name} onChange={(e) => setProfileForm((current) => ({ ...current, name: e.target.value }))} />
                    <input className="rounded-2xl border border-[#E6E0DA] px-4 py-3 font-manrope text-base" placeholder="Phone number" value={profileForm.phone} onChange={(e) => setProfileForm((current) => ({ ...current, phone: e.target.value }))} />
                    <input className="rounded-2xl border border-[#E6E0DA] px-4 py-3 font-manrope text-base" placeholder="City" value={profileForm.city} onChange={(e) => setProfileForm((current) => ({ ...current, city: e.target.value }))} />
                    <input className="rounded-2xl border border-[#E6E0DA] px-4 py-3 font-manrope text-base" placeholder="Company" value={profileForm.company} onChange={(e) => setProfileForm((current) => ({ ...current, company: e.target.value }))} />
                    <textarea className="min-h-[160px] rounded-2xl border border-[#E6E0DA] px-4 py-3 font-manrope text-base md:col-span-2" placeholder="Tell buyers and agents a bit about yourself." value={profileForm.bio} onChange={(e) => setProfileForm((current) => ({ ...current, bio: e.target.value }))} />
                  </div>

                  <button type="button" onClick={handleProfileSave} disabled={saving} className="mt-6 rounded-xl bg-[#D4755B] px-5 py-3 font-manrope font-bold text-white transition-all hover:bg-[#B86851] disabled:cursor-not-allowed disabled:opacity-70">
                    {saving ? 'Saving...' : 'Save profile'}
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                    <p className="font-fraunces text-2xl text-[#221410]">Email Preferences</p>
                    <div className="mt-4 space-y-3">
                      {Object.entries(data.user.emailPreferences || {}).map(([key, enabled]) => (
                        <button key={key} type="button" onClick={() => handleTogglePreference('emailPreferences', key)} className="flex w-full items-center justify-between rounded-2xl border border-[#F1ECE7] bg-[#FCFAF8] px-4 py-3 font-manrope text-left text-sm text-[#374151]">
                          <span>{key}</span>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${enabled ? 'bg-[#D4755B] text-white' : 'bg-[#E5E7EB] text-[#6B7280]'}`}>{enabled ? 'On' : 'Off'}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                    <p className="font-fraunces text-2xl text-[#221410]">Account Preferences</p>
                    <div className="mt-4 space-y-3">
                      {Object.entries(data.user.accountPreferences || {}).map(([key, enabled]) => (
                        <button key={key} type="button" onClick={() => handleTogglePreference('accountPreferences', key)} className="flex w-full items-center justify-between rounded-2xl border border-[#F1ECE7] bg-[#FCFAF8] px-4 py-3 font-manrope text-left text-sm text-[#374151]">
                          <span>{key}</span>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${enabled ? 'bg-[#D4755B] text-white' : 'bg-[#E5E7EB] text-[#6B7280]'}`}>{enabled ? 'On' : 'Off'}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
                <div className="rounded-[28px] border border-[#E6E0DA] bg-white p-6 shadow-sm">
                  <p className="font-fraunces text-3xl text-[#221410]">Security Settings</p>
                  <p className="mt-2 font-manrope text-sm text-[#6B7280]">Change your password and review the sessions currently associated with your account.</p>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <input type="password" className="rounded-2xl border border-[#E6E0DA] px-4 py-3 font-manrope text-base" placeholder="Current password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm((current) => ({ ...current, currentPassword: e.target.value }))} />
                    <input type="password" className="rounded-2xl border border-[#E6E0DA] px-4 py-3 font-manrope text-base" placeholder="New password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm((current) => ({ ...current, newPassword: e.target.value }))} />
                  </div>

                  <button type="button" onClick={handlePasswordChange} disabled={passwordSaving} className="mt-6 rounded-xl bg-[#111827] px-5 py-3 font-manrope font-bold text-white transition-all hover:bg-[#1F2937] disabled:cursor-not-allowed disabled:opacity-70">
                    {passwordSaving ? 'Updating...' : 'Change password'}
                  </button>

                  <div className="mt-10">
                    <p className="font-fraunces text-2xl text-[#221410]">Login Sessions</p>
                    <div className="mt-4 space-y-3">
                      {(data.user.sessions || []).length === 0
                        ? emptyState('No active sessions recorded', 'Your future sign-ins will appear here for audit visibility.')
                        : data.user.sessions?.map((session) => (
                            <div key={session.sessionId} className="rounded-2xl border border-[#F1ECE7] bg-[#FCFAF8] p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-manrope text-sm font-semibold text-[#221410]">{session.userAgent || 'Unknown device'}</p>
                                <span className="font-manrope text-xs text-[#6B7280]">Last seen {new Date(session.lastSeenAt).toLocaleString()}</span>
                              </div>
                              <p className="mt-2 font-manrope text-sm text-[#6B7280]">IP: {session.ipAddress || 'Unavailable'}</p>
                            </div>
                          ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[28px] border border-[#F5C2C7] bg-white p-6 shadow-sm">
                  <p className="font-fraunces text-2xl text-[#7A271A]">Delete Account</p>
                  <p className="mt-2 font-manrope text-sm text-[#6B7280]">
                    Deleting your account removes your profile, listings, appointments, and dashboard history from the platform.
                  </p>
                  <button
                    type="button"
                    disabled={deletingAccount}
                    onClick={handleDeleteAccount}
                    className="mt-6 w-full rounded-xl bg-[#B42318] px-5 py-3 font-manrope font-bold text-white transition-all hover:bg-[#912018] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {deletingAccount ? 'Deleting account...' : 'Delete my account'}
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProfilePage;
