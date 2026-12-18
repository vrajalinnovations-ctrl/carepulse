import { useState } from 'react';
import { Home, Database } from 'lucide-react';
import Pagination from '../../components/ui/pagination';
import Card from '../../components/ui/card';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const PaginationUi = () => {
  const total = 196;
  const pageSize = 10;

  const [pBasic, setPBasic] = useState(1);
  const [pOutline, setPOutline] = useState(2);
  const [pPill, setPPill] = useState(3);
  const [pSoft, setPSoft] = useState(4);
  const [pSolid, setPSolid] = useState(5);
  const [pMinimal, setPMinimal] = useState(6);
  const [pBordered, setPBordered] = useState(7);
  const [pCompact, setPCompact] = useState(8);
  const [pIcons, setPIcons] = useState(9);
  const [pSegmented, setPSegmented] = useState(10);

  const [toolPage, setToolPage] = useState(1);
  const [toolSize, setToolSize] = useState(10);
  const startIdx = (toolPage - 1) * toolSize + 1;
  const endIdx = Math.min(total, toolPage * toolSize);

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1
            className={cx(
              FONT_DISPLAY,
              'text-2xl sm:text-3xl font-medium tracking-tight leading-tight',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            Pagination controls
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Frosted glass page navigation for data tables, patient lists, and clinical records
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Pagination' },
          ]}
        />
      </div>

      {/* 01: Data Table Pagination Footer Bar */}
      <Card>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 flex items-center justify-center shrink-0">
              <Database size={18} strokeWidth={1.5} />
            </div>
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                Electronic Health Records table footer
              </h2>
              <p className={cx('text-xs mt-0.5 tabular-nums', ORGANIC_SURFACES.textMuted)}>
                Showing <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>{startIdx}</span> to{' '}
                <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>{endIdx}</span> of{' '}
                <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>{total}</span> patient entries
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className={cx('flex items-center gap-2 text-xs', ORGANIC_SURFACES.textMuted)}>
              <span>Rows per page:</span>
              <select
                value={toolSize}
                onChange={(e) => {
                  setToolSize(Number(e.target.value));
                  setToolPage(1);
                }}
                className={cx(
                  'px-3 py-1.5 rounded-xl border backdrop-blur-xl text-xs font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/25 cursor-pointer',
                  'bg-white/55 dark:bg-white/5 border-white/70 dark:border-white/15',
                  ORGANIC_SURFACES.glassRim,
                  ORGANIC_SURFACES.textPrimary
                )}
              >
                <option value={10} className="bg-white dark:bg-stone-900">10</option>
                <option value={20} className="bg-white dark:bg-stone-900">20</option>
                <option value={50} className="bg-white dark:bg-stone-900">50</option>
              </select>
            </div>

            <div className="overflow-x-auto scrollbar-none max-w-full">
              <Pagination
                total={total}
                pageSize={toolSize}
                page={toolPage}
                onChange={setToolPage}
                variant="solid"
                color="primary"
                showFirstLast
              />
            </div>
          </div>
        </div>
      </Card>

      {/* 02: Responsive Grid of Pagination Styles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Basic default</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Minimal spacing with glowing primary active indicator
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-primary/15 text-primary-700 dark:text-primary-300 border border-primary/25 shrink-0')}>
              Page {pBasic} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pBasic} onChange={setPBasic} variant="basic" color="primary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Solid fill accent</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                High-contrast bevel fill for selected active pages
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shrink-0')}>
              Page {pSolid} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pSolid} onChange={setPSolid} variant="solid" color="success" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Frosted outline</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Translucent glass cells with luminous hover borders
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-primary/15 text-primary-700 dark:text-primary-300 border border-primary/25 shrink-0')}>
              Page {pOutline} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pOutline} onChange={setPOutline} variant="outline" color="primary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Rounded pill buttons</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Full-pill capsules matching Organic Modern navigation controls
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/25 shrink-0')}>
              Page {pPill} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pPill} onChange={setPPill} variant="pill" color="teal" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Soft frosted background</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Translucent stone fills with soft tonal active state
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-white/60 dark:bg-white/10 border border-white/70 dark:border-white/15 shrink-0', ORGANIC_SURFACES.textSecondary)}>
              Page {pSoft} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pSoft} onChange={setPSoft} variant="soft" color="secondary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Minimalist underline</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Clean bottom-border indicator with lightweight footprint
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/25 shrink-0')}>
              Page {pMinimal} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pMinimal} onChange={setPMinimal} variant="minimal" color="purple" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Segmented glass group</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Unified frosted container with subtle hairline dividers
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25 shrink-0')}>
              Page {pSegmented} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pSegmented} onChange={setPSegmented} variant="segmented" color="indigo" showFirstLast />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>First & last icon controls</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                RTL-aware Lucide chevrons with fast first/last jumps
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/25 shrink-0')}>
              Page {pIcons} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pIcons} onChange={setPIcons} variant="icons" color="danger" showFirstLast />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Compact density</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                32px compact footprint suited to dense EHR tables
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 shrink-0')}>
              Page {pCompact} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pCompact} onChange={setPCompact} variant="compact" color="warning" size="sm" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Bordered cell grid</h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Framed glass cells with highlighted current page
              </p>
            </div>
            <span className={cx(FONT_MONO, 'px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25 shrink-0')}>
              Page {pBordered} of 20
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-none pt-1">
            <Pagination total={total} pageSize={pageSize} page={pBordered} onChange={setPBordered} variant="bordered" color="info" />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PaginationUi;
