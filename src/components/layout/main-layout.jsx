import { useState, useEffect, useRef } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/theme-context';
import Footer from './footer';
import Sidebar from './sidebar';
import Navbar from './navbar';
import SettingsDrawer from './settings-drawer';
import Toaster from '../ui/toaster';
import { cx, SIDEBAR_TRANSITION, EASE_ORGANIC, FONT_BODY } from '../../lib/ui-helpers';

const MainLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const {
        theme,
        direction,
        toggleTheme,
        toggleDirection,
        primaryColor,
        changePrimaryColor,
        navbarPosition,
        setNavbarPosition,
        toggleNavbarPosition,
    } = useTheme();
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
    const [mobileSidebar, setMobileSidebar] = useState(false);
    const [expandedMenus, setExpandedMenus] = useState({});
    const [isHovered, setIsHovered] = useState(false);
    const [isLgUp, setIsLgUp] = useState(window.innerWidth >= 1024);
    const [prevPathname, setPrevPathname] = useState(location.pathname);
    const sidebarRef = useRef(null);
    const hoverTimeoutRef = useRef(null);
    const navTimeoutRef = useRef(null);

    if (location.pathname !== prevPathname) {
        setPrevPathname(location.pathname);
        if (mobileSidebar) setMobileSidebar(false);
    }

    const isSidebarExpanded = sidebarOpen || isHovered || mobileSidebar;
    const isDark = theme === 'dark';

    const contentPush = isLgUp ? (sidebarOpen ? 260 : 72) : 0;
    const contentMargin = {
        marginLeft: direction === 'ltr' ? contentPush : 0,
        marginRight: direction === 'rtl' ? contentPush : 0,
    };

    const toggleMenu = (title) =>
        setExpandedMenus((prev) => {
            if (prev[title]) return { ...prev, [title]: false };
            const closed = Object.fromEntries(Object.keys(prev).map((k) => [k, false]));
            return { ...closed, [title]: true };
        });

    const goTo = (path) => {
        setMobileSidebar(false);
        clearTimeout(navTimeoutRef.current);
        navTimeoutRef.current = setTimeout(() => navigate(path), 200);
    };

    useEffect(() => {
        return () => {
            clearTimeout(hoverTimeoutRef.current);
            clearTimeout(navTimeoutRef.current);
        };
    }, []);

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            setSidebarOpen(width >= 1024);
            setIsLgUp(width >= 1024);
            if (width >= 1024) {
                setMobileSidebar(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const onHoverEnter = () => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        setIsHovered(true);
    };

    const onHoverLeave = () => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = setTimeout(() => {
            setIsHovered(false);
        }, 120);
    };

    return (
        <div
            dir={direction}
            className={cx(
                FONT_BODY,
                'min-h-screen flex relative w-full transition-colors duration-200',
                isDark ? 'bg-stone-950 text-stone-100' : 'bg-stone-50 text-stone-900'
            )}
        >
            {/* Ambient Primary Glow Background */}
            <div
                className="fixed inset-0 pointer-events-none overflow-hidden z-0"
                aria-hidden="true"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-stone-100/50 to-transparent dark:from-primary/10 dark:via-stone-950 dark:to-stone-950" />
                <div className="absolute -top-24 -start-24 w-80 h-80 scale-125 rounded-full bg-primary/15 dark:bg-primary/10 blur-3xl opacity-50" />
                <div className="absolute -bottom-24 -end-16 w-72 h-72 scale-125 rounded-full bg-primary/10 dark:bg-primary/10 blur-3xl opacity-40" />
            </div>
            <AnimatePresence>
                {mobileSidebar && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_ORGANIC }}
                        onClick={() => setMobileSidebar(false)}
                        className="fixed inset-0 bg-stone-950/40 backdrop-blur-sm z-40 lg:hidden"
                        aria-hidden="true"
                    />
                )}
            </AnimatePresence>

            <Sidebar
                isDark={isDark}
                direction={direction}
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                mobileSidebar={mobileSidebar}
                isHovered={isHovered}
                isLgUp={isLgUp}
                expandedMenus={expandedMenus}
                sidebarRef={sidebarRef}
                onHoverEnter={onHoverEnter}
                onHoverLeave={onHoverLeave}
                toggleMenu={toggleMenu}
                goTo={goTo}
            />

            <motion.div
                animate={contentMargin}
                transition={SIDEBAR_TRANSITION}
                className="flex-1 flex flex-col min-h-screen relative z-10 min-w-0"
            >
                <Navbar
                    isDark={isDark}
                    direction={direction}
                    navbarPosition={navbarPosition}
                    isSidebarExpanded={isSidebarExpanded}
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    setMobileSidebar={setMobileSidebar}
                    toggleTheme={toggleTheme}
                    settingsOpen={settingsOpen}
                    setSettingsOpen={setSettingsOpen}
                />

                <main role="main" className="flex-1 flex flex-col justify-between relative min-w-0 w-full">
                    <div className="flex-1 relative z-10 min-w-0 w-full">
                        <Outlet />
                    </div>
                    <div className="relative z-10 mt-6">
                        <Footer />
                    </div>
                </main>
            </motion.div>

            <SettingsDrawer
                theme={theme}
                isDark={isDark}
                direction={direction}
                navbarPosition={navbarPosition}
                setNavbarPosition={setNavbarPosition}
                toggleNavbarPosition={toggleNavbarPosition}
                settingsOpen={settingsOpen}
                setSettingsOpen={setSettingsOpen}
                toggleTheme={toggleTheme}
                toggleDirection={toggleDirection}
                primaryColor={primaryColor}
                changePrimaryColor={changePrimaryColor}
            />

            <Toaster />
        </div>
    );
};

export default MainLayout;
