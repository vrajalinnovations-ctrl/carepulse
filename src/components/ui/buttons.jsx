import { forwardRef, memo } from "react";
import { Loader2 } from "lucide-react";
import { cx } from '../../lib/ui-helpers';

const variants = {
  primary: {
    solid:
      "bg-linear-to-b from-primary-400 via-primary to-primary-600 text-white border-primary-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-primary/35 hover:shadow-xl hover:shadow-primary/55 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-primary-400 via-primary to-primary-600 text-white border-primary-300/60 ring-1 ring-inset ring-white/40 shadow-xl shadow-primary/40 hover:shadow-primary/65 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-primary-700 dark:text-primary-300 border-primary/50 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-primary/15 hover:border-primary hover:shadow-lg hover:shadow-primary/25",
    ghost:
      "border-transparent text-primary-700 dark:text-primary-300 hover:bg-primary/15 hover:shadow-md hover:shadow-primary/20",
    soft:
      "backdrop-blur-xl bg-primary/15 text-primary-700 dark:text-primary-300 border-primary/35 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-primary/15 hover:bg-primary/25 hover:border-primary/55 hover:shadow-lg hover:shadow-primary/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-primary-700 dark:text-primary-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-primary/20 hover:bg-primary/15 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/35",
    iconGhost:
      "border-transparent text-primary-700 dark:text-primary-300 hover:bg-primary/15 hover:shadow-md hover:shadow-primary/20",
  },

  neutral: {
    solid:
      "bg-linear-to-b from-stone-700 via-stone-800 to-stone-950 dark:from-white dark:via-stone-100 dark:to-stone-300 text-white dark:text-stone-950 border-stone-600/60 dark:border-white ring-1 ring-inset ring-white/25 dark:ring-white/80 shadow-lg shadow-stone-900/25 dark:shadow-white/15 hover:shadow-xl hover:shadow-stone-900/40 dark:hover:shadow-white/30 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-stone-700 via-stone-800 to-stone-950 text-white border-stone-600/60 ring-1 ring-inset ring-white/25 shadow-xl shadow-stone-900/35 hover:shadow-stone-900/50 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/30 dark:bg-white/5 text-stone-800 dark:text-stone-100 border-stone-300/80 dark:border-white/20 ring-1 ring-inset ring-white/60 dark:ring-white/10 shadow-sm hover:bg-white/65 dark:hover:bg-white/15 hover:shadow-lg hover:shadow-stone-500/15 dark:hover:shadow-white/10",
    ghost:
      "border-transparent text-stone-700 dark:text-stone-200 hover:bg-white/60 dark:hover:bg-white/10 hover:shadow-md hover:shadow-stone-500/10",
    soft:
      "backdrop-blur-xl bg-white/50 dark:bg-white/10 text-stone-800 dark:text-stone-100 border-white/75 dark:border-white/15 ring-1 ring-inset ring-white/70 dark:ring-white/15 shadow-md shadow-stone-900/10 dark:shadow-black/30 hover:bg-white/75 dark:hover:bg-white/15 hover:shadow-lg",
    glass:
      "backdrop-blur-2xl bg-white/55 dark:bg-white/10 text-stone-900 dark:text-white border-white/80 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-stone-900/10 dark:shadow-white/10 hover:bg-white/80 dark:hover:bg-white/20 hover:shadow-xl",
    iconGhost:
      "border-transparent text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/10",
  },

  emerald: {
    solid:
      "bg-linear-to-b from-emerald-400 via-emerald-500 to-emerald-600 text-white border-emerald-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-emerald-500/35 hover:shadow-xl hover:shadow-emerald-500/55 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-emerald-400 via-emerald-500 to-teal-600 text-white border-emerald-300/60 ring-1 ring-inset ring-white/35 shadow-xl shadow-emerald-500/40 hover:shadow-emerald-500/65 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-emerald-700 dark:text-emerald-300 border-emerald-500/45 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-emerald-500/15 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/25",
    ghost:
      "border-transparent text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 hover:shadow-md hover:shadow-emerald-500/20",
    soft:
      "backdrop-blur-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-emerald-500/15 hover:bg-emerald-500/25 hover:border-emerald-400/50 hover:shadow-lg hover:shadow-emerald-500/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-emerald-700 dark:text-emerald-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-emerald-500/20 hover:bg-emerald-500/15 hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/35",
    iconGhost:
      "border-transparent text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 hover:shadow-md hover:shadow-emerald-500/20",
  },

  rose: {
    solid:
      "bg-linear-to-b from-rose-400 via-rose-500 to-rose-600 text-white border-rose-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-rose-500/35 hover:shadow-xl hover:shadow-rose-500/55 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-rose-500 via-pink-500 to-red-600 text-white border-rose-300/60 ring-1 ring-inset ring-white/35 shadow-xl shadow-rose-500/40 hover:shadow-rose-500/65 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-rose-700 dark:text-rose-300 border-rose-500/45 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-rose-500/15 hover:border-rose-400 hover:shadow-lg hover:shadow-rose-500/25",
    ghost:
      "border-transparent text-rose-700 dark:text-rose-300 hover:bg-rose-500/15 hover:shadow-md hover:shadow-rose-500/20",
    soft:
      "backdrop-blur-xl bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-rose-500/15 hover:bg-rose-500/25 hover:border-rose-400/50 hover:shadow-lg hover:shadow-rose-500/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-rose-700 dark:text-rose-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-rose-500/20 hover:bg-rose-500/15 hover:border-rose-400/50 hover:shadow-xl hover:shadow-rose-500/35",
    iconGhost:
      "border-transparent text-rose-700 dark:text-rose-300 hover:bg-rose-500/15 hover:shadow-md hover:shadow-rose-500/20",
  },

  warning: {
    solid:
      "bg-linear-to-b from-amber-300 via-amber-400 to-amber-500 text-stone-950 border-amber-300/70 ring-1 ring-inset ring-white/55 shadow-lg shadow-amber-500/35 hover:shadow-xl hover:shadow-amber-500/55 hover:brightness-105",
    gradient:
      "bg-linear-to-r from-amber-300 via-amber-400 to-orange-500 text-stone-950 border-amber-300/70 ring-1 ring-inset ring-white/50 shadow-xl shadow-amber-500/40 hover:shadow-amber-500/65 hover:brightness-105",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-amber-700 dark:text-amber-300 border-amber-500/45 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-amber-500/15 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/25",
    ghost:
      "border-transparent text-amber-700 dark:text-amber-300 hover:bg-amber-500/15 hover:shadow-md hover:shadow-amber-500/20",
    soft:
      "backdrop-blur-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-amber-500/15 hover:bg-amber-500/25 hover:border-amber-400/50 hover:shadow-lg hover:shadow-amber-500/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-amber-700 dark:text-amber-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-amber-500/20 hover:bg-amber-500/15 hover:border-amber-400/50 hover:shadow-xl hover:shadow-amber-500/35",
    iconGhost:
      "border-transparent text-amber-700 dark:text-amber-300 hover:bg-amber-500/15 hover:shadow-md hover:shadow-amber-500/20",
  },

  cyan: {
    solid:
      "bg-linear-to-b from-cyan-400 via-cyan-500 to-cyan-600 text-white border-cyan-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-cyan-500/35 hover:shadow-xl hover:shadow-cyan-500/55 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-cyan-400 via-sky-500 to-blue-600 text-white border-cyan-300/60 ring-1 ring-inset ring-white/35 shadow-xl shadow-cyan-500/40 hover:shadow-cyan-500/65 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-cyan-700 dark:text-cyan-300 border-cyan-500/45 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-cyan-500/15 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25",
    ghost:
      "border-transparent text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/15 hover:shadow-md hover:shadow-cyan-500/20",
    soft:
      "backdrop-blur-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-cyan-500/15 hover:bg-cyan-500/25 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-cyan-700 dark:text-cyan-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-cyan-500/20 hover:bg-cyan-500/15 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/35",
    iconGhost:
      "border-transparent text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/15 hover:shadow-md hover:shadow-cyan-500/20",
  },

  teal: {
    solid:
      "bg-linear-to-b from-teal-400 via-teal-500 to-teal-600 text-white border-teal-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-teal-500/35 hover:shadow-xl hover:shadow-teal-500/55 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-teal-400 via-teal-500 to-emerald-600 text-white border-teal-300/60 ring-1 ring-inset ring-white/35 shadow-xl shadow-teal-500/40 hover:shadow-teal-500/65 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-teal-700 dark:text-teal-300 border-teal-500/45 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-teal-500/15 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/25",
    ghost:
      "border-transparent text-teal-700 dark:text-teal-300 hover:bg-teal-500/15 hover:shadow-md hover:shadow-teal-500/20",
    soft:
      "backdrop-blur-xl bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-teal-500/15 hover:bg-teal-500/25 hover:border-teal-400/50 hover:shadow-lg hover:shadow-teal-500/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-teal-700 dark:text-teal-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-teal-500/20 hover:bg-teal-500/15 hover:border-teal-400/50 hover:shadow-xl hover:shadow-teal-500/35",
    iconGhost:
      "border-transparent text-teal-700 dark:text-teal-300 hover:bg-teal-500/15 hover:shadow-md hover:shadow-teal-500/20",
  },

  indigo: {
    solid:
      "bg-linear-to-b from-indigo-400 via-indigo-500 to-indigo-600 text-white border-indigo-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-indigo-500/35 hover:shadow-xl hover:shadow-indigo-500/55 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-indigo-500 via-blue-500 to-violet-600 text-white border-indigo-300/60 ring-1 ring-inset ring-white/35 shadow-xl shadow-indigo-500/40 hover:shadow-indigo-500/65 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-indigo-700 dark:text-indigo-300 border-indigo-500/45 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-indigo-500/15 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/25",
    ghost:
      "border-transparent text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/15 hover:shadow-md hover:shadow-indigo-500/20",
    soft:
      "backdrop-blur-xl bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-indigo-500/15 hover:bg-indigo-500/25 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-500/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-indigo-700 dark:text-indigo-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-indigo-500/20 hover:bg-indigo-500/15 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-500/35",
    iconGhost:
      "border-transparent text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/15 hover:shadow-md hover:shadow-indigo-500/20",
  },

  purple: {
    solid:
      "bg-linear-to-b from-violet-400 via-violet-500 to-violet-600 text-white border-violet-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-violet-500/35 hover:shadow-xl hover:shadow-violet-500/55 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-violet-500 via-purple-500 to-indigo-600 text-white border-violet-300/60 ring-1 ring-inset ring-white/35 shadow-xl shadow-violet-500/40 hover:shadow-violet-500/65 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-violet-700 dark:text-violet-300 border-violet-500/45 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-violet-500/15 hover:border-violet-400 hover:shadow-lg hover:shadow-violet-500/25",
    ghost:
      "border-transparent text-violet-700 dark:text-violet-300 hover:bg-violet-500/15 hover:shadow-md hover:shadow-violet-500/20",
    soft:
      "backdrop-blur-xl bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-violet-500/15 hover:bg-violet-500/25 hover:border-violet-400/50 hover:shadow-lg hover:shadow-violet-500/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-violet-700 dark:text-violet-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-violet-500/20 hover:bg-violet-500/15 hover:border-violet-400/50 hover:shadow-xl hover:shadow-violet-500/35",
    iconGhost:
      "border-transparent text-violet-700 dark:text-violet-300 hover:bg-violet-500/15 hover:shadow-md hover:shadow-violet-500/20",
  },

  pink: {
    solid:
      "bg-linear-to-b from-pink-400 via-pink-500 to-pink-600 text-white border-pink-400/60 ring-1 ring-inset ring-white/35 shadow-lg shadow-pink-500/35 hover:shadow-xl hover:shadow-pink-500/55 hover:brightness-110",
    gradient:
      "bg-linear-to-r from-pink-500 via-rose-500 to-fuchsia-600 text-white border-pink-300/60 ring-1 ring-inset ring-white/35 shadow-xl shadow-pink-500/40 hover:shadow-pink-500/65 hover:brightness-110",
    outline:
      "backdrop-blur-xl bg-white/25 dark:bg-white/5 text-pink-700 dark:text-pink-300 border-pink-500/45 ring-1 ring-inset ring-white/40 dark:ring-white/10 hover:bg-pink-500/15 hover:border-pink-400 hover:shadow-lg hover:shadow-pink-500/25",
    ghost:
      "border-transparent text-pink-700 dark:text-pink-300 hover:bg-pink-500/15 hover:shadow-md hover:shadow-pink-500/20",
    soft:
      "backdrop-blur-xl bg-pink-500/15 text-pink-700 dark:text-pink-300 border-pink-500/30 ring-1 ring-inset ring-white/45 dark:ring-white/15 shadow-md shadow-pink-500/15 hover:bg-pink-500/25 hover:border-pink-400/50 hover:shadow-lg hover:shadow-pink-500/30",
    glass:
      "backdrop-blur-2xl bg-white/50 dark:bg-white/10 text-pink-700 dark:text-pink-300 border-white/75 dark:border-white/20 ring-1 ring-inset ring-white/80 dark:ring-white/20 shadow-lg shadow-pink-500/20 hover:bg-pink-500/15 hover:border-pink-400/50 hover:shadow-xl hover:shadow-pink-500/35",
    iconGhost:
      "border-transparent text-pink-700 dark:text-pink-300 hover:bg-pink-500/15 hover:shadow-md hover:shadow-pink-500/20",
  },
};

variants.success = variants.emerald;
variants.danger = variants.rose;
variants.info = variants.cyan;
variants.amber = variants.warning;

const focusRingByIntent = {
  primary: "focus-visible:ring-primary/50",
  neutral: "focus-visible:ring-stone-400/50",
  success: "focus-visible:ring-emerald-400/60",
  emerald: "focus-visible:ring-emerald-400/60",
  danger: "focus-visible:ring-rose-400/60",
  rose: "focus-visible:ring-rose-400/60",
  warning: "focus-visible:ring-amber-400/60",
  amber: "focus-visible:ring-amber-400/60",
  cyan: "focus-visible:ring-cyan-400/60",
  info: "focus-visible:ring-cyan-400/60",
  teal: "focus-visible:ring-teal-400/60",
  indigo: "focus-visible:ring-indigo-400/60",
  purple: "focus-visible:ring-violet-400/60",
  pink: "focus-visible:ring-pink-400/60",
};

const colorToIntent = {
  primary: "primary",
  secondary: "neutral",
  success: "success",
  danger: "danger",
  warning: "warning",
  info: "cyan",
  cyan: "cyan",
  violet: "purple",
  pink: "pink",
  teal: "teal",
  indigo: "indigo",
  purple: "purple",
  blue: "indigo",
  emerald: "success",
  rose: "danger",
  amber: "warning",
};

const sizes = {
  xs: "h-7 px-3 text-xs",
  sm: "h-9 px-4 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-11 px-6 text-sm",
  xl: "h-12 px-7 text-base",
};

const iconOnlySizes = {
  xs: "h-7 w-7 p-0",
  sm: "h-9 w-9 p-0",
  md: "h-10 w-10 p-0",
  lg: "h-11 w-11 p-0",
  xl: "h-12 w-12 p-0",
};

const roundedClasses = {
  md: "rounded-lg",
  lg: "rounded-xl",
  xl: "rounded-xl",
  full: "rounded-full",
};

const Button = memo(
  forwardRef(
    (
      {
        onClick,
        children,
        intent = "neutral",
        variant = "solid",
        size = "md",
        fullWidth = false,
        block = false,
        rounded = "lg",
        loading = false,
        disabled = false,
        leftIcon = null,
        rightIcon = null,
        iconOnly = false,
        glow = true,
        type = "button",
        className = "",
        gap = "gap-2",
        color,
        justify = false,
        ...props
      },
      ref
    ) => {
      const isDisabled = disabled || loading;
      const finalIntent = color ? (colorToIntent[color] ?? color) : intent;
      const roundedClass = roundedClasses[rounded] || roundedClasses.lg;
      const focusRingClass = focusRingByIntent[finalIntent] ?? focusRingByIntent.neutral;

      return (
        <button
          onClick={onClick}
          ref={ref}
          type={type}
          disabled={isDisabled}
          aria-disabled={isDisabled}
          aria-busy={loading}
          className={cx(
            "group relative isolate inline-flex items-center overflow-hidden border font-medium select-none cursor-pointer",
            justify ? "justify-between" : "justify-center",
            gap,
            "transition duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-95",
            "focus-visible:outline-none focus-visible:ring-2",
            focusRingClass,
            iconOnly ? (iconOnlySizes[size] ?? iconOnlySizes.md) : (sizes[size] ?? sizes.md),
            (fullWidth || block) && "w-full",
            roundedClass,
            variants[finalIntent]?.[variant] ?? variants.neutral.solid,
            !glow && "shadow-none hover:shadow-none",
            isDisabled && "cursor-not-allowed opacity-50 hover:translate-y-0 active:scale-100",
            className
          )}
          {...props}
        >
          {/* Specular light sweep sheen on hover */}
          {glow && !isDisabled && variant !== "ghost" && variant !== "iconGhost" && (
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-linear-to-r from-transparent via-white/25 to-transparent"
              aria-hidden="true"
            />
          )}

          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin shrink-0 relative z-10" aria-hidden="true" />
              {!iconOnly && children && <span className="truncate relative z-10">{children}</span>}
            </>
          ) : (
            <>
              {leftIcon && (
                <span className="relative z-10 inline-flex items-center justify-center shrink-0">
                  {leftIcon}
                </span>
              )}

              {!iconOnly && (
                <span className={cx("relative z-10 inline-flex items-center truncate", gap)}>
                  {children}
                </span>
              )}

              {rightIcon && (
                <span className="relative z-10 inline-flex items-center justify-center shrink-0">
                  {rightIcon}
                </span>
              )}

              {iconOnly && !leftIcon && !rightIcon && (
                <span className="relative z-10 inline-flex items-center justify-center">
                  {children}
                </span>
              )}
            </>
          )}
        </button>
      );
    }
  )
);

Button.displayName = "Button";

export { Button };
export default Button;
