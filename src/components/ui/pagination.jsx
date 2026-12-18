import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { cx, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const DOTS = '…';
const getRange = (currentPage, totalPages, siblingCount = 1) => {
  const totalNumbers = siblingCount * 2 + 5;
  if (totalNumbers >= totalPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

  const showLeftDots = leftSiblingIndex > 2;
  const showRightDots = rightSiblingIndex < totalPages - 1;

  const firstPageIndex = 1;
  const lastPageIndex = totalPages;

  if (!showLeftDots && showRightDots) {
    const leftItemCount = 3 + 2 * siblingCount;
    const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
    return [...leftRange, DOTS, totalPages];
  }

  if (showLeftDots && !showRightDots) {
    const rightItemCount = 3 + 2 * siblingCount;
    const rightRange = Array.from({ length: rightItemCount }, (_, i) => totalPages - rightItemCount + 1 + i);
    return [firstPageIndex, DOTS, ...rightRange];
  }

  return [
    firstPageIndex,
    DOTS,
    ...Array.from({ length: rightSiblingIndex - leftSiblingIndex + 1 }, (_, i) => leftSiblingIndex + i),
    DOTS,
    lastPageIndex,
  ];
};

const colorTokens = {
  primary: {
    solid:
      'bg-linear-to-b from-primary-400 via-primary to-primary-600 text-white border-primary-400/60 ring-1 ring-inset ring-white/35 shadow-md shadow-primary/35',
    text: 'text-primary-700 dark:text-primary-300',
    border: 'border-primary',
    soft: 'bg-primary/15 border-primary/30 text-primary-700 dark:text-primary-300 shadow-sm shadow-primary/15',
    ring: 'focus-visible:ring-primary/50',
  },
  secondary: {
    solid:
      'bg-linear-to-b from-stone-700 via-stone-800 to-stone-950 dark:from-white dark:via-stone-100 dark:to-stone-300 text-white dark:text-stone-950 border-stone-600/60 dark:border-white ring-1 ring-inset ring-white/25 dark:ring-white/80 shadow-md shadow-stone-900/25',
    text: 'text-stone-800 dark:text-stone-200',
    border: 'border-stone-700 dark:border-stone-300',
    soft: 'bg-white/60 dark:bg-white/15 border-white/75 dark:border-white/20 text-stone-900 dark:text-white shadow-xs',
    ring: 'focus-visible:ring-stone-400/50',
  },
  success: {
    solid:
      'bg-linear-to-b from-emerald-400 via-emerald-500 to-emerald-600 text-white border-emerald-400/60 ring-1 ring-inset ring-white/35 shadow-md shadow-emerald-500/35',
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-500',
    soft: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 shadow-sm shadow-emerald-500/15',
    ring: 'focus-visible:ring-emerald-400/50',
  },
  danger: {
    solid:
      'bg-linear-to-b from-rose-400 via-rose-500 to-rose-600 text-white border-rose-400/60 ring-1 ring-inset ring-white/35 shadow-md shadow-rose-500/35',
    text: 'text-rose-700 dark:text-rose-300',
    border: 'border-rose-500',
    soft: 'bg-rose-500/15 border-rose-500/30 text-rose-700 dark:text-rose-300 shadow-sm shadow-rose-500/15',
    ring: 'focus-visible:ring-rose-400/50',
  },
  warning: {
    solid:
      'bg-linear-to-b from-amber-300 via-amber-400 to-amber-500 text-stone-950 border-amber-300/70 ring-1 ring-inset ring-white/50 shadow-md shadow-amber-500/35',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-500',
    soft: 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300 shadow-sm shadow-amber-500/15',
    ring: 'focus-visible:ring-amber-400/50',
  },
  info: {
    solid:
      'bg-linear-to-b from-cyan-400 via-cyan-500 to-cyan-600 text-white border-cyan-400/60 ring-1 ring-inset ring-white/35 shadow-md shadow-cyan-500/35',
    text: 'text-cyan-700 dark:text-cyan-300',
    border: 'border-cyan-500',
    soft: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-700 dark:text-cyan-300 shadow-sm shadow-cyan-500/15',
    ring: 'focus-visible:ring-cyan-400/50',
  },
  purple: {
    solid:
      'bg-linear-to-b from-violet-400 via-violet-500 to-violet-600 text-white border-violet-400/60 ring-1 ring-inset ring-white/35 shadow-md shadow-violet-500/35',
    text: 'text-violet-700 dark:text-violet-300',
    border: 'border-violet-500',
    soft: 'bg-violet-500/15 border-violet-500/30 text-violet-700 dark:text-violet-300 shadow-sm shadow-violet-500/15',
    ring: 'focus-visible:ring-violet-400/50',
  },
  pink: {
    solid:
      'bg-linear-to-b from-pink-400 via-pink-500 to-pink-600 text-white border-pink-400/60 ring-1 ring-inset ring-white/35 shadow-md shadow-pink-500/35',
    text: 'text-pink-700 dark:text-pink-300',
    border: 'border-pink-500',
    soft: 'bg-pink-500/15 border-pink-500/30 text-pink-700 dark:text-pink-300 shadow-sm shadow-pink-500/15',
    ring: 'focus-visible:ring-pink-400/50',
  },
  teal: {
    solid:
      'bg-linear-to-b from-teal-400 via-teal-500 to-teal-600 text-white border-teal-400/60 ring-1 ring-inset ring-white/35 shadow-md shadow-teal-500/35',
    text: 'text-teal-700 dark:text-teal-300',
    border: 'border-teal-500',
    soft: 'bg-teal-500/15 border-teal-500/30 text-teal-700 dark:text-teal-300 shadow-sm shadow-teal-500/15',
    ring: 'focus-visible:ring-teal-400/50',
  },
  indigo: {
    solid:
      'bg-linear-to-b from-indigo-400 via-indigo-500 to-indigo-600 text-white border-indigo-400/60 ring-1 ring-inset ring-white/35 shadow-md shadow-indigo-500/35',
    text: 'text-indigo-700 dark:text-indigo-300',
    border: 'border-indigo-500',
    soft: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-700 dark:text-indigo-300 shadow-sm shadow-indigo-500/15',
    ring: 'focus-visible:ring-indigo-400/50',
  },
};

const sizeMap = {
  sm: 'h-8 min-w-8 text-xs px-2.5',
  md: 'h-9 min-w-9 text-xs sm:text-sm px-3',
  lg: 'h-10 min-w-10 text-sm px-3.5',
};

const baseItemCls =
  'inline-flex items-center justify-center tabular-nums select-none focus:outline-none transition duration-150 font-medium';

const PageBtn = ({ children, active, disabled, onClick, size = 'md', color = 'primary', variant, ...props }) => {
  const tok = colorTokens[color] || colorTokens.primary;
  const sizing = sizeMap[size] || sizeMap.md;

  let shapeCls = 'rounded-xl';
  if (variant === 'pill') shapeCls = 'rounded-full';
  if (variant === 'minimal' || variant === 'segmented') shapeCls = 'rounded-none';

  let variantCls;

  if (active) {
    if (variant === 'minimal') {
      variantCls = cx('border-b-2 bg-transparent font-semibold', tok.border, tok.text);
    } else if (variant === 'soft') {
      variantCls = cx('border backdrop-blur-xl', tok.soft);
    } else if (variant === 'segmented') {
      variantCls = cx(tok.solid, 'border-transparent');
    } else {
      variantCls = cx('border', tok.solid);
    }
  } else {
    if (variant === 'outline' || variant === 'bordered') {
      variantCls = cx(
        'border backdrop-blur-xl',
        'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15',
        ORGANIC_SURFACES.glassRim,
        ORGANIC_SURFACES.textSecondary,
        'hover:bg-white/75 dark:hover:bg-white/10 hover:border-primary/40 hover:text-stone-950 dark:hover:text-white'
      );
    } else if (variant === 'soft') {
      variantCls = cx(
        'border backdrop-blur-xl',
        'bg-white/40 dark:bg-white/5 border-white/60 dark:border-white/10',
        ORGANIC_SURFACES.textSecondary,
        'hover:bg-white/70 dark:hover:bg-white/15 hover:text-stone-950 dark:hover:text-white'
      );
    } else if (variant === 'minimal') {
      variantCls = cx(
        'border-b-2 border-transparent hover:border-stone-400/60 dark:hover:border-white/30',
        ORGANIC_SURFACES.textMuted,
        'hover:text-stone-950 dark:hover:text-white'
      );
    } else if (variant === 'segmented') {
      variantCls = cx(
        'bg-transparent hover:bg-white/60 dark:hover:bg-white/10',
        ORGANIC_SURFACES.textSecondary,
        'hover:text-stone-950 dark:hover:text-white'
      );
    } else {
      variantCls = cx(
        'border border-transparent backdrop-blur-md',
        ORGANIC_SURFACES.textSecondary,
        'hover:bg-white/60 dark:hover:bg-white/10 hover:border-white/70 dark:hover:border-white/15 hover:text-stone-950 dark:hover:text-white'
      );
    }
  }

  const disabledCls = disabled
    ? 'opacity-35 cursor-not-allowed pointer-events-none'
    : 'cursor-pointer active:scale-95';

  return (
    <button
      type="button"
      className={cx(baseItemCls, sizing, shapeCls, tok.ring, 'focus-visible:ring-2', variantCls, disabledCls)}
      onClick={disabled ? undefined : onClick}
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      {children}
    </button>
  );
};

const Icon = ({ type }) => {
  if (type === 'first') return <ChevronsLeft size={15} strokeWidth={1.5} className="rtl:rotate-180" />;
  if (type === 'prev') return <ChevronLeft size={15} strokeWidth={1.5} className="rtl:rotate-180" />;
  if (type === 'next') return <ChevronRight size={15} strokeWidth={1.5} className="rtl:rotate-180" />;
  if (type === 'last') return <ChevronsRight size={15} strokeWidth={1.5} className="rtl:rotate-180" />;
  return null;
};

const Pagination = ({
  total = 120,
  page = 1,
  onChange = () => {},
  pageSize = 10,
  siblingCount = 1,
  variant = 'basic',
  color = 'primary',
  size = 'md',
  showEdges = false,
  showFirstLast = false,
  className = '',
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = clamp(page, 1, totalPages);
  const range = getRange(current, totalPages, siblingCount);

  const itemVariant =
    variant === 'basic'
      ? undefined
      : variant === 'pill'
        ? 'pill'
        : variant === 'outline'
          ? 'outline'
          : variant === 'soft'
            ? 'soft'
            : variant === 'solid'
              ? 'solid'
              : variant === 'minimal'
                ? 'minimal'
                : variant === 'bordered'
                  ? 'bordered'
                  : variant === 'compact'
                    ? 'compact'
                    : variant === 'segmented'
                      ? 'segmented'
                      : undefined;

  const withIcons = variant === 'icons';
  const segmented = variant === 'segmented';
  const containerCls = segmented
    ? cx(
        'inline-flex rounded-xl overflow-hidden border backdrop-blur-xl shadow-xs divide-x divide-stone-200/70 dark:divide-white/10',
        'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15',
        ORGANIC_SURFACES.glassRim
      )
    : 'inline-flex flex-wrap items-center gap-1.5';

  const jump = (p) => onChange(clamp(p, 1, totalPages));

  return (
    <nav className={className} aria-label="Pagination">
      <div className={containerCls}>
        {(showEdges || showFirstLast || withIcons || segmented) && (
          <PageBtn
            size={size}
            color={color}
            variant={itemVariant}
            disabled={current === 1}
            onClick={() => jump(1)}
            aria-label="First page"
          >
            {withIcons || showFirstLast ? <Icon type="first" /> : 'First'}
          </PageBtn>
        )}
        <PageBtn
          size={size}
          color={color}
          variant={itemVariant}
          disabled={current === 1}
          onClick={() => jump(current - 1)}
          aria-label="Previous page"
        >
          {withIcons || segmented ? <Icon type="prev" /> : 'Prev'}
        </PageBtn>

        {range.map((p, idx) =>
          p === DOTS ? (
            <span
              key={`d-${idx}`}
              className={cx('inline-flex items-center justify-center px-2 select-none text-xs', ORGANIC_SURFACES.textMuted)}
              aria-hidden="true"
            >
              {DOTS}
            </span>
          ) : (
            <PageBtn
              key={p}
              size={size}
              color={color}
              variant={itemVariant}
              active={p === current}
              onClick={() => jump(p)}
              aria-label={`Page ${p}`}
            >
              {p}
            </PageBtn>
          )
        )}

        <PageBtn
          size={size}
          color={color}
          variant={itemVariant}
          disabled={current === totalPages}
          onClick={() => jump(current + 1)}
          aria-label="Next page"
        >
          {withIcons || segmented ? <Icon type="next" /> : 'Next'}
        </PageBtn>
        {(showEdges || showFirstLast || withIcons || segmented) && (
          <PageBtn
            size={size}
            color={color}
            variant={itemVariant}
            disabled={current === totalPages}
            onClick={() => jump(totalPages)}
            aria-label="Last page"
          >
            {withIcons || showFirstLast ? <Icon type="last" /> : 'Last'}
          </PageBtn>
        )}
      </div>
    </nav>
  );
};

export default Pagination;
