import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Mail, Settings, Command, X, User, Shield, Sliders, CreditCard, LogOut, ShieldAlert, Activity, Maximize2, Minimize2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoSm from '../../assets/logo/logo-sm.png';
import { useTheme } from '../../context/theme-context';
import { toast } from '../../context/toast-context';
import { cx, FONT_MONO } from './uihelpers';
import AnimatedThemeToggler from '@/components/ui/animated-theme-toggler';

const QUICK_ROUTES = [
    { label: 'Clinical Overview', category: 'Dashboard', path: '/' },
    { label: 'Patient Directory & Registry', category: 'Patients', path: '/patients' },
    { label: 'Appointments & Consultations', category: 'Schedule', path: '/appointments' },
    { label: 'Vitals & Bedside Telemetry', category: 'Telemetry', path: '/vitals' },
    { label: 'Physicians & Staff Roster', category: 'Staff', path: '/staff' },
    { label: 'Wards & Bed Capacity', category: 'Facilities', path: '/wards' },
    { label: 'Lab Diagnostics & Pathology', category: 'Diagnostics', path: '/lab-results' },
    { label: 'Hospital Pharmacy & Dispensary', category: 'Pharmacy', path: '/pharmacy' },
    { label: 'Emergency & Trauma Triage', category: 'Emergency', path: '/emergency' },
    { label: 'Facility & Network Settings', category: 'Settings', path: '/settings' },
    { label: 'Clinical Epidemiology Charts', category: 'Analytics', path: '/charts' },
    { label: 'Master Records Table', category: 'Records', path: '/tables' },
];

const INITIAL_MESSAGES = [
    { id: 'msg-1', initials: 'AP', color: 'bg-emerald-500/20 text-emerald-400', sender: 'Dr. Arthur Pendelton', time: '10m ago', text: 'STAT Troponin I panel requested for Bay 01.', path: '/lab-results', unread: true },
    { id: 'msg-2', initials: 'ER', color: 'bg-cyan-500/20 text-cyan-400', sender: 'Nurse Elena Rostova', time: '35m ago', text: 'ICU Bed 02 arterial line recalibrated.', path: '/vitals', unread: true },
    { id: 'msg-3', initials: 'RX', color: 'bg-primary/20 text-primary', sender: 'Central Pharmacy', time: '1h ago', text: 'Batch RX-7041 Atorvastatin ready.', path: '/pharmacy', unread: true },
];

const INITIAL_ALERTS = [
    { id: 'alt-1', icon: 'alert', color: 'bg-red-500/20 text-red-400', title: 'ICU-04 Telemetry Alert', text: 'Patient SpO2 dropped below 91% in Room 4B', time: '2 min ago', path: '/vitals', unread: true },
    { id: 'alt-2', icon: 'activity', color: 'bg-primary/20 text-primary', title: 'Diagnostic Lab Results Ready', text: 'Cardiology panel completed for Patient #892', time: '25 min ago', path: '/lab-results', unread: true },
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
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen().catch(() => { });
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen().catch(() => { });
            }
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
            toast.info(`No module matched "${searchValue.trim()}". Try Patients, Vitals, Wards, or Lab.`);
        }
    };

    const handleSelectRoute = (path) => {
        navigate(path);
        setSearchValue('');
        setSearchFocused(false);
    };

    const handleMarkAllMessagesRead = () => {
        setMessages((prev) => prev.map((m) => ({ ...m, unread: false })));
        toast.info('All clinical messages marked as read.');
    };

    const handleMarkAllAlertsRead = () => {
        setAlerts((prev) => prev.map((a) => ({ ...a, unread: false })));
        toast.info('All clinical alerts acknowledged.');
    };

    return (
        <header role="banner" className={cx(navbarPosition === 'sticky' ? 'sticky top-0 z-40' : 'relative z-20', 'h-16 flex items-center justify-between border-b transition-colors backdrop-blur-2xl relative', isDark ? 'bg-transparent border-white/10' : 'bg-transparent border-slate-200/60')}>

            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div className={cx("absolute top-0 left-0 right-0 h-px bg-gradient-to-r", isDark ? "from-transparent via-white/40 to-transparent" : "from-transparent via-white to-transparent")} />
                <div className={cx("absolute inset-0 bg-gradient-to-b opacity-30", isDark ? "from-white/10 via-transparent to-transparent" : "from-white/60 via-transparent to-transparent")} />
                <div className={cx("absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r", isDark ? "from-white/5 via-white/15 to-white/5" : "from-black/5 via-black/10 to-black/5")} />
            </div>

            <div className="flex items-center gap-2.5 ps-2 lg:ps-4 shrink-0">
                <button type="button" aria-label={sidebarOpen ? 'Collapse navigation sidebar' : 'Expand navigation sidebar'} aria-expanded={isSidebarExpanded} onClick={() => {
                    if (window.innerWidth < 1024) {
                        setMobileSidebar && setMobileSidebar((prev) => !prev);
                    } else {
                        setSidebarOpen && setSidebarOpen(!sidebarOpen);
                    }
                }}
                    className={cx(
                        'group w-9 h-9 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
                        isDark
                            ? 'text-white/70 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md'
                            : 'text-slate-700 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 shadow-sm'
                    )}
                >
                    <span className={cx('h-0.5 rounded-full bg-current transition-all duration-300 ease-out', isSidebarExpanded ? 'w-4 translate-x-0' : 'w-3 -translate-x-0.5 group-hover:w-4 group-hover:translate-x-0')} aria-hidden="true" />
                    <span className={cx('h-0.5 rounded-full bg-current transition-all duration-300 ease-out', isSidebarExpanded ? 'w-3 translate-x-0.5 group-hover:w-4 group-hover:translate-x-0' : 'w-4 translate-x-0')} aria-hidden="true" />
                </button>

                {/* Mobile Brand Logo */}
                <button type="button" onClick={() => navigate('/')} className="lg:hidden flex items-center gap-1.5 cursor-pointer">
                    <img src={logoSm} alt="CarePulse Logo" className="w-8 h-8 rounded-lg object-contain" />
                </button>
            </div>

            {/* ─── CENTER: Command Palette Search ─── */}
            <div ref={searchContainerRef} className="relative flex-1 flex justify-center px-2 sm:px-4 max-w-xl mx-auto min-w-0">
                <form role="search" aria-label="Console search" onSubmit={handleSearchSubmit} className={cx('group relative w-full flex items-center gap-2.5 rounded-2xl px-3.5 py-2 transition-all duration-300', searchFocused ? isDark ? 'bg-white/10 border border-primary/50 shadow-lg shadow-primary/10 ring-2 ring-primary/20 backdrop-blur-md' : 'bg-white border border-primary/60 shadow-lg shadow-primary/10 ring-2 ring-primary/20' : isDark ? 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-md' : 'bg-white/80 border border-slate-200 hover:bg-white hover:border-slate-300 shadow-sm')}>
                    <Search size={15} className={cx('shrink-0 transition-colors duration-200', searchFocused ? 'text-primary' : isDark ? 'text-white/30' : 'text-slate-400')} aria-hidden="true" />
                    <input
                        ref={searchInputRef}
                        type="search"
                        placeholder="Search modules, patients, vitals, wards…"
                        aria-label="Search modules, patients, doctors, and medical records"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onFocus={() => setSearchFocused(true)}
                        className={cx('bg-transparent outline-none w-full text-sm font-medium placeholder:transition-colors placeholder:truncate text-start', isDark ? 'text-white' : 'text-slate-800')}
                    />

                    {/* Clear button */}
                    {searchValue && (
                        <button type="button" aria-label="Clear search input" onClick={() => setSearchValue('')} className={cx('shrink-0 transition-colors p-0.5 rounded cursor-pointer', isDark ? 'text-white/40 hover:text-white' : 'text-slate-400 hover:text-slate-700')}>
                            <X size={13} />
                        </button>
                    )}

                    {/* Keyboard shortcut badge */}
                    {!searchFocused && !searchValue && (
                        <div className={cx('hidden sm:flex items-center gap-1 shrink-0 px-1.5 py-0.5 rounded-md border', isDark ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200')} aria-hidden="true">
                            <Command size={10} className={isDark ? 'text-white/30' : 'text-slate-400'} />
                            <span className={cx(FONT_MONO, 'text-xs', isDark ? 'text-white/30' : 'text-slate-400')}>K</span>
                        </div>
                    )}
                </form>

                {/* Quick Jump Search Results Dropdown */}
                {searchFocused && searchValue.trim().length > 0 && (
                    <div className={cx(
                        'absolute inset-x-2 sm:inset-x-4 top-full mt-2 rounded-2xl p-2 shadow-2xl backdrop-blur-2xl border z-50',
                        isDark ? 'bg-zinc-900/95 border-white/10 text-white' : 'bg-white/95 border-slate-200 text-slate-800'
                    )}>
                        {searchResults.length > 0 ? (
                            <div className="space-y-1">
                                {searchResults.map((item) => (
                                    <button
                                        key={item.path}
                                        type="button"
                                        onClick={() => handleSelectRoute(item.path)}
                                        className={cx(
                                            'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer text-start',
                                            isDark ? 'hover:bg-white/10 text-white/90' : 'hover:bg-slate-100 text-slate-800'
                                        )}
                                    >
                                        <span className="font-semibold truncate">{item.label}</span>
                                        <span className="flex items-center gap-1.5 text-slate-400 shrink-0">
                                            <span>{item.category}</span>
                                            <ArrowRight size={12} className="rtl:rotate-180" />
                                        </span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="px-3 py-2.5 text-xs text-slate-400">
                                No matching clinical module found for "{searchValue}".
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* ─── RIGHT: Actions ─── */}
            <div className="flex items-center gap-1.5 pe-4 shrink-0">
                {/* System status badge */}
                <div className={cx('hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border me-1', isDark ? 'bg-emerald-500/10 border-emerald-500/20 backdrop-blur-md' : 'bg-emerald-50 border-emerald-200 shadow-sm')}>
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className={cx(FONT_MONO, 'text-xs font-medium', isDark ? 'text-emerald-400' : 'text-emerald-700')}>
                        Clinical Active
                    </span>
                </div>

                {/* Fullscreen mode toggle */}
                <button type="button" aria-label={isFullscreen ? 'Exit fullscreen mode' : 'Enter fullscreen mode'} onClick={toggleFullscreen} className={cx('hidden md:flex w-9 h-9 rounded-xl items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer', isFullscreen ? isDark ? 'bg-primary/20 border border-primary/40 text-primary backdrop-blur-md' : 'bg-primary/10 border border-primary/30 text-primary shadow-sm' : isDark ? 'text-white/60 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md' : 'text-slate-600 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 shadow-sm')}>
                    {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                </button>

                {/* Theme mode toggle */}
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
                    className={cx(
                        'hidden md:flex w-9 h-9 rounded-xl items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
                        isDark
                            ? 'text-white/60 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md'
                            : 'text-slate-600 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 shadow-sm'
                    )}
                />

                {/* Messages / Mail Dropdown */}
                <div className="relative hidden md:block" ref={messagesRef}>
                    <button
                        type="button"
                        aria-label="View messages"
                        aria-expanded={messagesOpen}
                        onClick={() => setMessagesOpen(!messagesOpen)}
                        className={cx(
                            'relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
                            messagesOpen
                                ? isDark
                                    ? 'bg-primary/20 border border-primary/40 text-primary backdrop-blur-md'
                                    : 'bg-primary/10 border border-primary/30 text-primary shadow-sm'
                                : isDark
                                    ? 'text-white/60 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md'
                                    : 'text-slate-600 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 shadow-sm'
                        )}
                    >
                        <Mail size={16} />
                        {unreadMessagesCount > 0 && (
                            <span className="absolute top-2 end-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-sm" aria-hidden="true" />
                        )}
                    </button>

                    <AnimatePresence>
                        {messagesOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                transition={{ duration: 0.15, ease: 'easeOut' }}
                                className={cx(
                                    'absolute end-0 top-full mt-2 w-80 rounded-2xl p-3 shadow-2xl backdrop-blur-2xl border z-50',
                                    isDark
                                        ? 'bg-zinc-900/95 border-white/10 shadow-black/60 text-white'
                                        : 'bg-white/95 border-slate-200 shadow-slate-300/50 text-slate-800'
                                )}
                            >
                                <div className={cx('flex items-center justify-between pb-2 mb-2 border-b', isDark ? 'border-white/10' : 'border-slate-200')}>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-xs font-bold tracking-wide">Clinical Messages</h3>
                                        {unreadMessagesCount > 0 && (
                                            <span className="px-1.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400">
                                                {unreadMessagesCount} New
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        className="text-xs text-primary hover:underline font-medium cursor-pointer"
                                        onClick={handleMarkAllMessagesRead}
                                    >
                                        Mark all read
                                    </button>
                                </div>

                                <div className="space-y-1.5">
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
                                            className={cx(
                                                'w-full text-start p-2.5 rounded-xl text-xs flex items-start gap-2.5 transition-colors cursor-pointer',
                                                isDark ? 'hover:bg-white/10 bg-white/5' : 'hover:bg-slate-100 bg-slate-50/70',
                                                !msg.unread && 'opacity-70'
                                            )}
                                        >
                                            <div className={cx('w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs', msg.color)}>
                                                {msg.initials}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between gap-2">
                                                    <p className="font-semibold text-xs leading-tight truncate">{msg.sender}</p>
                                                    <span className="text-xs text-slate-400 shrink-0">{msg.time}</span>
                                                </div>
                                                <p className="text-xs text-slate-400 truncate mt-0.5">{msg.text}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>

                                <div className={cx('mt-2 pt-2 border-t text-center', isDark ? 'border-white/10' : 'border-slate-200')}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMessagesOpen(false);
                                            navigate('/staff');
                                        }}
                                        className="text-xs font-semibold text-primary hover:underline cursor-pointer inline-flex items-center gap-1"
                                    >
                                        <span>View clinical staff roster</span>
                                        <span className="inline-block rtl:rotate-180">&rarr;</span>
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
                        className={cx(
                            'relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
                            notificationsOpen
                                ? isDark
                                    ? 'bg-primary/20 border border-primary/40 text-primary backdrop-blur-md'
                                    : 'bg-primary/10 border border-primary/30 text-primary shadow-sm'
                                : isDark
                                    ? 'text-white/60 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md'
                                    : 'text-slate-600 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 shadow-sm'
                        )}
                    >
                        <Bell size={16} />
                        {unreadAlertsCount > 0 && (
                            <span className="absolute top-2 end-2 w-1.5 h-1.5 rounded-full bg-red-500 shadow-sm" aria-hidden="true" />
                        )}
                    </button>

                    <AnimatePresence>
                        {notificationsOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                transition={{ duration: 0.15, ease: 'easeOut' }}
                                className={cx(
                                    'absolute end-0 top-full mt-2 w-80 rounded-2xl p-3 shadow-2xl backdrop-blur-2xl border z-50',
                                    isDark
                                        ? 'bg-zinc-900/95 border-white/10 shadow-black/60 text-white'
                                        : 'bg-white/95 border-slate-200 shadow-slate-300/50 text-slate-800'
                                )}
                            >
                                <div className={cx('flex items-center justify-between pb-2 mb-2 border-b', isDark ? 'border-white/10' : 'border-slate-200')}>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-xs font-bold tracking-wide">Clinical Alerts</h3>
                                        {unreadAlertsCount > 0 && (
                                            <span className="px-1.5 py-0.5 rounded-full text-xs font-semibold bg-primary/20 text-primary">
                                                {unreadAlertsCount} New
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        className="text-xs text-primary hover:underline font-medium cursor-pointer"
                                        onClick={handleMarkAllAlertsRead}
                                    >
                                        Mark all read
                                    </button>
                                </div>

                                <div className="space-y-1.5">
                                    {alerts.map((alert) => (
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
                                            className={cx(
                                                'w-full text-start p-2.5 rounded-xl text-xs flex items-start gap-2.5 transition-colors cursor-pointer',
                                                isDark ? 'hover:bg-white/10 bg-white/5' : 'hover:bg-slate-100 bg-slate-50/70',
                                                !alert.unread && 'opacity-70'
                                            )}
                                        >
                                            <div className={cx('w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5', alert.color)}>
                                                {alert.icon === 'alert' ? <ShieldAlert size={14} /> : <Activity size={14} />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold text-xs leading-tight">{alert.title}</p>
                                                <p className="text-xs text-slate-400 truncate">{alert.text}</p>
                                                <span className="text-xs text-slate-400 mt-1 inline-block">{alert.time}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Settings Drawer Toggle Button */}
                <button
                    type="button"
                    aria-label="Open customization settings"
                    aria-expanded={settingsOpen}
                    onClick={() => setSettingsOpen && setSettingsOpen(!settingsOpen)}
                    className={cx(
                        'w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
                        settingsOpen
                            ? isDark
                                ? 'bg-primary/20 border border-primary/40 text-primary shadow-sm shadow-primary/10 backdrop-blur-md'
                                : 'bg-primary/10 border border-primary/30 text-primary shadow-sm shadow-primary/10'
                            : isDark
                                ? 'text-white/60 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md'
                                : 'text-slate-600 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 shadow-sm'
                    )}
                >
                    <Settings
                        size={16}
                        className={cx('transition-transform duration-300', settingsOpen ? 'rotate-90 text-primary' : 'rotate-0')}
                        aria-hidden="true"
                    />
                </button>

                {/* Divider */}
                <div className={cx('w-px h-5 mx-1', isDark ? 'bg-white/10' : 'bg-slate-200')} aria-hidden="true" />

                {/* User Profile Dropdown */}
                <div className="relative" ref={profileRef}>
                    <button
                        type="button"
                        aria-label="User profile options"
                        aria-expanded={profileOpen}
                        onClick={() => setProfileOpen(!profileOpen)}
                        className={cx(
                            'relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 group border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
                            profileOpen
                                ? isDark
                                    ? 'bg-primary/20 border-primary/40 text-primary backdrop-blur-md shadow-sm shadow-primary/10'
                                    : 'bg-primary/10 border-primary/30 text-primary shadow-sm'
                                : isDark
                                    ? 'text-white/70 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md'
                                    : 'text-slate-700 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 shadow-sm'
                        )}
                    >
                        <User size={16} />
                        <span className="absolute top-2 end-2 w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-sm" aria-hidden="true" />
                    </button>

                    <AnimatePresence>
                        {profileOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                transition={{ duration: 0.15, ease: 'easeOut' }}
                                className={cx(
                                    'absolute end-0 top-full mt-2 w-64 rounded-2xl p-2 shadow-2xl backdrop-blur-2xl border z-50',
                                    isDark
                                        ? 'bg-zinc-900/95 border-white/10 shadow-black/60 text-white'
                                        : 'bg-white/95 border-slate-200 shadow-slate-300/50 text-slate-800'
                                )}
                            >
                                {/* User Info Header */}
                                <div className={cx(
                                    'p-3 rounded-xl border mb-2',
                                    isDark ? 'bg-linear-to-br from-primary/15 via-primary/5 to-transparent border-primary/20' : 'bg-primary/5 border-primary/15'
                                )}>
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-emerald-500/30">
                                                Dr
                                            </div>
                                            <span className="absolute -bottom-0.5 -end-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-900" aria-hidden="true" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-1.5">
                                                <p className="text-xs font-bold truncate">Dr. Sarah Mitchell</p>
                                                <span className="text-xs uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                                    CMO
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-400 truncate">s.mitchell@carepulse.health</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Menu Items */}
                                <div className="space-y-0.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setProfileOpen(false);
                                            navigate('/staff');
                                        }}
                                        className={cx('w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer', isDark ? 'hover:bg-white/10 text-white/80 hover:text-white' : 'hover:bg-slate-100 text-slate-700 hover:text-slate-900')}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <User size={15} className="text-primary" />
                                            <span>My Profile</span>
                                        </div>
                                        <span className="text-xs text-slate-400">View</span>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setProfileOpen(false);
                                            navigate('/settings');
                                        }}
                                        className={cx(
                                            'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer',
                                            isDark ? 'hover:bg-white/10 text-white/80 hover:text-white' : 'hover:bg-slate-100 text-slate-700 hover:text-slate-900'
                                        )}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <Shield size={15} className="text-emerald-400" />
                                            <span>Security &amp; 2FA</span>
                                        </div>
                                        <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">
                                            Active
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setProfileOpen(false);
                                            setSettingsOpen && setSettingsOpen(true);
                                        }}
                                        className={cx(
                                            'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer',
                                            isDark ? 'hover:bg-white/10 text-white/80 hover:text-white' : 'hover:bg-slate-100 text-slate-700 hover:text-slate-900'
                                        )}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <Sliders size={15} className="text-amber-400" />
                                            <span>Preferences</span>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setProfileOpen(false);
                                            navigate('/tables');
                                        }}
                                        className={cx(
                                            'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer',
                                            isDark ? 'hover:bg-white/10 text-white/80 hover:text-white' : 'hover:bg-slate-100 text-slate-700 hover:text-slate-900'
                                        )}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <CreditCard size={15} className="text-blue-400" />
                                            <span>Billing &amp; Claims</span>
                                        </div>
                                        <span className="text-xs font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded-md">
                                            Pro
                                        </span>
                                    </button>
                                </div>

                                {/* Divider */}
                                <div className={cx('my-1.5 h-px', isDark ? 'bg-white/10' : 'bg-slate-200')} />

                                {/* Logout */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setProfileOpen(false);
                                        toast.info('Signed out of CarePulse clinical session.');
                                        navigate('/login');
                                    }}
                                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer"
                                >
                                    <LogOut size={15} />
                                    <span>Sign Out</span>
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
