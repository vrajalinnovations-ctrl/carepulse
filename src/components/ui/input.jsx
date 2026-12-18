import { useId, useMemo, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  Search,
  X,
  Upload,
  Plus,
  Minus,
  ChevronDown,
  AlertCircle,
} from 'lucide-react';
import { cx, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const palette = {
  primary: {
    ring: 'focus:ring-2 focus:ring-primary/25',
    ringWithin: 'focus-within:ring-2 focus-within:ring-primary/25 focus-within:border-primary focus-within:shadow-md focus-within:shadow-primary/15',
    border: 'border-white/70 dark:border-white/15 hover:border-primary/40',
    text: 'text-primary-700 dark:text-primary-300',
    soft: 'bg-primary/10 border-primary/25 hover:bg-primary/15',
    focus: 'focus:border-primary focus:bg-white/75 dark:focus:bg-white/10 focus:shadow-md focus:shadow-primary/15',
    caret: 'caret-primary',
  },
  emerald: {
    ring: 'focus:ring-2 focus:ring-emerald-500/25',
    ringWithin: 'focus-within:ring-2 focus-within:ring-emerald-500/25 focus-within:border-emerald-500 focus-within:shadow-md focus-within:shadow-emerald-500/15',
    border: 'border-white/70 dark:border-white/15 hover:border-emerald-500/40',
    text: 'text-emerald-700 dark:text-emerald-300',
    soft: 'bg-emerald-500/10 border-emerald-500/25 hover:bg-emerald-500/15',
    focus: 'focus:border-emerald-500 focus:bg-white/75 dark:focus:bg-white/10 focus:shadow-md focus:shadow-emerald-500/15',
    caret: 'caret-emerald-500',
  },
  rose: {
    ring: 'focus:ring-2 focus:ring-rose-500/25',
    ringWithin: 'focus-within:ring-2 focus-within:ring-rose-500/25 focus-within:border-rose-500 focus-within:shadow-md focus-within:shadow-rose-500/15',
    border: 'border-white/70 dark:border-white/15 hover:border-rose-500/40',
    text: 'text-rose-700 dark:text-rose-300',
    soft: 'bg-rose-500/10 border-rose-500/25 hover:bg-rose-500/15',
    focus: 'focus:border-rose-500 focus:bg-white/75 dark:focus:bg-white/10 focus:shadow-md focus:shadow-rose-500/15',
    caret: 'caret-rose-500',
  },
  indigo: {
    ring: 'focus:ring-2 focus:ring-indigo-500/25',
    ringWithin: 'focus-within:ring-2 focus-within:ring-indigo-500/25 focus-within:border-indigo-500 focus-within:shadow-md focus-within:shadow-indigo-500/15',
    border: 'border-white/70 dark:border-white/15 hover:border-indigo-500/40',
    text: 'text-indigo-700 dark:text-indigo-300',
    soft: 'bg-indigo-500/10 border-indigo-500/25 hover:bg-indigo-500/15',
    focus: 'focus:border-indigo-500 focus:bg-white/75 dark:focus:bg-white/10 focus:shadow-md focus:shadow-indigo-500/15',
    caret: 'caret-indigo-500',
  },
  amber: {
    ring: 'focus:ring-2 focus:ring-amber-500/25',
    ringWithin: 'focus-within:ring-2 focus-within:ring-amber-500/25 focus-within:border-amber-500 focus-within:shadow-md focus-within:shadow-amber-500/15',
    border: 'border-white/70 dark:border-white/15 hover:border-amber-500/40',
    text: 'text-amber-700 dark:text-amber-300',
    soft: 'bg-amber-500/10 border-amber-500/25 hover:bg-amber-500/15',
    focus: 'focus:border-amber-500 focus:bg-white/75 dark:focus:bg-white/10 focus:shadow-md focus:shadow-amber-500/15',
    caret: 'caret-amber-500',
  },
  cyan: {
    ring: 'focus:ring-2 focus:ring-cyan-500/25',
    ringWithin: 'focus-within:ring-2 focus-within:ring-cyan-500/25 focus-within:border-cyan-500 focus-within:shadow-md focus-within:shadow-cyan-500/15',
    border: 'border-white/70 dark:border-white/15 hover:border-cyan-500/40',
    text: 'text-cyan-700 dark:text-cyan-300',
    soft: 'bg-cyan-500/10 border-cyan-500/25 hover:bg-cyan-500/15',
    focus: 'focus:border-cyan-500 focus:bg-white/75 dark:focus:bg-white/10 focus:shadow-md focus:shadow-cyan-500/15',
    caret: 'caret-cyan-500',
  },
  slate: {
    ring: 'focus:ring-2 focus:ring-stone-400/25',
    ringWithin: 'focus-within:ring-2 focus-within:ring-stone-400/25 focus-within:border-stone-500 focus-within:shadow-md',
    border: 'border-white/70 dark:border-white/15 hover:border-stone-400/50',
    text: 'text-stone-700 dark:text-stone-200',
    soft: 'bg-stone-500/10 border-stone-400/25 hover:bg-stone-500/15',
    focus: 'focus:border-stone-500 focus:bg-white/75 dark:focus:bg-white/10',
    caret: 'caret-stone-500',
  },
};

const sizeMap = {
  sm: { input: 'h-9 text-xs', padding: 'px-3', radius: 'rounded-xl', gap: 'gap-2', textarea: 'text-xs', addon: 'px-3 text-xs' },
  md: { input: 'h-10 text-sm', padding: 'px-3.5', radius: 'rounded-xl', gap: 'gap-2.5', textarea: 'text-sm', addon: 'px-3.5 text-xs font-medium' },
  lg: { input: 'h-11 text-sm', padding: 'px-4', radius: 'rounded-2xl', gap: 'gap-3', textarea: 'text-sm', addon: 'px-4 text-sm' },
};

const Input = ({
  id,
  type = 'text',
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  size = 'md',
  variant = 'outline',
  color = 'primary',
  required = false,
  disabled = false,
  readOnly = false,
  error,
  success = false,
  helper,
  options = [],
  rows = 3,
  min,
  max,
  step,
  clearable = false,
  showCount = false,
  maxLength,
  leadingIcon,
  trailingIcon,
  addonStart,
  addonEnd,
  inputClassName = '',
  className = '',
  iconInside = true,
  _floating = false,
  noBorder = false,
  fullWidth,
  children,
  ...rest
}) => {
  const pal = palette[color] || palette.primary;
  const sz = sizeMap[size] || sizeMap.md;
  const [showPw, setShowPw] = useState(false);
  const [fileName, setFileName] = useState('');
  const inputRef = useRef(null);
  const generatedId = useId();
  const inputId = id || generatedId;

  const isInvalid = Boolean(error);

  const baseField = useMemo(() => {
    const ring = pal.ring;
    const caret = pal.caret;
    const bg =
      variant === 'glass'
        ? 'glass-input'
        : variant === 'soft'
          ? cx(pal.soft, 'backdrop-blur-xl')
          : variant === 'ghost'
            ? 'bg-transparent border-transparent hover:bg-white/30 dark:hover:bg-white/5'
            : variant === 'underline'
              ? 'bg-transparent'
              : 'bg-white/50 dark:bg-white/5 backdrop-blur-xl hover:bg-white/70 dark:hover:bg-white/10';

    const underline =
      variant === 'underline'
        ? 'border-0 border-b-2 border-stone-300/80 dark:border-white/15 rounded-none px-0 focus:border-primary focus:ring-0 focus:shadow-none'
        : '';

    const outline =
      variant === 'glass' || variant === 'underline'
        ? ''
        : noBorder
          ? 'border-transparent'
          : cx('border', pal.border, ORGANIC_SURFACES.glassRim);

    const round = variant === 'underline' ? '' : sz.radius;
    const padX = variant === 'underline' ? 'px-0' : sz.padding;
    const height = type === 'textarea' ? '' : sz.input;

    const state = isInvalid
      ? 'border-rose-500/80 focus:ring-2 focus:ring-rose-500/25 focus:border-rose-500 focus:shadow-md focus:shadow-rose-500/15'
      : success
        ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 focus:shadow-md focus:shadow-emerald-500/15'
        : variant === 'underline'
          ? ''
          : pal.focus;

    return cx(
      'block w-full transition duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed',
      variant !== 'underline' && 'shadow-xs',
      height,
      padX,
      round,
      bg,
      outline,
      underline,
      variant !== 'underline' && ring,
      state,
      caret,
      'text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500'
    );
  }, [variant, pal, sz, type, isInvalid, success, noBorder]);

  const wrapBase = cx(
    'flex items-stretch',
    sz.gap,
    fullWidth && 'w-full',
    variant === 'underline' && 'pb-1'
  );
  const addonCls = cx(
    'inline-flex items-center shrink-0 select-none backdrop-blur-xl border text-stone-600 dark:text-stone-300',
    'bg-white/55 dark:bg-white/5 border-white/70 dark:border-white/15 shadow-xs',
    ORGANIC_SURFACES.glassRim,
    sz.addon,
    sz.radius
  );

  const padLeftClass =
    iconInside && leadingIcon
      ? size === 'sm'
        ? 'ps-9'
        : size === 'lg'
          ? 'ps-11'
          : 'ps-10'
      : '';

  const padRightClassBase = (szName) =>
    szName === 'sm' ? 'pe-9' : szName === 'lg' ? 'pe-11' : 'pe-10';
  const padRightForTrailing = iconInside && trailingIcon ? padRightClassBase(size) : '';

  const renderControl = () => {
    if (type === 'textarea') {
      return (
        <div className="relative w-full">
          <textarea
            id={inputId}
            ref={inputRef}
            className={cx(baseField, sz.textarea, 'min-h-24 py-2.5 resize-y', inputClassName)}
            placeholder={placeholder}
            rows={rows}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            maxLength={maxLength}
            disabled={disabled}
            readOnly={readOnly}
            {...rest}
          />
          {showCount && typeof maxLength === 'number' && (
            <span
              className={cx(
                FONT_MONO,
                'absolute bottom-2 end-2.5 text-xs tabular-nums font-medium px-2 py-0.5 rounded-full border backdrop-blur-md',
                'bg-white/70 dark:bg-stone-900/70 border-white/70 dark:border-white/15',
                ORGANIC_SURFACES.textMuted
              )}
            >
              {`${value?.length ?? 0}/${maxLength}`}
            </span>
          )}
        </div>
      );
    }

    if (type === 'select') {
      return (
        <div className="relative w-full">
          <select
            id={inputId}
            ref={inputRef}
            className={cx(baseField, 'appearance-none pe-9 cursor-pointer', inputClassName)}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            {...rest}
          >
            {children ? (
              children
            ) : (
              <>
                {placeholder && (
                  <option value="" disabled>
                    {placeholder}
                  </option>
                )}
                {options.map((opt, i) => (
                  <option
                    key={i}
                    value={typeof opt === 'string' ? opt : opt.value}
                    className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                  >
                    {typeof opt === 'string' ? opt : opt.label}
                  </option>
                ))}
              </>
            )}
          </select>
          <span
            className={cx(
              'pointer-events-none absolute inset-y-0 end-3 flex items-center',
              ORGANIC_SURFACES.textMuted
            )}
            aria-hidden="true"
          >
            <ChevronDown size={16} strokeWidth={1.5} />
          </span>
        </div>
      );
    }

    if (type === 'file') {
      return (
        <label
          className={cx(
            'flex items-center justify-between px-3.5 py-2.5 cursor-pointer border border-dashed backdrop-blur-xl transition duration-200',
            'bg-white/45 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10',
            ORGANIC_SURFACES.glassRim,
            sz.gap,
            sz.radius,
            pal.border,
            pal.ring
          )}
        >
          <div className="flex items-center gap-2.5 truncate">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 flex items-center justify-center shrink-0">
              <Upload size={15} strokeWidth={1.5} />
            </div>
            <span className={cx('text-xs sm:text-sm truncate', ORGANIC_SURFACES.textSecondary)}>
              {fileName || placeholder || 'Choose file or drag & drop...'}
            </span>
          </div>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 shrink-0">
            Browse
          </span>
          <input
            type="file"
            className="hidden"
            onChange={(e) => {
              setFileName(e.target.files?.[0]?.name || '');
              onChange && onChange(e);
            }}
            {...rest}
          />
        </label>
      );
    }

    if (type === 'color') {
      return (
        <div className="flex items-center gap-2.5">
          <input
            id={inputId}
            ref={inputRef}
            type="color"
            className={cx(
              'h-10 w-14 p-1 border backdrop-blur-xl bg-white/55 dark:bg-white/10 cursor-pointer shadow-xs',
              ORGANIC_SURFACES.glassRim,
              pal.border,
              sz.radius
            )}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            disabled={disabled}
            readOnly={readOnly}
            {...rest}
          />
          <span
            className={cx(
              FONT_MONO,
              'text-xs px-2.5 py-1.5 rounded-full border backdrop-blur-xl',
              'bg-white/50 dark:bg-white/5 border-white/70 dark:border-white/15',
              ORGANIC_SURFACES.glassRim,
              ORGANIC_SURFACES.textSecondary
            )}
          >
            {value || '#6366f1'}
          </span>
        </div>
      );
    }

    if (type === 'range') {
      return (
        <div className="w-full py-2">
          <input
            id={inputId}
            ref={inputRef}
            type="range"
            min={min ?? 0}
            max={max ?? 100}
            step={step ?? 1}
            value={value}
            onChange={onChange}
            className="w-full h-2 bg-stone-200/80 dark:bg-white/10 rounded-full appearance-none cursor-pointer accent-primary"
            {...rest}
          />
        </div>
      );
    }

    if (type === 'password') {
      return (
        <div className="relative w-full">
          <input
            id={inputId}
            ref={inputRef}
            type={showPw ? 'text' : 'password'}
            className={cx(baseField, padLeftClass, padRightClassBase(size), inputClassName)}
            placeholder={placeholder || ''}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            {...rest}
          />
          {iconInside && leadingIcon && (
            <span
              className={cx(
                'pointer-events-none absolute inset-y-0 start-3.5 flex items-center',
                ORGANIC_SURFACES.textMuted
              )}
            >
              {leadingIcon}
            </span>
          )}
          <button
            type="button"
            aria-label={showPw ? 'Hide password' : 'Show password'}
            onClick={() => setShowPw((v) => !v)}
            className={cx(
              'absolute inset-y-0 end-2 my-auto h-7 w-7 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer',
              ORGANIC_SURFACES.textMuted,
              'hover:text-primary hover:bg-primary/10'
            )}
          >
            {showPw ? <EyeOff size={15} strokeWidth={1.5} /> : <Eye size={15} strokeWidth={1.5} />}
          </button>
        </div>
      );
    }

    if (type === 'number') {
      const inc = () => {
        const curr = parseFloat(inputRef.current?.value || value || 0);
        const next = isNaN(curr) ? 0 : curr + (step || 1);
        onChange && onChange({ target: { value: String(next) } });
      };
      const dec = () => {
        const curr = parseFloat(inputRef.current?.value || value || 0);
        const next = isNaN(curr) ? 0 : curr - (step || 1);
        onChange && onChange({ target: { value: String(next) } });
      };
      const numWrapBg =
        variant === 'glass'
          ? 'glass-input'
          : cx(
              'border backdrop-blur-xl bg-white/50 dark:bg-white/5',
              pal.border,
              ORGANIC_SURFACES.glassRim
            );

      return (
        <div
          className={cx(
            'relative flex items-center w-full overflow-hidden shadow-xs transition duration-200',
            numWrapBg,
            sz.radius,
            pal.ringWithin
          )}
        >
          <button
            type="button"
            onClick={dec}
            aria-label="Decrease value"
            className={cx(
              'h-10 px-3 inline-flex items-center justify-center border-e transition-colors cursor-pointer',
              ORGANIC_SURFACES.textMuted,
              ORGANIC_SURFACES.hairline,
              'hover:text-primary hover:bg-primary/10'
            )}
          >
            <Minus size={14} strokeWidth={1.5} />
          </button>
          <input
            id={inputId}
            ref={inputRef}
            type="number"
            className={cx(
              'w-full text-center bg-transparent border-none focus:outline-none text-sm font-medium tabular-nums py-2',
              ORGANIC_SURFACES.textPrimary,
              pal.caret
            )}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            min={min}
            max={max}
            step={step}
            {...rest}
          />
          <button
            type="button"
            onClick={inc}
            aria-label="Increase value"
            className={cx(
              'h-10 px-3 inline-flex items-center justify-center border-s transition-colors cursor-pointer',
              ORGANIC_SURFACES.textMuted,
              ORGANIC_SURFACES.hairline,
              'hover:text-primary hover:bg-primary/10'
            )}
          >
            <Plus size={14} strokeWidth={1.5} />
          </button>
        </div>
      );
    }

    if (type === 'search') {
      const doClear = () => {
        if (onChange) onChange({ target: { value: '' } });
        if (inputRef.current) inputRef.current.value = '';
      };
      return (
        <div className="relative w-full">
          <input
            id={inputId}
            ref={inputRef}
            type="search"
            className={cx(
              baseField,
              padLeftClass || 'ps-10',
              clearable ? padRightClassBase(size) : '',
              inputClassName
            )}
            placeholder={placeholder || 'Search records...'}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            disabled={disabled}
            readOnly={readOnly}
            {...rest}
          />
          <span
            className={cx(
              'pointer-events-none absolute inset-y-0 start-3.5 flex items-center',
              ORGANIC_SURFACES.textMuted
            )}
            aria-hidden="true"
          >
            <Search size={16} strokeWidth={1.5} />
          </span>
          {clearable && (value || defaultValue) && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={doClear}
              className={cx(
                'absolute inset-y-0 end-2 my-auto h-6 w-6 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer',
                ORGANIC_SURFACES.textMuted,
                'hover:text-primary hover:bg-primary/10'
              )}
            >
              <X size={14} strokeWidth={1.5} />
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="relative w-full">
        <input
          id={inputId}
          ref={inputRef}
          type={type}
          className={cx(baseField, padLeftClass, padRightForTrailing, inputClassName)}
          placeholder={placeholder || ''}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          min={min}
          max={max}
          step={step}
          {...rest}
        />
        {iconInside && leadingIcon && (
          <span
            className={cx(
              'pointer-events-none absolute inset-y-0 start-3.5 flex items-center',
              isInvalid ? 'text-rose-500' : success ? 'text-emerald-500' : ORGANIC_SURFACES.textMuted
            )}
          >
            {leadingIcon}
          </span>
        )}
        {iconInside && trailingIcon && (
          <span
            className={cx(
              'pointer-events-none absolute inset-y-0 end-3.5 flex items-center',
              ORGANIC_SURFACES.textMuted
            )}
          >
            {trailingIcon}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className={cx('w-full', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className={cx('block mb-1.5 text-xs font-medium', ORGANIC_SURFACES.textSecondary)}
        >
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <div className={wrapBase}>
        {addonStart && <span className={addonCls}>{addonStart}</span>}
        <div className="flex-1 min-w-0">{renderControl()}</div>
        {addonEnd && <span className={addonCls}>{addonEnd}</span>}
      </div>
      {(helper || error) && (
        <div className="mt-1.5 text-xs">
          {error ? (
            <span className="text-rose-600 dark:text-rose-400 font-medium inline-flex items-center gap-1.5">
              <AlertCircle size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span>{typeof error === 'string' ? error : 'Invalid field input'}</span>
            </span>
          ) : (
            <span className={cx(success ? 'text-emerald-600 dark:text-emerald-400 font-medium' : ORGANIC_SURFACES.textMuted)}>
              {helper}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Input;
