import { Fragment, useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { ChevronDown, Check } from 'lucide-react';
import Button from './buttons';
import { cx, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const colorMap = {
  primary: {
    active: 'bg-primary/15 text-primary-700 dark:bg-primary/25 dark:text-primary-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  secondary: {
    active: 'bg-stone-200/70 text-stone-900 dark:bg-white/15 dark:text-white',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  neutral: {
    active: 'bg-stone-200/70 text-stone-900 dark:bg-white/15 dark:text-white',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  success: {
    active: 'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  danger: {
    active: 'bg-rose-500/15 text-rose-700 dark:bg-rose-500/25 dark:text-rose-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  indigo: {
    active: 'bg-indigo-500/15 text-indigo-700 dark:bg-indigo-500/25 dark:text-indigo-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  warning: {
    active: 'bg-amber-500/15 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  info: {
    active: 'bg-cyan-500/15 text-cyan-700 dark:bg-cyan-500/25 dark:text-cyan-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  purple: {
    active: 'bg-violet-500/15 text-violet-700 dark:bg-violet-500/25 dark:text-violet-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  pink: {
    active: 'bg-pink-500/15 text-pink-700 dark:bg-pink-500/25 dark:text-pink-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
  teal: {
    active: 'bg-teal-500/15 text-teal-700 dark:bg-teal-500/25 dark:text-teal-200',
    idle: 'text-stone-700 dark:text-stone-200',
  },
};

const alignMap = {
  'bottom-start': 'start-0 top-full mt-2 ltr:origin-top-left rtl:origin-top-right',
  'bottom-end': 'end-0 top-full mt-2 ltr:origin-top-right rtl:origin-top-left',
  'top-start': 'start-0 bottom-full mb-2 ltr:origin-bottom-left rtl:origin-bottom-right',
  'top-end': 'end-0 bottom-full mb-2 ltr:origin-bottom-right rtl:origin-bottom-left',
};

const TransitionClasses = {
  scale: {
    enter: 'transition duration-150 ease-out',
    enterFrom: 'opacity-0 scale-95',
    enterTo: 'opacity-100 scale-100',
    leave: 'transition duration-100 ease-in',
    leaveFrom: 'opacity-100 scale-100',
    leaveTo: 'opacity-0 scale-95',
  },
  fade: {
    enter: 'transition duration-150 ease-out',
    enterFrom: 'opacity-0',
    enterTo: 'opacity-100',
    leave: 'transition duration-100 ease-in',
    leaveFrom: 'opacity-100',
    leaveTo: 'opacity-0',
  },
  slide: {
    enter: 'transition duration-150 ease-out',
    enterFrom: 'opacity-0 -translate-y-1',
    enterTo: 'opacity-100 translate-y-0',
    leave: 'transition duration-100 ease-in',
    leaveFrom: 'opacity-100 translate-y-0',
    leaveTo: 'opacity-0 -translate-y-1',
  },
};

const roundToRounded = {
  default: 'lg',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
  pill: 'full',
  full: 'full',
};

const PlacementWatcher = ({ open, onOpen }) => {
  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(onOpen);
      return () => cancelAnimationFrame(id);
    }
  }, [open, onOpen]);
  return null;
};

const DropDown = ({
  label = 'Dropdown',
  items = [],
  variant = 'glass',
  color = 'primary',
  size = 'md',
  disabled = false,
  icon,
  rightIcon,
  leftIcon,
  onlyIcon = false,
  className = '',
  placement = 'bottom-start',
  transition = 'scale',
  round = 'default',
  rounded,
  glow = true,
  justify = false,
  block = false,
  selectedItem,
  onSelect,
  placeholder,
  customPanel,
  controllerRef,
  ...props
}) => {
  const buttonRef = useRef(null);
  const itemsRef = useRef(null);
  const [computedPlacement, setComputedPlacement] = useState(placement);
  const menuAlign = useMemo(
    () => alignMap[computedPlacement] || alignMap['bottom-start'],
    [computedPlacement]
  );
  const T = TransitionClasses[transition] || TransitionClasses.scale;
  const c = colorMap[color] || colorMap.primary;
  const isOpenRef = useRef(false);

  const resolvedRounded = rounded || roundToRounded[round] || 'lg';

  const computePlacement = useCallback(() => {
    try {
      const btn = buttonRef.current;
      const menu = itemsRef.current;
      if (!btn || !menu) return placement;

      const btnRect = btn.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      if (!menuRect.width && !menuRect.height) return placement;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isRtl =
        document.documentElement.dir === 'rtl' ||
        document.documentElement.getAttribute('dir') === 'rtl';

      let horiz = placement.endsWith('end') ? 'end' : 'start';
      let vert = placement.startsWith('top') ? 'top' : 'bottom';

      if (!isRtl) {
        if (btnRect.left + menuRect.width > vw) horiz = 'end';
        if (btnRect.right - menuRect.width < 0) horiz = 'start';
      } else {
        if (btnRect.right - menuRect.width < 0) horiz = 'end';
        if (btnRect.left + menuRect.width > vw) horiz = 'start';
      }

      if (btnRect.bottom + menuRect.height > vh && btnRect.top - menuRect.height >= 0) {
        vert = 'top';
      } else if (btnRect.top - menuRect.height < 0 && btnRect.bottom + menuRect.height <= vh) {
        vert = 'bottom';
      }

      return `${vert}-${horiz}`;
    } catch {
      return placement;
    }
  }, [placement]);

  useEffect(() => {
    const onResize = () => {
      if (isOpenRef.current) {
        setComputedPlacement(computePlacement());
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onResize, true);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onResize, true);
    };
  }, [computePlacement]);

  const handleOpenPlacement = useCallback(() => {
    setComputedPlacement(computePlacement());
  }, [computePlacement]);

  return (
    <Menu
      as="div"
      className={cx('relative inline-block text-start', className)}
    >
      {({ open }) => {
        isOpenRef.current = open;
        if (controllerRef && typeof controllerRef === 'object') {
          controllerRef.current = controllerRef.current || {};
          controllerRef.current.open = () => {
            if (!isOpenRef.current) buttonRef.current?.click();
          };
          controllerRef.current.close = () => {
            if (isOpenRef.current) buttonRef.current?.click();
          };
          controllerRef.current.toggle = () => {
            buttonRef.current?.click();
          };
        }

        let variantToPass = variant;
        let extraClass = '';

        if (variant === 'bgNone') {
          variantToPass = 'outline';
          extraClass = 'bg-transparent border-none shadow-none';
        } else if (variant === 'primary') {
          variantToPass = 'solid';
        } else if (variant === 'secondary') {
          variantToPass = 'soft';
        }

        const triggerRightIcon = onlyIcon
          ? null
          : rightIcon || (
              <ChevronDown
                size={16}
                strokeWidth={1.5}
                className={cx(
                  'transition-transform duration-200',
                  open ? 'rotate-180' : 'rotate-0'
                )}
              />
            );

        return (
          <div className={cx('relative inline-block', block && 'w-full', open && 'z-50')}>
            <PlacementWatcher open={open} onOpen={handleOpenPlacement} />

            <Menu.Button
              {...props}
              as={Button}
              ref={buttonRef}
              variant={variantToPass}
              color={color}
              size={size}
              rounded={resolvedRounded}
              glow={glow}
              rightIcon={triggerRightIcon}
              leftIcon={onlyIcon ? icon || null : leftIcon}
              iconOnly={onlyIcon}
              disabled={disabled}
              block={block}
              justify={justify}
              className={cx(extraClass, props.className)}
            >
              {onlyIcon ? null : selectedItem?.label ?? label ?? placeholder ?? 'Select'}
            </Menu.Button>

            <Transition
              as={Fragment}
              show={Boolean(open)}
              enter={T.enter}
              enterFrom={T.enterFrom}
              enterTo={T.enterTo}
              leave={T.leave}
              leaveFrom={T.leaveFrom}
              leaveTo={T.leaveTo}
            >
              <Menu.Items
                ref={itemsRef}
                className={cx(
                  'absolute z-50 min-w-52 rounded-2xl p-1.5 border backdrop-blur-2xl focus:outline-none',
                  menuAlign,
                  'bg-white/75 dark:bg-stone-950/80',
                  ORGANIC_SURFACES.hairlineStrong,
                  ORGANIC_SURFACES.glassRim,
                  ORGANIC_SURFACES.popoverShadow
                )}
              >
                {customPanel ? (
                  <div className="py-1">{customPanel}</div>
                ) : (
                  <div className="space-y-0.5">
                    {items.map((it, idx) => {
                      if (it.divider) {
                        return (
                          <div
                            key={it.id || `divider-${idx}`}
                            className="my-1.5 h-px bg-stone-200/70 dark:bg-white/10"
                          />
                        );
                      }

                      const key = it.value ?? it.id ?? it.label;
                      const isOption = typeof onSelect === 'function';
                      const isSelected = isOption && selectedItem?.value === it.value;
                      const isDanger = Boolean(it.danger);

                      return (
                        <Menu.Item key={key} disabled={it.disabled}>
                          {({ active, disabled: itemDisabled }) => {
                            let stateClass = c.idle;

                            if (itemDisabled) {
                              stateClass = 'opacity-45 cursor-not-allowed text-stone-400 dark:text-stone-500';
                            } else if (isSelected) {
                              stateClass = 'bg-primary text-white shadow-sm shadow-primary/30';
                            } else if (isDanger && active) {
                              stateClass = 'bg-rose-500/15 text-rose-700 dark:bg-rose-500/25 dark:text-rose-200';
                            } else if (isDanger) {
                              stateClass = 'text-rose-600 dark:text-rose-400';
                            } else if (active) {
                              stateClass = c.active;
                            }

                            return (
                              <button
                                type="button"
                                onClick={isOption ? () => onSelect(it) : it.onClick}
                                className={cx(
                                  'w-full text-start flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors duration-150 cursor-pointer',
                                  stateClass
                                )}
                              >
                                {it.icon && (
                                  <span className="inline-flex items-center justify-center shrink-0 opacity-85">
                                    {it.icon}
                                  </span>
                                )}
                                <span className="flex-1 truncate">{it.label}</span>
                                {isOption && isSelected && (
                                  <Check size={14} strokeWidth={2} className="shrink-0" aria-hidden="true" />
                                )}
                                {it.kbd && (
                                  <span
                                    className={cx(
                                      FONT_MONO,
                                      'text-xs px-1.5 py-0.5 rounded-md border shrink-0',
                                      isSelected
                                        ? 'border-white/30 bg-white/15 text-white'
                                        : 'border-stone-200/80 dark:border-white/10 text-stone-500 dark:text-stone-400'
                                    )}
                                  >
                                    {it.kbd}
                                  </span>
                                )}
                              </button>
                            );
                          }}
                        </Menu.Item>
                      );
                    })}
                  </div>
                )}
              </Menu.Items>
            </Transition>
          </div>
        );
      }}
    </Menu>
  );
};

export default DropDown;
