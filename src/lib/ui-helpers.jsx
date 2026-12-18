export const FONT_DISPLAY = 'font-display';
export const FONT_BODY = 'font-body';
export const FONT_MONO = 'font-mono';

export const cx = (...parts) => parts.filter(Boolean).join(' ');

export const EASE_ORGANIC = [0.22, 1, 0.36, 1];
export const SIDEBAR_TRANSITION = { duration: 0.32, ease: EASE_ORGANIC };
export const POPOVER_TRANSITION = { duration: 0.18, ease: EASE_ORGANIC };

// Transparent frosted glass surface classes using standard Tailwind utilities
export const ORGANIC_SURFACES = {
    page: 'bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100',
    sidebar: 'bg-white/35 text-stone-900 dark:bg-stone-950/35 dark:text-stone-100 backdrop-blur-2xl',
    card: 'bg-white/30 text-stone-900 dark:bg-white/5 dark:text-stone-100 backdrop-blur-2xl',
    raised: 'bg-white/40 dark:bg-white/10',
    hairline: 'border-white/50 dark:border-white/10',
    hairlineStrong: 'border-white/70 dark:border-white/20',
    textPrimary: 'text-stone-900 dark:text-stone-100',
    textSecondary: 'text-stone-600 dark:text-stone-300',
    textMuted: 'text-stone-500 dark:text-stone-400',
    popoverShadow: 'shadow-xl shadow-stone-900/10 dark:shadow-2xl dark:shadow-black/60',
    glassRim: 'ring-1 ring-inset ring-white/60 dark:ring-white/10',
};

export const iconButtonClass = (isDark, isActive = false) =>
    cx(
        'relative w-9 h-9 rounded-lg border flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer backdrop-blur-md',
        isActive
            ? 'bg-primary/15 border-primary/35 text-primary-700 dark:text-primary-400'
            : isDark
                ? 'bg-white/5 border-white/10 text-stone-400 hover:text-primary-400 hover:bg-primary/15 hover:border-primary/30'
                : 'bg-white/40 border-white/60 text-stone-600 hover:text-primary-700 hover:bg-primary/10 hover:border-primary/30'
    );
