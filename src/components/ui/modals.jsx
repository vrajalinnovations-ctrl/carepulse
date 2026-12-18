import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X } from 'lucide-react';
import Button from './buttons';
import { cx, FONT_DISPLAY, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const colorTokens = {
  primary: {
    border: 'border-primary/45',
    glow: 'shadow-2xl shadow-primary/20',
    head: 'text-primary-700 dark:text-primary-300',
    soft: 'bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300',
  },
  secondary: {
    border: 'border-stone-300/80 dark:border-white/20',
    glow: 'shadow-2xl shadow-stone-900/15 dark:shadow-black/60',
    head: 'text-stone-700 dark:text-stone-200',
    soft: 'bg-stone-500/10 border border-stone-400/25 text-stone-700 dark:text-stone-200',
  },
  success: {
    border: 'border-emerald-500/45',
    glow: 'shadow-2xl shadow-emerald-500/20',
    head: 'text-emerald-700 dark:text-emerald-300',
    soft: 'bg-emerald-500/15 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
  },
  danger: {
    border: 'border-rose-500/45',
    glow: 'shadow-2xl shadow-rose-500/20',
    head: 'text-rose-700 dark:text-rose-300',
    soft: 'bg-rose-500/15 border border-rose-500/25 text-rose-700 dark:text-rose-300',
  },
  warning: {
    border: 'border-amber-500/45',
    glow: 'shadow-2xl shadow-amber-500/20',
    head: 'text-amber-700 dark:text-amber-300',
    soft: 'bg-amber-500/15 border border-amber-500/25 text-amber-700 dark:text-amber-300',
  },
  info: {
    border: 'border-cyan-500/45',
    glow: 'shadow-2xl shadow-cyan-500/20',
    head: 'text-cyan-700 dark:text-cyan-300',
    soft: 'bg-cyan-500/15 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
  },
  purple: {
    border: 'border-violet-500/45',
    glow: 'shadow-2xl shadow-violet-500/20',
    head: 'text-violet-700 dark:text-violet-300',
    soft: 'bg-violet-500/15 border border-violet-500/25 text-violet-700 dark:text-violet-300',
  },
  pink: {
    border: 'border-pink-500/45',
    glow: 'shadow-2xl shadow-pink-500/20',
    head: 'text-pink-700 dark:text-pink-300',
    soft: 'bg-pink-500/15 border border-pink-500/25 text-pink-700 dark:text-pink-300',
  },
  cyan: {
    border: 'border-cyan-500/45',
    glow: 'shadow-2xl shadow-cyan-500/20',
    head: 'text-cyan-700 dark:text-cyan-300',
    soft: 'bg-cyan-500/15 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
  },
  teal: {
    border: 'border-teal-500/45',
    glow: 'shadow-2xl shadow-teal-500/20',
    head: 'text-teal-700 dark:text-teal-300',
    soft: 'bg-teal-500/15 border border-teal-500/25 text-teal-700 dark:text-teal-300',
  },
  indigo: {
    border: 'border-indigo-500/45',
    glow: 'shadow-2xl shadow-indigo-500/20',
    head: 'text-indigo-700 dark:text-indigo-300',
    soft: 'bg-indigo-500/15 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300',
  },
};

const sizeMap = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
};

const drawerSizeMap = {
  sm: 'w-11/12 sm:w-80',
  md: 'w-11/12 sm:w-96',
  lg: 'w-11/12 sm:max-w-lg',
  xl: 'w-11/12 sm:max-w-xl',
};

const containerAlign = {
  center: 'items-center',
  top: 'items-start pt-12 sm:pt-16',
};

const TransitionCfg = {
  scale: {
    enter: 'transition ease-out duration-200',
    enterFrom: 'opacity-0 scale-95',
    enterTo: 'opacity-100 scale-100',
    leave: 'transition ease-in duration-150',
    leaveFrom: 'opacity-100 scale-100',
    leaveTo: 'opacity-0 scale-95',
  },
  fade: {
    enter: 'transition ease-out duration-200',
    enterFrom: 'opacity-0',
    enterTo: 'opacity-100',
    leave: 'transition ease-in duration-150',
    leaveFrom: 'opacity-100',
    leaveTo: 'opacity-0',
  },
  'slide-up': {
    enter: 'transition ease-out duration-200',
    enterFrom: 'opacity-0 translate-y-6',
    enterTo: 'opacity-100 translate-y-0',
    leave: 'transition ease-in duration-150',
    leaveFrom: 'opacity-100 translate-y-0',
    leaveTo: 'opacity-0 translate-y-6',
  },
  'slide-start': {
    enter: 'transition ease-out duration-200',
    enterFrom: 'opacity-0 -translate-x-full',
    enterTo: 'opacity-100 translate-x-0',
    leave: 'transition ease-in duration-150',
    leaveFrom: 'opacity-100 translate-x-0',
    leaveTo: 'opacity-0 -translate-x-full',
  },
  'slide-end': {
    enter: 'transition ease-out duration-200',
    enterFrom: 'opacity-0 translate-x-full',
    enterTo: 'opacity-100 translate-x-0',
    leave: 'transition ease-in duration-150',
    leaveFrom: 'opacity-100 translate-x-0',
    leaveTo: 'opacity-0 translate-x-full',
  },
};

const getPanelClasses = (variant, color) => {
  const tok = colorTokens[color] || colorTokens.primary;
  switch (variant) {
    case 'outline':
      return cx(
        'bg-white/85 dark:bg-stone-950/90 backdrop-blur-2xl border-2',
        tok.border,
        ORGANIC_SURFACES.glassRim,
        tok.glow
      );
    case 'glass':
      return cx(
        'bg-white/60 dark:bg-stone-950/65 backdrop-blur-2xl border',
        ORGANIC_SURFACES.hairlineStrong,
        ORGANIC_SURFACES.glassRim,
        tok.glow
      );
    case 'soft':
      return cx(
        'bg-white/80 dark:bg-stone-950/85 backdrop-blur-2xl border',
        tok.border,
        ORGANIC_SURFACES.glassRim,
        tok.glow
      );
    case 'solid':
    default:
      return cx(
        'bg-white/85 dark:bg-stone-950/90 backdrop-blur-2xl border',
        ORGANIC_SURFACES.hairlineStrong,
        ORGANIC_SURFACES.glassRim,
        ORGANIC_SURFACES.popoverShadow
      );
  }
};

const Modal = ({
  open,
  isOpen,
  show,
  onClose,
  title,
  description,
  icon,
  children,
  size = 'md',
  color = 'primary',
  variant = 'glass',
  position = 'center',
  transition = 'scale',
  mode = 'dialog',
  showClose = true,
  primaryAction,
  secondaryAction,
  isRTL = false,
  isOverflow = true,
  footer,
}) => {
  const isModalOpen = Boolean(open ?? isOpen ?? show ?? false);
  const tok = colorTokens[color] || colorTokens.primary;
  const isDrawer = mode === 'drawer-left' || mode === 'drawer-right';

  let effectiveTransition = transition;
  let drawerPosition = '';
  let actualSide = '';

  if (isDrawer) {
    if (isRTL) {
      if (mode === 'drawer-right') {
        actualSide = 'left';
        drawerPosition = 'justify-start';
        effectiveTransition = transition === 'scale' ? 'slide-end' : transition;
      } else {
        actualSide = 'right';
        drawerPosition = 'justify-end';
        effectiveTransition = transition === 'scale' ? 'slide-start' : transition;
      }
    } else {
      if (mode === 'drawer-right') {
        actualSide = 'right';
        drawerPosition = 'justify-end';
        effectiveTransition = transition === 'scale' ? 'slide-end' : transition;
      } else {
        actualSide = 'left';
        drawerPosition = 'justify-start';
        effectiveTransition = transition === 'scale' ? 'slide-start' : transition;
      }
    }
  }

  const T = TransitionCfg[effectiveTransition] || TransitionCfg.scale;
  const drawerRounding = isDrawer
    ? actualSide === 'right'
      ? 'rounded-s-3xl'
      : 'rounded-e-3xl'
    : 'rounded-2xl sm:rounded-3xl';

  return (
    <Transition show={isModalOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="transition-opacity ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-stone-950/45 backdrop-blur-sm" />
        </Transition.Child>

        <div
          className={cx(
            'fixed inset-0 flex',
            isDrawer ? 'items-stretch' : containerAlign[position] || containerAlign.center,
            isDrawer ? drawerPosition : 'justify-center',
            !isDrawer && 'p-4 sm:p-6'
          )}
        >
          <Transition.Child
            as={Fragment}
            enter={T.enter}
            enterFrom={T.enterFrom}
            enterTo={T.enterTo}
            leave={T.leave}
            leaveFrom={T.leaveFrom}
            leaveTo={T.leaveTo}
          >
            <Dialog.Panel
              className={cx(
                isDrawer
                  ? cx('h-full flex flex-col min-h-screen max-h-screen', drawerSizeMap[size] || drawerSizeMap.md)
                  : cx('w-full max-h-full flex flex-col', sizeMap[size] || sizeMap.md),
                getPanelClasses(variant, color),
                drawerRounding,
                'focus:outline-none',
                isOverflow && 'overflow-hidden'
              )}
            >
              {/* Header */}
              {(title || showClose || icon) && (
                <div
                  className={cx(
                    'shrink-0 px-6 py-4 border-b flex items-start justify-between gap-4',
                    ORGANIC_SURFACES.hairline
                  )}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    {icon && (
                      <div className={cx('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', tok.soft)}>
                        {icon}
                      </div>
                    )}
                    <div className="min-w-0">
                      {title && (
                        <Dialog.Title
                          className={cx(
                            FONT_DISPLAY,
                            'text-lg font-medium tracking-tight leading-snug',
                            ORGANIC_SURFACES.textPrimary
                          )}
                        >
                          {title}
                        </Dialog.Title>
                      )}
                      {description && (
                        <Dialog.Description className={cx('text-xs sm:text-sm mt-0.5', ORGANIC_SURFACES.textMuted)}>
                          {description}
                        </Dialog.Description>
                      )}
                    </div>
                  </div>
                  {showClose && (
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close dialog"
                      className={cx(
                        'w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer',
                        'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15',
                        ORGANIC_SURFACES.textMuted,
                        'hover:text-primary hover:border-primary/40 hover:bg-primary/10'
                      )}
                    >
                      <X size={16} strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              )}

              {/* Body */}
              <div
                className={cx(
                  'px-6 py-5 flex-1 overflow-y-auto text-sm leading-relaxed',
                  ORGANIC_SURFACES.textSecondary
                )}
              >
                {children}
              </div>

              {/* Footer */}
              {(footer || primaryAction || secondaryAction) && (
                <div
                  className={cx(
                    'shrink-0 px-6 py-4 border-t bg-white/40 dark:bg-white/5 flex items-center justify-end gap-2.5',
                    ORGANIC_SURFACES.hairline
                  )}
                >
                  {footer ? (
                    footer
                  ) : (
                    <>
                      {secondaryAction && (
                        <Button
                          variant={secondaryAction.variant || 'glass'}
                          color={secondaryAction.color || color}
                          onClick={secondaryAction.onClick}
                          rounded="full"
                          size="sm"
                        >
                          {secondaryAction.label || 'Cancel'}
                        </Button>
                      )}
                      {primaryAction && (
                        <Button
                          variant={primaryAction.variant || 'solid'}
                          color={primaryAction.color || color}
                          onClick={primaryAction.onClick}
                          rounded="full"
                          size="sm"
                        >
                          {primaryAction.label || 'Confirm'}
                        </Button>
                      )}
                    </>
                  )}
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};

export default Modal;
