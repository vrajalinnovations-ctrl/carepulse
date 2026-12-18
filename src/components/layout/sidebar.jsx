import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronsUpDown, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoSm from '../../assets/logo/logo-sm.png';
import {
    cx,
    SIDEBAR_TRANSITION,
    EASE_ORGANIC,
    FONT_DISPLAY,
    FONT_BODY,
    ORGANIC_SURFACES,
} from '../../lib/ui-helpers';
import { menuItems } from '../../config/menu-config';

const Sidebar = ({
    isDark = true,
    direction = 'ltr',
    sidebarOpen = true,
    mobileSidebar = false,
    isHovered = false,
    isLgUp = true,
    expandedMenus = {},
    sidebarRef = null,
    onHoverEnter,
    onHoverLeave,
    toggleMenu,
    goTo,
}) => {
    const location = useLocation();
    const isSidebarExpanded = sidebarOpen || isHovered || mobileSidebar;
    const sidebarWidth = isSidebarExpanded ? 260 : 72;
    const isOffscreen = !isLgUp && !mobileSidebar;
    const sidebarX = isOffscreen ? (direction === 'ltr' ? -300 : 300) : 0;

    const textXOffset = direction === 'rtl' ? 6 : -6;
    const labelMotion = {
        animate: {
            opacity: isSidebarExpanded ? 1 : 0,
            x: isSidebarExpanded ? 0 : textXOffset,
        },
        transition: {
            duration: isSidebarExpanded ? 0.22 : 0.16,
            ease: EASE_ORGANIC,
        },
    };

    const navRowBase =
        'relative flex items-center w-full h-10 px-3 rounded-full border transition-colors duration-150 group cursor-pointer text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

    const navRowInactive = isDark
        ? 'border-transparent text-stone-300 hover:text-white hover:bg-white/10 hover:border-white/10'
        : 'border-transparent text-stone-600 hover:text-stone-950 hover:bg-white/65 hover:border-white/70';

    const navRowActive = 'bg-primary border-primary text-white shadow-xs';
    const navRowParentActive =
        'bg-primary/15 border-primary/30 text-primary-700 dark:text-primary-300';

    const iconSlotClass = (isActive = false, isParentActive = false) =>
        cx(
            'w-6 h-6 shrink-0 flex items-center justify-center transition-colors duration-150',
            isActive
                ? 'text-white'
                : isParentActive
                    ? 'text-primary-700 dark:text-primary-300'
                    : isDark
                        ? 'text-stone-400 group-hover:text-primary-300'
                        : 'text-stone-500 group-hover:text-primary-700'
        );

    return (
        <motion.aside
            ref={sidebarRef}
            role="navigation"
            aria-label="Sidebar Navigation"
            onMouseEnter={onHoverEnter}
            onMouseLeave={onHoverLeave}
            animate={{ width: sidebarWidth, x: sidebarX }}
            transition={SIDEBAR_TRANSITION}
            data-lenis-prevent
            className={cx(
                'fixed z-50 lg:z-40 flex flex-col select-none overflow-hidden top-0 bottom-0 h-screen transition-colors duration-200 backdrop-blur-2xl shadow-xs',
                direction === 'ltr' ? 'left-0 border-r' : 'right-0 border-l',
                isDark ? 'bg-stone-950/30 text-stone-100' : 'bg-white/25 text-stone-900',
                ORGANIC_SURFACES.hairline,
                ORGANIC_SURFACES.glassRim
            )}
        >
            {/* Brand Header */}
            <div
                className={cx(
                    'relative h-16 flex items-center px-3 shrink-0 overflow-hidden border-b',
                    ORGANIC_SURFACES.hairline
                )}
            >
                <button
                    type="button"
                    onClick={() => goTo && goTo('/')}
                    className="flex items-center w-full px-2 py-1.5 rounded-xl text-start cursor-pointer transition-opacity duration-150 hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <img
                        src={logoSm}
                        alt="PulseCare"
                        className="w-7 h-7 shrink-0 object-contain"
                    />

                    {isSidebarExpanded && (
                        <div className="ms-2.5 flex-1 flex items-center justify-between gap-2 min-w-0">
                            <div className="min-w-0">
                                <span
                                    className={cx(
                                        FONT_DISPLAY,
                                        'text-base font-semibold tracking-tight leading-none block truncate',
                                        ORGANIC_SURFACES.textPrimary
                                    )}
                                >
                                    PulseCare
                                </span>
                                <span className="text-xs leading-none mt-1 block truncate text-stone-500 dark:text-stone-400">
                                    Clinical console
                                </span>
                            </div>
                        </div>
                    )}
                </button>
            </div>

            {/* Navigation Menu */}
            <nav
                aria-label="Sidebar Menu"
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 py-3 flex flex-col gap-1 drawer-scroll scrollbar-none"
            >
                {menuItems.map((item, index) => {
                    if (item.section) {
                        const sectionTitle = typeof item.section === 'string' ? item.section : item.title || '';
                        return (
                            <div key={`section-${index}`} className="pt-4 pb-1 first:pt-0">
                                {isSidebarExpanded ? (
                                    <span className="px-3 text-xs leading-4 font-medium block truncate text-stone-500 dark:text-stone-400">
                                        {sectionTitle}
                                    </span>
                                ) : (
                                    <div
                                        className={cx(
                                            'w-5 h-px mx-auto my-2',
                                            isDark ? 'bg-white/15' : 'bg-stone-400/40'
                                        )}
                                    />
                                )}
                            </div>
                        );
                    }

                    const hasActiveChild = item.submenu?.some((sub) => sub.path === location.pathname);
                    const isExpanded =
                        expandedMenus[item.title] !== undefined
                            ? Boolean(expandedMenus[item.title])
                            : hasActiveChild;

                    const labelWrapperClass = cx(
                        'overflow-hidden whitespace-nowrap flex items-center justify-between',
                        isSidebarExpanded ? 'ms-2.5 flex-1' : 'w-0 ms-0'
                    );

                    if (item.external) {
                        return (
                            <a
                                key={item.path || `nav-${index}`}
                                href={item.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cx(navRowBase, navRowInactive)}
                            >
                                <span className={iconSlotClass(false, false)}>{item.icon}</span>
                                <motion.div
                                    initial={false}
                                    {...labelMotion}
                                    className={labelWrapperClass}
                                >
                                    <span className={cx(FONT_BODY, 'text-sm truncate font-normal')}>
                                        {item.title}
                                    </span>
                                    {item.badge && (
                                        <span className="ms-2 text-xs font-mono tabular-nums text-stone-400 dark:text-stone-500">
                                            {item.badge}
                                        </span>
                                    )}
                                </motion.div>
                            </a>
                        );
                    }

                    if (!item.submenu) {
                        return (
                            <NavLink
                                key={item.path || `nav-${index}`}
                                to={item.path}
                                onClick={() => goTo && goTo(item.path)}
                                className="block rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                {({ isActive }) => (
                                    <div
                                        className={cx(
                                            navRowBase,
                                            isActive ? navRowActive : navRowInactive
                                        )}
                                    >
                                        <span className={iconSlotClass(isActive, false)}>{item.icon}</span>

                                        <motion.div
                                            initial={false}
                                            {...labelMotion}
                                            className={labelWrapperClass}
                                        >
                                            <span
                                                className={cx(
                                                    FONT_BODY,
                                                    'text-sm truncate',
                                                    isActive ? 'font-medium' : 'font-normal'
                                                )}
                                            >
                                                {item.title}
                                            </span>
                                            {item.badge && (
                                                <span
                                                    className={cx(
                                                        'ms-2 inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full shrink-0',
                                                        isActive
                                                            ? 'bg-white/20 text-white'
                                                            : 'bg-primary/15 text-primary-700 dark:text-primary-300'
                                                    )}
                                                >
                                                    <span
                                                        className={cx(
                                                            'w-1.5 h-1.5 rounded-full',
                                                            isActive ? 'bg-white' : 'bg-primary'
                                                        )}
                                                        aria-hidden="true"
                                                    />
                                                    <span>{item.badge}</span>
                                                </span>
                                            )}
                                        </motion.div>
                                    </div>
                                )}
                            </NavLink>
                        );
                    }

                    return (
                        <div key={`dropdown-${item.title || index}`}>
                            <button
                                type="button"
                                aria-expanded={isExpanded}
                                aria-haspopup="true"
                                onClick={() => toggleMenu && toggleMenu(item.title)}
                                className={cx(
                                    navRowBase,
                                    hasActiveChild ? navRowParentActive : navRowInactive
                                )}
                            >
                                <span className={iconSlotClass(false, hasActiveChild)}>{item.icon}</span>

                                <motion.div
                                    initial={false}
                                    {...labelMotion}
                                    className={labelWrapperClass}
                                >
                                    <span
                                        className={cx(
                                            FONT_BODY,
                                            'text-sm truncate',
                                            hasActiveChild ? 'font-medium' : 'font-normal'
                                        )}
                                    >
                                        {item.title}
                                    </span>
                                    <ChevronDown
                                        size={16}
                                        strokeWidth={1.5}
                                        className={cx(
                                            'transition-transform duration-200 shrink-0 ms-2',
                                            isExpanded ? 'rotate-180' : 'rotate-0',
                                            hasActiveChild
                                                ? 'text-primary-700 dark:text-primary-300'
                                                : ORGANIC_SURFACES.textMuted
                                        )}
                                        aria-hidden="true"
                                    />
                                </motion.div>
                            </button>

                            <AnimatePresence initial={false}>
                                {isSidebarExpanded && isExpanded && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.22, ease: EASE_ORGANIC }}
                                        className="overflow-hidden"
                                    >
                                        <div
                                            className={cx(
                                                'ms-6 border-s ps-2.5 mt-1 mb-1 flex flex-col gap-0.5',
                                                ORGANIC_SURFACES.hairline
                                            )}
                                        >
                                            {item.submenu.map((sub, sIdx) => (
                                                <NavLink
                                                    key={sub.path || `sub-${sIdx}`}
                                                    to={sub.path}
                                                    onClick={() => goTo && goTo(sub.path)}
                                                    className="block rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                                >
                                                    {({ isActive }) => (
                                                        <div
                                                            className={cx(
                                                                'relative h-8 px-3 rounded-full flex items-center justify-between text-xs transition-colors duration-150 text-start',
                                                                isActive
                                                                    ? 'text-primary-700 dark:text-primary-300 bg-primary/15 font-medium'
                                                                    : isDark
                                                                        ? 'text-stone-400 hover:text-white hover:bg-white/10'
                                                                        : 'text-stone-600 hover:text-stone-950 hover:bg-white/65'
                                                            )}
                                                        >
                                                            <span className="truncate">{sub.title}</span>
                                                            {isActive && (
                                                                <span
                                                                    className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                                                                    aria-hidden="true"
                                                                />
                                                            )}
                                                        </div>
                                                    )}
                                                </NavLink>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </nav>

            {/* Shift Highlight Card (visible when expanded) */}
            {isSidebarExpanded && (
                <div className="px-3 pb-2.5 shrink-0">
                    <div
                        className={cx(
                            'p-3.5 rounded-2xl border backdrop-blur-xl',
                            ORGANIC_SURFACES.glassRim,
                            isDark
                                ? 'bg-primary/15 border-primary/25'
                                : 'bg-primary/10 border-primary/25 shadow-xs'
                        )}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-stone-900 dark:text-stone-100">
                                Day shift coverage
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                        </div>
                        <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                            48 specialists on duty across 6 active hospital units.
                        </p>
                        <button
                            type="button"
                            onClick={() => goTo && goTo('/emergency')}
                            className="mt-3 w-full h-8 rounded-full bg-primary text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
                        >
                            <span>Emergency board</span>
                            <ArrowUpRight size={14} strokeWidth={1.75} />
                        </button>
                    </div>
                </div>
            )}

            {/* User Profile Footer */}
            <div className={cx('p-3 border-t overflow-hidden shrink-0', ORGANIC_SURFACES.hairline)}>
                <button
                    type="button"
                    onClick={() => goTo && goTo('/settings')}
                    aria-label="Open facility and account settings"
                    className={cx(
                        'w-full flex items-center p-1.5 rounded-full border transition-colors duration-150 cursor-pointer group backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                        ORGANIC_SURFACES.glassRim,
                        isDark
                            ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-primary/40'
                            : 'bg-white/45 border-white/70 hover:bg-white/70 hover:border-primary/40 shadow-xs'
                    )}
                >
                    <div className="relative shrink-0">
                        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-medium">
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

                    <motion.div
                        initial={false}
                        {...labelMotion}
                        className={cx(
                            'overflow-hidden whitespace-nowrap flex items-center justify-between text-start',
                            isSidebarExpanded ? 'ms-2.5 pe-1.5 flex-1' : 'w-0 ms-0'
                        )}
                    >
                        <div className="min-w-0 pe-2">
                            <p className={cx('text-xs font-medium truncate leading-tight', ORGANIC_SURFACES.textPrimary)}>
                                Dr. Sarah Mitchell
                            </p>
                            <p className={cx('text-xs truncate leading-tight mt-0.5', ORGANIC_SURFACES.textMuted)}>
                                Chief Medical Officer
                            </p>
                        </div>
                        <ChevronsUpDown
                            size={16}
                            strokeWidth={1.5}
                            className={cx('shrink-0 transition-colors group-hover:text-primary', ORGANIC_SURFACES.textMuted)}
                            aria-hidden="true"
                        />
                    </motion.div>
                </button>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
