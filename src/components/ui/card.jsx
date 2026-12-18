import { cx, ORGANIC_SURFACES } from '../../lib/ui-helpers';

export const Card = ({
    children,
    hover = false,
    padding = true,
    innerClassName = '',
    className = '',
    ...props
}) => {
    const paddingClass = padding ? (typeof padding === 'string' ? padding : 'p-5 sm:p-6') : '';
    const hasCustomBg = /(?:^|\s)(?:dark:)?bg-/.test(className);
    const hasCustomBorder = /(?:^|\s)(?:dark:)?border-(?!t-|b-|l-|r-|s-|e-|x-|y-|\d)/.test(className);

    return (
        <div
            className={cx(
                'rounded-2xl border transition-colors duration-150 ease-out',
                'focus-within:relative focus-within:z-20 has-data-open:relative has-data-open:z-30 has-data-open:overflow-visible',
                'shadow-lg shadow-stone-900/5 dark:shadow-xl dark:shadow-black/30',
                hasCustomBg
                    ? 'text-stone-900 dark:text-stone-100 backdrop-blur-2xl'
                    : ORGANIC_SURFACES.card,
                !hasCustomBorder && ORGANIC_SURFACES.hairline,
                ORGANIC_SURFACES.glassRim,
                paddingClass,
                hover &&
                    'hover:border-primary/40 dark:hover:border-primary/35 hover:bg-white/55 dark:hover:bg-white/10 hover:shadow-xl hover:shadow-stone-900/10 dark:hover:shadow-black/40',
                className
            )}
            {...props}
        >
            {innerClassName ? <div className={innerClassName}>{children}</div> : children}
        </div>
    );
};

export default Card;
