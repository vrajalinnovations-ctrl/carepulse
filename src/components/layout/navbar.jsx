import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Bell,
    Mail,
    Settings,
    X,
    User,
    Shield,
    Sliders,
    CreditCard,
    LogOut,
    ShieldAlert,
    Activity,
    Maximize2,
    Minimize2,
    ArrowRight,
    PanelLeftClose,
    PanelLeftOpen,
    ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoSm from '../../assets/logo/logo-sm.png';
import { useTheme } from '../../context/theme-context';
import { toast } from '../../context/toast-context';
import {
    cx,
    FONT_MONO,
    POPOVER_TRANSITION,
    ORGANIC_SURFACES,
    iconButtonClass,
} from '../../lib/ui-helpers';
import AnimatedThemeToggler from '../ui/animated-theme-toggler';

const QUICK_ROUTES = [
    { label: 'Clinical overview', category: 'Dashboard', path: '/' },
    { label: 'Patient directory & registry', category: 'Patients', path: '/patients' },
    { label: 'Appointments & consultations', category: 'Schedule', path: '/appointments' },
    { label: 'Vitals & bedside telemetry', category: 'Telemetry', path: '/vitals' },
    { label: 'Physicians & staff roster', category: 'Staff', path: '/staff' },
    { label: 'Wards & bed capacity', category: 'Facilities', path: '/wards' },
    { label: 'Lab diagnostics & pathology', category: 'Diagnostics', path: '/lab-results' },
    { label: 'Hospital pharmacy & dispensary', category: 'Pharmacy', path: '/pharmacy' },
    { label: 'Emergency & trauma triage', category: 'Emergency', path: '/emergency' },
    { label: 'Facility & network settings', category: 'Settings', path: '/settings' },
    { label: 'Clinical epidemiology charts', category: 'Analytics', path: '/charts' },
    { label: 'Master records table', category: 'Records', path: '/tables' },
];

const INITIAL_MESSAGES = [
    {
        id: 'msg-1',
        initials: 'AP',
        sender: 'Dr. Arthur Pendelton',
        time: '10m ago',
        text: 'STAT Troponin I panel requested for Bay 01',
        path: '/lab-results',
        unread: true,
    },
    {
        id: 'msg-2',
        initials: 'ER',
        sender: 'Nurse Elena Rostova',
        time: '35m ago',
        text: 'ICU Bed 02 arterial line recalibrated',
        path: '/vitals',
        unread: true,
    },
    {
        id: 'msg-3',
        initials: 'RX',
        sender: 'Central Pharmacy',
        time: '1h ago',
        text: 'Batch RX-7041 Atorvastatin ready',
        path: '/pharmacy',
        unread: true,
    },
];

const INITIAL_ALERTS = [
    {
        id: 'alt-1',
        icon: 'alert',
        title: 'ICU-04 Telemetry Alert',
        text: 'Patient SpO2 dropped below 91% in Room 4B',
        time: '2 min ago',
        path: '/vitals',
        unread: true,
    },
    {
        id: 'alt-2',
        icon: 'activity',
        title: 'Diagnostic Lab Results Ready',
        text: 'Cardiology panel completed for Patient #892',
        time: '25 min ago',
        path: '/lab-results',
        unread: true,
    },
];

const PROFILE_LINKS = [
    { label: 'My profile', path: '/staff', meta: 'View', Icon: User },
    { label: 'Security & 2FA', path: '/settings', meta: 'Active', metaTone: 'positive', Icon: Shield },
    { label: 'Preferences', action: 'settings', Icon: Sliders },
    { label: 'Billing & claims', path: '/tables', Icon: CreditCard },
];

const Navbar = ({
    isDark = true,
    navbarPosition: propNavbarPosition,
    isSidebarExpanded = true,
    sidebarOpen = true,
    setSidebarOpen,
    setMobileSidebar,
    toggleTheme,
    settingsOpen = false,
    setSettingsOpen,
}) => {
    const navigate = useNavigate();
    const themeCtx = useTheme();
    const navbarPosition = propNavbarPosition || themeCtx?.navbarPosition || 'sticky';
    const [searchFocused, setSearchFocused] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [messagesOpen, setMessagesOpen] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [alerts, setAlerts] = useState(INITIAL_ALERTS);

    const searchContainerRef = useRef(null);
    const searchInputRef = useRef(null);
    const profileRef = useRef(null);
    const notificationsRef = useRef(null);
    const messagesRef = useRef(null);

    const unreadMessagesCount = messages.filter((m) => m.unread).length;
    const unreadAlertsCount = alerts.filter((a) => a.unread).length;

    const searchResults = useMemo(() => {
        const q = searchValue.trim().toLowerCase();
        if (!q) return [];
        return QUICK_ROUTES.filter(
            (r) => r.label.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)
        ).slice(0, 6);
    }, [searchValue]);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
            document.exitFullscreen?.().catch(() => {});
        }
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfileOpen(false);
            }
            if (notificationsRef.current && !notificationsRef.current.contains(e.target)) {
                setNotificationsOpen(false);
            }
            if (messagesRef.current && !messagesRef.current.contains(e.target)) {
                setMessagesOpen(false);
            }
            if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
                setSearchFocused(false);
            }
        };
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                searchInputRef.current?.focus();
                setSearchFocused(true);
            }
            if (e.key === 'Escape') {
                setProfileOpen(false);
                setNotificationsOpen(false);
                setMessagesOpen(false);
                setSearchFocused(false);
                searchInputRef.current?.blur();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchResults.length > 0) {
            navigate(searchResults[0].path);
            setSearchValue('');
            setSearchFocused(false);
            searchInputRef.current?.blur();
        } else if (searchValue.trim()) {
            toast.info(`No module matched "${searchValue.trim()}"`);
        }
    };

    const handleSelectRoute = (path) => {
        navigate(path);
        setSearchValue('');
        setSearchFocused(false);
    };

    const handleMarkAllMessagesRead = () => {
        setMessages((prev) => prev.map((m) => ({ ...m, unread: false })));
        toast.info('All clinical messages marked as read');
    };

    const handleMarkAllAlertsRead = () => {
        setAlerts((prev) => prev.map((a) => ({ ...a, unread: false })));
        toast.info('All clinical alerts acknowledged');
    };

    const popoverSurface = cx(
        'absolute end-0 top-full mt-2 rounded-2xl p-1.5 border backdrop-blur-2xl z-50',
        'bg-white/75 dark:bg-stone-950/80',
        ORGANIC_SURFACES.hairlineStrong,
        ORGANIC_SURFACES.glassRim,
        ORGANIC_SURFACES.popoverShadow
    );

    const popoverRowClass =
        'w-full text-start p-2.5 rounded-xl text-xs flex items-start gap-2.5 transition-colors duration-150 cursor-pointer hover:bg-primary/15';

    const dockItemClass = (active) =>
        cx(
            'relative w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
            active
                ? 'bg-primary text-white shadow-xs'
                : isDark
                    ? 'text-stone-300 hover:text-white hover:bg-white/10'
                    : 'text-stone-600 hover:text-stone-950 hover:bg-white/75'
        );

    return (
        <header
            role="banner"
            className={cx(
                navbarPosition === 'sticky' ? 'sticky top-0 z-40' : 'relative z-20',
                'h-16 px-4 sm:px-5 lg:px-6 flex items-center justify-between gap-3 sm:gap-4 border-b transition-colors duration-200 backdrop-blur-2xl shadow-xs',
                isDark ? 'bg-stone-950/30' : 'bg-white/25',
                ORGANIC_SURFACES.hairline,
                ORGANIC_SURFACES.glassRim
            )}
        >
            {/* Left: Sidebar Toggle, Mobile Brand & Left-Aligned Command Search */}
            <div className="flex items-center gap-2.5 sm:gap-3 flex-1 min-w-0">
                <button
                    type="button"
                    aria-label={sidebarOpen ? 'Collapse navigation sidebar' : 'Expand navigation sidebar'}
                    aria-expanded={isSidebarExpanded}
                    onClick={() => {
                        if (window.innerWidth < 1024) {
                            setMobileSidebar && setMobileSidebar((prev) => !prev);
                        } else {
                            setSidebarOpen && setSidebarOpen(!sidebarOpen);
                        }
                    }}
                    className={cx(iconButtonClass(isDark, false), 'rounded-full shrink-0')}
                >
                    {isSidebarExpanded ? (
                        <PanelLeftClose size={16} strokeWidth={1.5} className="rtl:rotate-180" />
                    ) : (
                        <PanelLeftOpen size={16} strokeWidth={1.5} className="rtl:rotate-180" />
                    )}
                </button>

                <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="lg:hidden flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary p-1 shrink-0"
                >
                    <img src={logoSm} alt="PulseCare" className="w-7 h-7 object-contain" />
                </button>

                {/* Command Search */}
                <div ref={searchContainerRef} className="relative flex-1 max-w-sm md:max-w-md min-w-0">
                    <form
                        role="search"
                        aria-label="Console search"
                        onSubmit={handleSearchSubmit}
                        className={cx(
                            'relative w-full h-10 flex items-center gap-2.5 rounded-full px-3.5 border transition-colors duration-150 backdrop-blur-xl',
                            ORGANIC_SURFACES.glassRim,
                            searchFocused
                                ? isDark
                                    ? 'bg-white/15 border-primary ring-2 ring-primary/20'
                                    : 'bg-white/75 border-primary ring-2 ring-primary/20 shadow-xs'
                                : isDark
                                    ? 'bg-white/5 border-white/10 hover:border-primary/40 hover:bg-white/10'
                                    : 'bg-white/45 border-white/70 hover:border-primary/40 hover:bg-white/65 shadow-xs'
                        )}
                    >
                        <Search
                            size={16}
                            strokeWidth={1.5}
                            className={cx(
                                'shrink-0 transition-colors duration-150',
                                searchFocused ? 'text-primary' : ORGANIC_SURFACES.textMuted
                            )}
                            aria-hidden="true"
                        />
                        <input
                            ref={searchInputRef}
                            type="search"
                            placeholder="Search patients, wards, labs..."
                            aria-label="Search modules, patients, doctors, and medical records"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            onFocus={() => setSearchFocused(true)}
                            className={cx(
                                'bg-transparent outline-none w-full text-sm font-normal text-start',
                                isDark
                                    ? 'text-stone-100 placeholder:text-stone-400'
                                    : 'text-stone-900 placeholder:text-stone-500'
                            )}
                        />

                        {searchValue && (
                            <button
                                type="button"
                                aria-label="Clear search input"
                                onClick={() => setSearchValue('')}
                                className={cx(
                                    'shrink-0 p-1 rounded-full transition-colors cursor-pointer',
                                    ORGANIC_SURFACES.textMuted,
                                    isDark ? 'hover:bg-white/10 hover:text-white' : 'hover:bg-white/70 hover:text-primary'
                                )}
                            >
                                <X size={14} strokeWidth={1.5} />
                            </button>
                        )}

                        {!searchFocused && !searchValue && (
                            <kbd
                                className={cx(
                                    FONT_MONO,
                                    'hidden sm:inline-flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full border text-xs leading-none',
                                    isDark
                                        ? 'bg-white/5 border-white/10 text-stone-400'
                                        : 'bg-white/70 border-white/80 text-stone-500'
                                )}
                                aria-hidden="true"
                            >
                                ⌘K
                            </kbd>
                        )}
                    </form>

                    {searchFocused && searchValue.trim().length > 0 && (
                        <div
                            className={cx(
                                'absolute inset-x-0 top-full mt-2 rounded-2xl p-1.5 border backdrop-blur-2xl z-50',
                                'bg-white/75 dark:bg-stone-950/80',
                                ORGANIC_SURFACES.hairlineStrong,
                                ORGANIC_SURFACES.glassRim,
                                ORGANIC_SURFACES.popoverShadow
                            )}
                        >
                            {searchResults.length > 0 ? (
                                <div className="space-y-0.5">
                                    {searchResults.map((item) => (
                                        <button
                                            key={item.path}
                                            type="button"
                                            onClick={() => handleSelectRoute(item.path)}
                                            className="w-full h-9 flex items-center justify-between px-3 rounded-xl text-xs transition-colors duration-150 cursor-pointer text-start hover:bg-primary/10 group"
                                        >
                                            <span className={cx('font-medium truncate group-hover:text-primary-700 dark:group-hover:text-primary-400', ORGANIC_SURFACES.textPrimary)}>
                                                {item.label}
                                            </span>
                                            <span className={cx('flex items-center gap-2 shrink-0', ORGANIC_SURFACES.textMuted)}>
                                                <span>{item.category}</span>
                                                <ArrowRight size={14} strokeWidth={1.5} className="rtl:rotate-180 group-hover:text-primary" />
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className={cx('px-3 py-2 text-xs', ORGANIC_SURFACES.textMuted)}>
                                    No modules match "{searchValue}"
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Right: Telemetry Chip, Frosted Utility Dock & Profile Pill */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                <div
                    className={cx(
                        'hidden xl:flex items-center gap-2 h-9 px-3 rounded-full border backdrop-blur-xl',
                        ORGANIC_SURFACES.glassRim,
                        isDark
                            ? 'bg-primary/15 border-primary/30'
                            : 'bg-primary/10 border-primary/25'
                    )}
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                    <span className={cx(FONT_MONO, 'text-xs font-medium text-primary-700 dark:text-primary-300')}>
                        Clinical active
                    </span>
                </div>

                {/* Grouped Frosted Utility Dock */}
                <div
                    className={cx(
                        'flex items-center gap-0.5 p-1 rounded-full border backdrop-blur-xl',
                        ORGANIC_SURFACES.glassRim,
                        isDark
                            ? 'bg-white/5 border-white/10'
                            : 'bg-white/45 border-white/70 shadow-xs'
                    )}
                >
                    <button
                        type="button"
                        aria-label={isFullscreen ? 'Exit fullscreen mode' : 'Enter fullscreen mode'}
                        onClick={toggleFullscreen}
                        className={cx('hidden md:flex', dockItemClass(isFullscreen))}
                    >
                        {isFullscreen ? (
                            <Minimize2 size={16} strokeWidth={1.5} />
                        ) : (
                            <Maximize2 size={16} strokeWidth={1.5} />
                        )}
                    </button>

                    <AnimatedThemeToggler
                        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                        theme={isDark ? 'dark' : 'light'}
                        blur={90}
                        duration={1400}
                        onThemeChange={(newTheme) => {
                            if (themeCtx?.setTheme) {
                                themeCtx.setTheme(newTheme);
                            } else if (toggleTheme) {
                                toggleTheme();
                            }
                        }}
                        className={cx('hidden md:flex', dockItemClass(false))}
                    />

                    {/* Messages Dropdown */}
                    <div className="relative hidden md:block" ref={messagesRef}>
                        <button
                            type="button"
                            aria-label="View messages"
                            aria-expanded={messagesOpen}
                            onClick={() => setMessagesOpen(!messagesOpen)}
                            className={dockItemClass(messagesOpen)}
                        >
                            <Mail size={16} strokeWidth={1.5} />
                            {unreadMessagesCount > 0 && (
                                <span className="absolute top-1.5 end-1.5 w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                            )}
                        </button>

                    <AnimatePresence>
                        {messagesOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={POPOVER_TRANSITION}
                                className={cx(popoverSurface, 'w-80')}
                            >
                                <div className={cx('flex items-center justify-between px-2 py-2 mb-1 border-b', ORGANIC_SURFACES.hairline)}>
                                    <div className="flex items-center gap-2">
                                        <h3 className={cx('text-xs font-medium', ORGANIC_SURFACES.textPrimary)}>
                                            Clinical messages
                                        </h3>
                                        {unreadMessagesCount > 0 && (
                                            <span className={cx(FONT_MONO, 'text-xs tabular-nums px-1.5 py-0.5 rounded-full bg-primary/10 text-primary-700 dark:text-primary-400')}>
                                                {unreadMessagesCount} unread
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        className="text-xs text-primary-700 dark:text-primary-400 hover:underline font-medium cursor-pointer"
                                        onClick={handleMarkAllMessagesRead}
                                    >
                                        Mark all read
                                    </button>
                                </div>

                                <div className="space-y-0.5">
                                    {messages.map((msg) => (
                                        <button
                                            key={msg.id}
                                            type="button"
                                            onClick={() => {
                                                setMessages((prev) =>
                                                    prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m))
                                                );
                                                setMessagesOpen(false);
                                                navigate(msg.path);
                                            }}
                                            className={cx(popoverRowClass, !msg.unread && 'opacity-65')}
                                        >
                                            <div className="w-8 h-8 rounded-full border border-primary/20 bg-primary/10 text-primary-700 dark:text-primary-400 flex items-center justify-center shrink-0 font-medium text-xs">
                                                {msg.initials}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between gap-2">
                                                    <p className={cx('font-medium text-xs leading-tight truncate', ORGANIC_SURFACES.textPrimary)}>
                                                        {msg.sender}
                                                    </p>
                                                    <span className={cx(FONT_MONO, 'text-xs shrink-0', ORGANIC_SURFACES.textMuted)}>
                                                        {msg.time}
                                                    </span>
                                                </div>
                                                <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                                                    {msg.text}
                                                </p>
                                            </div>
                                        </button>
                                    ))}
                                </div>

                                <div className={cx('mt-1 pt-2 pb-1 border-t text-center', ORGANIC_SURFACES.hairline)}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMessagesOpen(false);
                                            navigate('/staff');
                                        }}
                                        className="text-xs font-medium text-primary-700 dark:text-primary-400 hover:underline cursor-pointer inline-flex items-center gap-1.5"
                                    >
                                        <span>View clinical staff roster</span>
                                        <ArrowRight size={14} strokeWidth={1.5} className="rtl:rotate-180" />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                    {/* Notifications Dropdown */}
                    <div className="relative hidden sm:block" ref={notificationsRef}>
                        <button
                            type="button"
                            aria-label="View notifications"
                            aria-expanded={notificationsOpen}
                            onClick={() => setNotificationsOpen(!notificationsOpen)}
                            className={dockItemClass(notificationsOpen)}
                        >
                            <Bell size={16} strokeWidth={1.5} />
                            {unreadAlertsCount > 0 && (
                                <span
                                    className="absolute top-1.5 end-1.5 w-1.5 h-1.5 rounded-full bg-red-600 dark:bg-red-500"
                                    aria-hidden="true"
                                />
                            )}
                        </button>

                    <AnimatePresence>
                        {notificationsOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={POPOVER_TRANSITION}
                                className={cx(popoverSurface, 'w-80')}
                            >
                                <div className={cx('flex items-center justify-between px-2 py-2 mb-1 border-b', ORGANIC_SURFACES.hairline)}>
                                    <div className="flex items-center gap-2">
                                        <h3 className={cx('text-xs font-medium', ORGANIC_SURFACES.textPrimary)}>
                                            Clinical alerts
                                        </h3>
                                        {unreadAlertsCount > 0 && (
                                            <span className={cx(FONT_MONO, 'text-xs tabular-nums px-1.5 py-0.5 rounded-full bg-primary/10 text-primary-700 dark:text-primary-400')}>
                                                {unreadAlertsCount} active
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        className="text-xs text-primary-700 dark:text-primary-400 hover:underline font-medium cursor-pointer"
                                        onClick={handleMarkAllAlertsRead}
                                    >
                                        Mark all read
                                    </button>
                                </div>

                                <div className="space-y-0.5">
                                    {alerts.map((alert) => {
                                        const isUrgent = alert.icon === 'alert';
                                        return (
                                            <button
                                                key={alert.id}
                                                type="button"
                                                onClick={() => {
                                                    setAlerts((prev) =>
                                                        prev.map((a) => (a.id === alert.id ? { ...a, unread: false } : a))
                                                    );
                                                    setNotificationsOpen(false);
                                                    navigate(alert.path);
                                                }}
                                                className={cx(popoverRowClass, !alert.unread && 'opacity-65')}
                                            >
                                                <div
                                                    className={cx(
                                                        'w-8 h-8 rounded-lg border flex items-center justify-center shrink-0',
                                                        isUrgent
                                                            ? 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-900 text-red-600 dark:text-red-400'
                                                            : 'bg-primary/10 border-primary/20 text-primary-700 dark:text-primary-400'
                                                    )}
                                                >
                                                    {isUrgent ? (
                                                        <ShieldAlert size={16} strokeWidth={1.5} />
                                                    ) : (
                                                        <Activity size={16} strokeWidth={1.5} />
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className={cx('font-medium text-xs leading-tight', ORGANIC_SURFACES.textPrimary)}>
                                                        {alert.title}
                                                    </p>
                                                    <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                                                        {alert.text}
                                                    </p>
                                                    <span className={cx(FONT_MONO, 'text-xs mt-1 inline-block', ORGANIC_SURFACES.textMuted)}>
                                                        {alert.time}
                                                    </span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                    {/* Settings Drawer Toggle */}
                    <button
                        type="button"
                        aria-label="Open customization settings"
                        aria-expanded={settingsOpen}
                        onClick={() => setSettingsOpen && setSettingsOpen(!settingsOpen)}
                        className={dockItemClass(settingsOpen)}
                    >
                        <Settings
                            size={16}
                            strokeWidth={1.5}
                            className={cx('transition-transform duration-200', settingsOpen ? 'rotate-45' : 'rotate-0')}
                            aria-hidden="true"
                        />
                    </button>
                </div>

                {/* User Profile Dropdown */}
                <div className="relative" ref={profileRef}>
                    <button
                        type="button"
                        aria-label="User profile options"
                        aria-expanded={profileOpen}
                        onClick={() => setProfileOpen(!profileOpen)}
                        className={cx(
                            'group relative isolate overflow-hidden flex items-center gap-2 h-10 p-1 xl:pe-3 rounded-full border transition duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-95 backdrop-blur-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 cursor-pointer',
                            profileOpen
                                ? 'bg-linear-to-b from-primary-400 via-primary to-primary-600 text-white border-primary-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-primary/35'
                                : isDark
                                    ? 'bg-white/10 border-white/20 text-stone-100 ring-1 ring-inset ring-white/20 shadow-lg shadow-primary/15 hover:bg-primary/15 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/30'
                                    : 'bg-white/55 border-white/80 text-stone-900 ring-1 ring-inset ring-white/80 shadow-lg shadow-primary/15 hover:bg-primary/15 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/30'
                        )}
                    >
                        <span
                            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-linear-to-r from-transparent via-white/25 to-transparent"
                            aria-hidden="true"
                        />
                        <span
                            className={cx(
                                'relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium shrink-0',
                                profileOpen
                                    ? 'bg-white/20 text-white'
                                    : 'bg-primary text-white shadow-sm shadow-primary/30'
                            )}
                        >
                            SM
                            <span
                                className={cx(
                                    'absolute -bottom-0.5 -end-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2',
                                    isDark ? 'ring-stone-950' : 'ring-white'
                                )}
                                aria-hidden="true"
                            />
                        </span>
                        <span className="relative z-10 hidden xl:block text-xs font-medium truncate">
                            Dr. Sarah
                        </span>
                        <ChevronDown
                            size={15}
                            strokeWidth={1.5}
                            className={cx(
                                'relative z-10 hidden xl:block shrink-0 transition-transform duration-200',
                                profileOpen ? 'rotate-180 text-white/90' : cx('rotate-0', ORGANIC_SURFACES.textMuted)
                            )}
                            aria-hidden="true"
                        />
                    </button>

                    <AnimatePresence>
                        {profileOpen && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 4 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 4 }}
                                transition={POPOVER_TRANSITION}
                                className={cx(popoverSurface, 'w-64 ltr:origin-top-right rtl:origin-top-left')}
                            >
                                <div className="p-2.5 rounded-xl border border-primary/25 bg-primary/10 mb-1.5">
                                    <div className="flex items-center gap-2.5">
                                        <div className="relative shrink-0">
                                            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-xs font-medium shadow-sm shadow-primary/30">
                                                SM
                                            </div>
                                            <span
                                                className={cx(
                                                    'absolute -bottom-0.5 -end-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2',
                                                    isDark ? 'ring-stone-950' : 'ring-white'
                                                )}
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={cx('text-xs font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
                                                Dr. Sarah Mitchell
                                            </p>
                                            <p className="text-xs truncate text-primary-700 dark:text-primary-300 font-medium">
                                                Chief Medical Officer
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-0.5">
                                    {PROFILE_LINKS.map((entry) => {
                                        const Icon = entry.Icon;
                                        return (
                                            <button
                                                key={entry.label}
                                                type="button"
                                                onClick={() => {
                                                    setProfileOpen(false);
                                                    if (entry.action === 'settings') {
                                                        setSettingsOpen && setSettingsOpen(true);
                                                    } else if (entry.path) {
                                                        navigate(entry.path);
                                                    }
                                                }}
                                                className={cx(
                                                    'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors duration-150 cursor-pointer text-start group',
                                                    isDark
                                                        ? 'text-stone-200 hover:bg-primary/25 hover:text-primary-200'
                                                        : 'text-stone-700 hover:bg-primary/15 hover:text-primary-700'
                                                )}
                                            >
                                                <Icon
                                                    size={15}
                                                    strokeWidth={1.5}
                                                    className={cx(
                                                        'shrink-0 opacity-85 transition-colors',
                                                        isDark ? 'group-hover:text-primary-200' : 'group-hover:text-primary-700'
                                                    )}
                                                />
                                                <span className="flex-1 truncate">{entry.label}</span>
                                                {entry.meta && (
                                                    <span
                                                        className={cx(
                                                            FONT_MONO,
                                                            'text-xs px-1.5 py-0.5 rounded-md border shrink-0',
                                                            entry.metaTone === 'positive'
                                                                ? 'border-primary/25 bg-primary/10 text-primary-700 dark:text-primary-300'
                                                                : 'border-stone-200/80 dark:border-white/10 text-stone-500 dark:text-stone-400'
                                                        )}
                                                    >
                                                        {entry.meta}
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                <div className="my-1.5 h-px bg-stone-200/70 dark:bg-white/10" />

                                <button
                                    type="button"
                                    onClick={() => {
                                        setProfileOpen(false);
                                        toast.info('Signed out of PulseCare clinical session');
                                        navigate('/login');
                                    }}
                                    className="w-full text-start flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors duration-150 cursor-pointer text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 hover:text-rose-700 dark:hover:bg-rose-500/25 dark:hover:text-rose-200"
                                >
                                    <LogOut size={15} strokeWidth={1.5} className="shrink-0 opacity-85" />
                                    <span className="flex-1 truncate">Sign out</span>
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
