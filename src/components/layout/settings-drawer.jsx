import {
    X,
    Check,
    Moon,
    Sun,
    AlignLeft,
    AlignRight,
    Sliders,
    Palette,
    Pin,
    ArrowDownUp,
    PanelTop,
    ArrowUp,
    ArrowDown,
    MoveVertical,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/theme-context';
import {
    cx,
    SIDEBAR_TRANSITION,
    EASE_ORGANIC,
    FONT_MONO,
    FONT_DISPLAY,
    ORGANIC_SURFACES,
    iconButtonClass,
} from '../../lib/ui-helpers';

const PRIMARY_COLOR_PRESETS = [
    { name: 'Sage', color: '#047857', swatchClass: 'bg-emerald-700' },
    { name: 'Emerald', color: '#16a34a', swatchClass: 'bg-green-600' },
    { name: 'Pine', color: '#0f766e', swatchClass: 'bg-teal-700' },
    { name: 'Clay', color: '#c2410c', swatchClass: 'bg-orange-700' },
    { name: 'Ochre', color: '#b45309', swatchClass: 'bg-amber-700' },
    { name: 'Slate', color: '#0369a1', swatchClass: 'bg-sky-700' },
    { name: 'Fuchsia', color: '#a21caf', swatchClass: 'bg-fuchsia-700' },
    { name: 'Plum', color: '#be123c', swatchClass: 'bg-rose-700' },
];

const SettingsDrawer = ({
    theme: propTheme,
    isDark: propIsDark,
    direction: propDirection,
    navbarPosition: propNavbarPosition,
    setNavbarPosition: propSetNavbarPosition,
    settingsOpen = false,
    setSettingsOpen,
    toggleTheme: propToggleTheme,
    toggleDirection: propToggleDirection,
    primaryColor: propPrimaryColor,
    changePrimaryColor: propChangePrimaryColor,
}) => {
    const themeCtx = useTheme();
    const theme = propTheme || themeCtx?.theme || 'dark';
    const isDark = propIsDark !== undefined ? propIsDark : theme === 'dark';
    const direction = propDirection || themeCtx?.direction || 'ltr';
    const navbarPosition = propNavbarPosition || themeCtx?.navbarPosition || 'sticky';
    const setNavbarPosition = propSetNavbarPosition || themeCtx?.setNavbarPosition;
    const toggleTheme = propToggleTheme || themeCtx?.toggleTheme;
    const toggleDirection = propToggleDirection || themeCtx?.toggleDirection;
    const primaryColor = propPrimaryColor || themeCtx?.primaryColor || '#0369a1';
    const changePrimaryColor = propChangePrimaryColor || themeCtx?.changePrimaryColor;

    const scrollToTop = () => {
        if (typeof window !== 'undefined') {
            if (window.lenis) {
                window.lenis.scrollTo(0, { duration: 0.8 });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    };

    const scrollToBottom = () => {
        if (typeof window !== 'undefined') {
            const maxScroll =
                Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) -
                window.innerHeight;
            if (window.lenis) {
                window.lenis.scrollTo(maxScroll, { duration: 0.8 });
            } else {
                window.scrollTo({ top: maxScroll, behavior: 'smooth' });
            }
        }
    };

    const optionTileClass = (isSelected) =>
        cx(
            'p-3 rounded-2xl border text-start transition duration-150 cursor-pointer flex flex-col gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary backdrop-blur-md',
            isSelected
                ? 'border-primary bg-primary/15 shadow-sm shadow-primary/15'
                : isDark
                    ? 'border-white/10 bg-white/5 hover:border-primary/40 hover:bg-white/10'
                    : 'border-white/70 bg-white/45 hover:border-primary/40 hover:bg-white/70'
        );

    const radioBadgeClass = (isSelected) =>
        cx(
            'w-4 h-4 rounded-full flex items-center justify-center border transition-colors',
            isSelected
                ? 'border-primary bg-primary text-white shadow-xs'
                : isDark
                    ? 'border-white/20 bg-transparent'
                    : 'border-stone-300 bg-white/60'
        );

    const metaChipClass = cx(
        FONT_MONO,
        'text-xs px-2.5 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary-700 dark:text-primary-300'
    );

    const sectionCardClass = cx(
        'p-4 rounded-2xl border backdrop-blur-md space-y-3',
        isDark ? 'border-white/10 bg-white/5' : 'border-white/70 bg-white/35'
    );

    const activePreset = PRIMARY_COLOR_PRESETS.find(
        (p) => p.color.toLowerCase() === primaryColor?.toLowerCase()
    );

    return (
        <AnimatePresence>
            {settingsOpen && (
                <>
                    <motion.div
                        onClick={() => setSettingsOpen && setSettingsOpen(false)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_ORGANIC }}
                        className="fixed inset-0 bg-stone-950/35 backdrop-blur-xs z-40"
                        aria-hidden="true"
                    />

                    <motion.aside
                        role="dialog"
                        aria-modal="true"
                        aria-label="Customize Console"
                        initial={{ x: direction === 'ltr' ? '100%' : '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: direction === 'ltr' ? '100%' : '-100%' }}
                        transition={SIDEBAR_TRANSITION}
                        className={cx(
                            'fixed top-0 bottom-0 z-50 h-screen w-full max-w-xs sm:max-w-sm flex flex-col overflow-hidden transition-colors duration-200 backdrop-blur-2xl shadow-xl',
                            direction === 'ltr' ? 'right-0 border-s' : 'left-0 border-e',
                            isDark ? 'bg-stone-950/45 text-stone-100' : 'bg-white/40 text-stone-900',
                            ORGANIC_SURFACES.hairline,
                            ORGANIC_SURFACES.glassRim
                        )}
                    >
                        {/* Header */}
                        <div
                            className={cx(
                                'h-16 flex items-center justify-between px-5 border-b shrink-0',
                                ORGANIC_SURFACES.hairline
                            )}
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-full border border-primary/30 bg-primary/15 text-primary-700 dark:text-primary-300 flex items-center justify-center shrink-0">
                                    <Sliders size={16} strokeWidth={1.6} />
                                </div>
                                <div className="min-w-0">
                                    <h2
                                        className={cx(
                                            FONT_DISPLAY,
                                            'text-sm sm:text-base font-semibold tracking-tight leading-tight truncate',
                                            ORGANIC_SURFACES.textPrimary
                                        )}
                                    >
                                        Customize console
                                    </h2>
                                    <p className={cx('text-xs leading-tight mt-0.5 truncate', ORGANIC_SURFACES.textMuted)}>
                                        Theme, glass &amp; layout preferences
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                aria-label="Close settings panel"
                                onClick={() => setSettingsOpen && setSettingsOpen(false)}
                                className={iconButtonClass(isDark, false)}
                            >
                                <X size={16} strokeWidth={1.6} />
                            </button>
                        </div>

                        {/* Body */}
                        <div
                            data-lenis-prevent
                            className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 space-y-4 pb-10 drawer-scroll scrollbar-none"
                        >
                            {/* Theme Mode */}
                            <section className={sectionCardClass}>
                                <div className="flex items-center justify-between">
                                    <h3 className={cx('text-xs font-semibold', ORGANIC_SURFACES.textSecondary)}>
                                        Theme mode
                                    </h3>
                                    <span className={metaChipClass}>{isDark ? 'Dark' : 'Light'}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        aria-pressed={isDark}
                                        onClick={() => isDark || (toggleTheme && toggleTheme())}
                                        className={optionTileClass(isDark)}
                                    >
                                        <div className="w-full h-14 rounded-xl bg-stone-950 border border-stone-800 p-1.5 flex flex-col gap-1 overflow-hidden">
                                            <div className="flex items-center gap-1 pb-1 border-b border-stone-800">
                                                <div className="w-1.5 h-1.5 rounded-full bg-stone-600" />
                                                <div className="w-1.5 h-1.5 rounded-full bg-stone-600" />
                                                <div className="w-1.5 h-1.5 rounded-full bg-stone-600" />
                                            </div>
                                            <div className="flex-1 flex gap-1 items-stretch">
                                                <div className="w-3 rounded-xs bg-primary/40" />
                                                <div className="flex-1 flex flex-col gap-0.5">
                                                    <div className="h-2 rounded-xs bg-stone-900" />
                                                    <div className="flex-1 rounded-xs bg-primary/25 border border-primary/40" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <Moon
                                                    size={15}
                                                    strokeWidth={1.6}
                                                    className={isDark ? 'text-primary' : ORGANIC_SURFACES.textMuted}
                                                />
                                                <span
                                                    className={cx(
                                                        'text-xs font-medium',
                                                        isDark ? 'text-primary-700 dark:text-primary-300' : ORGANIC_SURFACES.textSecondary
                                                    )}
                                                >
                                                    Dark
                                                </span>
                                            </div>
                                            <div className={radioBadgeClass(isDark)}>
                                                {isDark && <Check size={10} strokeWidth={2.5} />}
                                            </div>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        aria-pressed={!isDark}
                                        onClick={() => !isDark || (toggleTheme && toggleTheme())}
                                        className={optionTileClass(!isDark)}
                                    >
                                        <div className="w-full h-14 rounded-xl bg-stone-50 border border-stone-200 p-1.5 flex flex-col gap-1 overflow-hidden">
                                            <div className="flex items-center gap-1 pb-1 border-b border-stone-200">
                                                <div className="w-1.5 h-1.5 rounded-full bg-stone-300" />
                                                <div className="w-1.5 h-1.5 rounded-full bg-stone-300" />
                                                <div className="w-1.5 h-1.5 rounded-full bg-stone-300" />
                                            </div>
                                            <div className="flex-1 flex gap-1 items-stretch">
                                                <div className="w-3 rounded-xs bg-primary/30" />
                                                <div className="flex-1 flex flex-col gap-0.5">
                                                    <div className="h-2 rounded-xs bg-white" />
                                                    <div className="flex-1 rounded-xs bg-white border border-stone-200" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <Sun
                                                    size={15}
                                                    strokeWidth={1.6}
                                                    className={!isDark ? 'text-primary' : ORGANIC_SURFACES.textMuted}
                                                />
                                                <span
                                                    className={cx(
                                                        'text-xs font-medium',
                                                        !isDark ? 'text-primary-700 dark:text-primary-300' : ORGANIC_SURFACES.textSecondary
                                                    )}
                                                >
                                                    Light
                                                </span>
                                            </div>
                                            <div className={radioBadgeClass(!isDark)}>
                                                {!isDark && <Check size={10} strokeWidth={2.5} />}
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            </section>

                            {/* Accent Color */}
                            <section className={sectionCardClass}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Palette size={15} strokeWidth={1.6} className="text-primary" />
                                        <h3 className={cx('text-xs font-semibold', ORGANIC_SURFACES.textSecondary)}>
                                            Accent color
                                        </h3>
                                    </div>
                                    <span className={cx(metaChipClass, 'tabular-nums')}>
                                        {primaryColor.toUpperCase()}
                                    </span>
                                </div>

                                <div className="p-3 rounded-2xl border border-primary/25 bg-primary/10 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-xs">
                                        <Check size={15} strokeWidth={2.2} />
                                    </div>
                                    <div className="min-w-0">
                                        <div className={cx('text-xs font-semibold truncate', ORGANIC_SURFACES.textPrimary)}>
                                            {activePreset?.name || 'Custom'} palette
                                        </div>
                                        <p className="text-xs truncate text-primary-700 dark:text-primary-300">
                                            Active pills, charts &amp; primary glow
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-4 gap-2">
                                    {PRIMARY_COLOR_PRESETS.map((preset) => {
                                        const isSelected =
                                            primaryColor?.toLowerCase() === preset.color.toLowerCase();
                                        return (
                                            <button
                                                key={preset.name}
                                                type="button"
                                                title={preset.name}
                                                aria-label={`Select ${preset.name} accent color`}
                                                onClick={() => changePrimaryColor && changePrimaryColor(preset.color)}
                                                className={cx(
                                                    'flex flex-col items-center gap-1.5 p-2 rounded-2xl border transition duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                                                    isSelected
                                                        ? 'border-primary bg-primary/15 shadow-xs'
                                                        : isDark
                                                            ? 'border-white/10 bg-white/5 hover:border-primary/40 hover:bg-white/10'
                                                            : 'border-white/70 bg-white/45 hover:border-primary/40 hover:bg-white/70'
                                                )}
                                            >
                                                <div
                                                    className={cx(
                                                        'w-7 h-7 rounded-full flex items-center justify-center shadow-xs',
                                                        preset.swatchClass
                                                    )}
                                                >
                                                    {isSelected && (
                                                        <Check size={13} strokeWidth={2.5} className="text-white" />
                                                    )}
                                                </div>
                                                <span
                                                    className={cx(
                                                        'text-xs truncate max-w-full',
                                                        isSelected
                                                            ? 'font-semibold text-primary-700 dark:text-primary-300'
                                                            : ORGANIC_SURFACES.textMuted
                                                    )}
                                                >
                                                    {preset.name}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>

                                <div
                                    className={cx(
                                        'flex items-center gap-2 p-1.5 rounded-full border focus-within:border-primary backdrop-blur-sm',
                                        isDark ? 'bg-white/5 border-white/10' : 'bg-white/60 border-white/80'
                                    )}
                                >
                                    <div
                                        className={cx(
                                            'relative w-7 h-7 rounded-full overflow-hidden shrink-0 border cursor-pointer',
                                            ORGANIC_SURFACES.hairlineStrong
                                        )}
                                    >
                                        <input
                                            type="color"
                                            value={primaryColor}
                                            onChange={(e) =>
                                                changePrimaryColor && changePrimaryColor(e.target.value)
                                            }
                                            className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                                            aria-label="Pick custom accent color"
                                        />
                                        <div className="w-full h-full rounded-full bg-primary" />
                                    </div>
                                    <input
                                        type="text"
                                        value={primaryColor}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                                                if (val.length === 7) changePrimaryColor && changePrimaryColor(val);
                                            }
                                        }}
                                        placeholder="#0369a1"
                                        aria-label="Custom hex color"
                                        className={cx(
                                            FONT_MONO,
                                            'flex-1 bg-transparent text-xs font-normal tabular-nums focus:outline-none px-1',
                                            ORGANIC_SURFACES.textPrimary
                                        )}
                                    />
                                    <span className={cx('text-xs pe-2.5 shrink-0', ORGANIC_SURFACES.textMuted)}>
                                        Custom hex
                                    </span>
                                </div>
                            </section>

                            {/* Layout Direction */}
                            <section className={sectionCardClass}>
                                <div className="flex items-center justify-between">
                                    <h3 className={cx('text-xs font-semibold', ORGANIC_SURFACES.textSecondary)}>
                                        Layout direction
                                    </h3>
                                    <span className={metaChipClass}>{direction.toUpperCase()}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        aria-pressed={direction === 'ltr'}
                                        onClick={() => direction === 'ltr' || (toggleDirection && toggleDirection())}
                                        className={optionTileClass(direction === 'ltr')}
                                    >
                                        <div className="w-full h-12 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-1.5 flex gap-1.5 items-stretch overflow-hidden">
                                            <div className="w-5 rounded-sm bg-primary flex items-center justify-center text-white text-xs font-medium">
                                                L
                                            </div>
                                            <div className="flex-1 flex flex-col gap-1 justify-center">
                                                <div className="h-2 w-3/4 rounded-xs bg-stone-300 dark:bg-stone-700" />
                                                <div className="h-1.5 w-1/2 rounded-xs bg-stone-200 dark:bg-stone-800" />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <AlignLeft
                                                    size={15}
                                                    strokeWidth={1.6}
                                                    className={direction === 'ltr' ? 'text-primary' : ORGANIC_SURFACES.textMuted}
                                                />
                                                <span
                                                    className={cx(
                                                        'text-xs font-medium',
                                                        direction === 'ltr'
                                                            ? 'text-primary-700 dark:text-primary-300'
                                                            : ORGANIC_SURFACES.textSecondary
                                                    )}
                                                >
                                                    LTR
                                                </span>
                                            </div>
                                            <div className={radioBadgeClass(direction === 'ltr')}>
                                                {direction === 'ltr' && <Check size={10} strokeWidth={2.5} />}
                                            </div>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        aria-pressed={direction === 'rtl'}
                                        onClick={() => direction === 'rtl' || (toggleDirection && toggleDirection())}
                                        className={optionTileClass(direction === 'rtl')}
                                    >
                                        <div className="w-full h-12 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-1.5 flex gap-1.5 items-stretch overflow-hidden">
                                            <div className="flex-1 flex flex-col gap-1 justify-center items-end">
                                                <div className="h-2 w-3/4 rounded-xs bg-stone-300 dark:bg-stone-700" />
                                                <div className="h-1.5 w-1/2 rounded-xs bg-stone-200 dark:bg-stone-800" />
                                            </div>
                                            <div className="w-5 rounded-sm bg-primary flex items-center justify-center text-white text-xs font-medium">
                                                R
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <AlignRight
                                                    size={15}
                                                    strokeWidth={1.6}
                                                    className={direction === 'rtl' ? 'text-primary' : ORGANIC_SURFACES.textMuted}
                                                />
                                                <span
                                                    className={cx(
                                                        'text-xs font-medium',
                                                        direction === 'rtl'
                                                            ? 'text-primary-700 dark:text-primary-300'
                                                            : ORGANIC_SURFACES.textSecondary
                                                    )}
                                                >
                                                    RTL
                                                </span>
                                            </div>
                                            <div className={radioBadgeClass(direction === 'rtl')}>
                                                {direction === 'rtl' && <Check size={10} strokeWidth={2.5} />}
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            </section>

                            {/* Navbar Behavior */}
                            <section className={sectionCardClass}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <PanelTop size={15} strokeWidth={1.6} className="text-primary" />
                                        <h3 className={cx('text-xs font-semibold', ORGANIC_SURFACES.textSecondary)}>
                                            Navbar behavior
                                        </h3>
                                    </div>
                                    <span className={metaChipClass}>
                                        {navbarPosition === 'sticky' ? 'Sticky' : 'Scroll'}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        aria-pressed={navbarPosition === 'sticky'}
                                        onClick={() => setNavbarPosition && setNavbarPosition('sticky')}
                                        className={optionTileClass(navbarPosition === 'sticky')}
                                    >
                                        <div className="w-full h-14 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-1.5 flex flex-col gap-1 overflow-hidden">
                                            <div className="h-3.5 rounded-full bg-primary flex items-center justify-between px-1.5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-white/80" />
                                                <Pin size={8} className="text-white" />
                                            </div>
                                            <div className="flex-1 flex flex-col gap-1 pt-0.5">
                                                <div className="h-1.5 w-3/4 rounded-xs bg-stone-300 dark:bg-stone-700" />
                                                <div className="h-1.5 w-full rounded-xs bg-stone-200 dark:bg-stone-800" />
                                                <div className="h-1.5 w-1/2 rounded-xs bg-stone-200 dark:bg-stone-800" />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <Pin
                                                    size={15}
                                                    strokeWidth={1.6}
                                                    className={
                                                        navbarPosition === 'sticky' ? 'text-primary' : ORGANIC_SURFACES.textMuted
                                                    }
                                                />
                                                <span
                                                    className={cx(
                                                        'text-xs font-medium',
                                                        navbarPosition === 'sticky'
                                                            ? 'text-primary-700 dark:text-primary-300'
                                                            : ORGANIC_SURFACES.textSecondary
                                                    )}
                                                >
                                                    Sticky
                                                </span>
                                            </div>
                                            <div className={radioBadgeClass(navbarPosition === 'sticky')}>
                                                {navbarPosition === 'sticky' && <Check size={10} strokeWidth={2.5} />}
                                            </div>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        aria-pressed={navbarPosition === 'scroll'}
                                        onClick={() => setNavbarPosition && setNavbarPosition('scroll')}
                                        className={optionTileClass(navbarPosition === 'scroll')}
                                    >
                                        <div className="w-full h-14 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-1.5 flex flex-col gap-1 overflow-hidden">
                                            <div className="h-3.5 rounded-full border border-dashed border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-900 flex items-center justify-between px-1.5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-500" />
                                                <ArrowDownUp size={8} className="text-stone-400 dark:text-stone-500" />
                                            </div>
                                            <div className="flex-1 flex flex-col gap-1 pt-0.5">
                                                <div className="h-1.5 w-full rounded-xs bg-stone-300 dark:bg-stone-700" />
                                                <div className="h-1.5 w-2/3 rounded-xs bg-stone-200 dark:bg-stone-800" />
                                                <div className="h-1.5 w-4/5 rounded-xs bg-stone-200 dark:bg-stone-800" />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <ArrowDownUp
                                                    size={15}
                                                    strokeWidth={1.6}
                                                    className={
                                                        navbarPosition === 'scroll' ? 'text-primary' : ORGANIC_SURFACES.textMuted
                                                    }
                                                />
                                                <span
                                                    className={cx(
                                                        'text-xs font-medium',
                                                        navbarPosition === 'scroll'
                                                            ? 'text-primary-700 dark:text-primary-300'
                                                            : ORGANIC_SURFACES.textSecondary
                                                    )}
                                                >
                                                    Scroll
                                                </span>
                                            </div>
                                            <div className={radioBadgeClass(navbarPosition === 'scroll')}>
                                                {navbarPosition === 'scroll' && <Check size={10} strokeWidth={2.5} />}
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            </section>

                            {/* Page Scroll */}
                            <section className={sectionCardClass}>
                                <div className="flex items-center gap-2">
                                    <MoveVertical size={15} strokeWidth={1.6} className="text-primary" />
                                    <h3 className={cx('text-xs font-semibold', ORGANIC_SURFACES.textSecondary)}>
                                        Page scroll
                                    </h3>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        aria-label="Scroll to top of page"
                                        onClick={scrollToTop}
                                        className={optionTileClass(false)}
                                    >
                                        <div className="w-8 h-8 rounded-full border border-primary/30 bg-primary/15 text-primary-700 dark:text-primary-300 flex items-center justify-center">
                                            <ArrowUp size={15} strokeWidth={1.6} />
                                        </div>
                                        <div>
                                            <span className={cx('text-xs font-semibold block', ORGANIC_SURFACES.textPrimary)}>
                                                Scroll to top
                                            </span>
                                            <span className={cx('text-xs block', ORGANIC_SURFACES.textMuted)}>
                                                Jump to header
                                            </span>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        aria-label="Scroll to bottom of page"
                                        onClick={scrollToBottom}
                                        className={optionTileClass(false)}
                                    >
                                        <div className="w-8 h-8 rounded-full border border-primary/30 bg-primary/15 text-primary-700 dark:text-primary-300 flex items-center justify-center">
                                            <ArrowDown size={15} strokeWidth={1.6} />
                                        </div>
                                        <div>
                                            <span className={cx('text-xs font-semibold block', ORGANIC_SURFACES.textPrimary)}>
                                                Scroll to bottom
                                            </span>
                                            <span className={cx('text-xs block', ORGANIC_SURFACES.textMuted)}>
                                                Jump to footer
                                            </span>
                                        </div>
                                    </button>
                                </div>
                            </section>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
};

export default SettingsDrawer;
