import { cx, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const Footer = () => {
    return (
        <footer
            role="contentinfo"
            className={cx(
                'w-full py-4 px-6 flex items-center justify-center gap-2 text-xs border-t mt-auto transition-colors duration-200',
                ORGANIC_SURFACES.hairline,
                ORGANIC_SURFACES.textMuted
            )}
        >
            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
            <span>
                © {new Date().getFullYear()} PulseCare · Clinical Operations &amp; Hospital Management
            </span>
        </footer>
    );
};

export default Footer;
