import { useState, useId } from 'react';
import Card from './card';
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Activity,
  BarChart2,
  PieChart as PieIcon,
  ShieldCheck,
} from 'lucide-react';
import { cx, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

function getSmoothPath(points) {
  if (points.length < 2) return '';
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];
    const controlX = (current.x + next.x) / 2;
    path += ` C ${controlX} ${current.y}, ${controlX} ${next.y}, ${next.x} ${next.y}`;
  }
  return path;
}

function formatAxisValue(val) {
  if (val >= 10000) return `${(val / 1000).toFixed(1)}k`;
  if (val >= 1000) return `${(val / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(Math.round(val));
}

const ColorDot = ({ color, rounded = 'rounded-full' }) => (
  <svg
    viewBox="0 0 8 8"
    className={cx('w-2 h-2 shrink-0', rounded)}
    aria-hidden="true"
  >
    <rect width="8" height="8" rx={rounded === 'rounded-full' ? 4 : 2} fill={color} />
  </svg>
);

// ----------------------------------------------------------------------
// 1. Sparkline Metric Card (Compact KPI + Subtle Trendline)
// ----------------------------------------------------------------------
export const SparklineMetricCard = ({
  title,
  value,
  change,
  positive = true,
  subtitle,
  data = [30, 42, 38, 55, 48, 62, 58, 75, 70, 85],
  color = '#059669',
  icon: Icon = Activity,
  className = '',
}) => {
  const gradientId = useId();
  const width = 104;
  const height = 34;
  const min = data.length ? Math.min(...data) : 0;
  const max = data.length ? Math.max(...data) : 0;
  const range = max - min || 1;
  const denom = Math.max(data.length - 1, 1);

  const points = data.map((v, i) => ({
    x: (i / denom) * width,
    y: height - ((v - min) / range) * (height - 8) - 4,
  }));

  const linePath = getSmoothPath(points);
  const areaPath = points.length >= 2 ? `${linePath} L ${width} ${height} L 0 ${height} Z` : '';

  return (
    <Card
      className={cx('h-full', className)}
      innerClassName="flex flex-col justify-between gap-3 h-full"
      padding="p-4 sm:p-5"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className={cx(
            'w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 backdrop-blur-md',
            ORGANIC_SURFACES.raised,
            ORGANIC_SURFACES.hairlineStrong,
            ORGANIC_SURFACES.textSecondary
          )}
        >
          <Icon size={15} strokeWidth={1.5} />
        </div>
        <span className={cx('text-xs font-medium truncate', ORGANIC_SURFACES.textSecondary)}>
          {title}
        </span>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className={cx('text-2xl sm:text-3xl leading-none font-medium tracking-tight tabular-nums', ORGANIC_SURFACES.textPrimary)}>
            {value}
          </div>
          <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
            <span
              className={cx(
                'inline-flex items-center gap-0.5 text-xs font-medium px-2 py-0.5 rounded-full tabular-nums',
                positive
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              )}
            >
              {positive ? (
                <ArrowUpRight size={12} strokeWidth={1.75} />
              ) : (
                <ArrowDownRight size={12} strokeWidth={1.75} />
              )}
              <span>{change}</span>
            </span>
            {subtitle && (
              <span className={cx('text-xs truncate', ORGANIC_SURFACES.textMuted)} title={subtitle}>
                {subtitle}
              </span>
            )}
          </div>
        </div>

        <div className="w-20 sm:w-24 h-8 shrink-0" dir="ltr">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.22} />
                <stop offset="100%" stopColor={color} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <path d={areaPath} fill={`url(#${gradientId})`} />
            <path
              d={linePath}
              fill="none"
              stroke={color}
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {points.length > 0 && (
              <circle
                cx={points[points.length - 1].x}
                cy={points[points.length - 1].y}
                r="2.5"
                fill={color}
              />
            )}
          </svg>
        </div>
      </div>
    </Card>
  );
};

// ----------------------------------------------------------------------
// 2. Monthly Column Comparison Chart Card (Range Toggle + Highlighted Bar)
// ----------------------------------------------------------------------
export const MonthlyBarChartCard = ({
  title,
  subtitle,
  data = [],
  dataKey = 'value',
  labelKey = 'label',
  color = '#059669',
  className = '',
}) => {
  const [range, setRange] = useState('12m');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleData = range === '6m' ? data.slice(-6) : data;
  const activeIdx =
    selectedIndex !== null && selectedIndex < visibleData.length
      ? selectedIndex
      : Math.max(visibleData.length - 1, 0);

  const width = 640;
  const height = 316;
  const padLeft = 48;
  const padRight = 18;
  const padTop = 34;
  const padBottom = 30;

  const chartWidth = width - padLeft - padRight;
  const chartHeight = height - padTop - padBottom;

  const values = visibleData.map((d) => d[dataKey] ?? 0);
  const rawMax = Math.max(...values, 100);
  const maxVal = Math.ceil(rawMax / 200) * 200;

  const slotWidth = chartWidth / Math.max(visibleData.length, 1);
  const barWidth = Math.min(slotWidth * 0.54, 34);

  const activeDatum = visibleData[activeIdx];
  const activeVal = activeDatum ? activeDatum[dataKey] ?? 0 : 0;
  const activeBarH = Math.max((activeVal / maxVal) * chartHeight, 6);
  const activeCenterX = Math.min(
    Math.max(padLeft + activeIdx * slotWidth + slotWidth / 2, padLeft + 36),
    width - padRight - 36
  );
  const activeTopY = padTop + chartHeight - activeBarH;

  return (
    <Card
      className={cx('relative h-full', className)}
      innerClassName="flex flex-col justify-between gap-3 h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <h3 className={cx('text-base font-medium tracking-tight', ORGANIC_SURFACES.textPrimary)}>
            {title}
          </h3>
          {subtitle && (
            <p className={cx('text-xs mt-0.5 tabular-nums', ORGANIC_SURFACES.textMuted)}>
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={cx(
            'inline-flex items-center p-1 rounded-full border backdrop-blur-md self-start sm:self-auto shrink-0',
            ORGANIC_SURFACES.raised,
            ORGANIC_SURFACES.hairlineStrong,
            ORGANIC_SURFACES.glassRim
          )}
        >
          {[
            { id: '6m', label: '6 months' },
            { id: '12m', label: '12 months' },
          ].map((opt) => {
            const active = range === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setRange(opt.id);
                  setSelectedIndex(null);
                }}
                className={cx(
                  'px-3 py-1 rounded-full text-xs font-medium transition duration-150 cursor-pointer',
                  active
                    ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs'
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative flex-1 min-h-64 w-full flex items-center" dir="ltr">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full select-none">
          {[0, 0.25, 0.5, 0.75, 1].map((tick, i) => {
            const y = padTop + chartHeight * (1 - tick);
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  strokeDasharray="3 4"
                  className="text-stone-300/60 dark:text-white/10"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-stone-500 dark:fill-stone-400 text-xs font-mono tabular-nums"
                >
                  {formatAxisValue(maxVal * tick)}
                </text>
              </g>
            );
          })}

          {visibleData.map((d, i) => {
            const val = d[dataKey] ?? 0;
            const barH = Math.max((val / maxVal) * chartHeight, 6);
            const x = padLeft + i * slotWidth + (slotWidth - barWidth) / 2;
            const y = padTop + chartHeight - barH;
            const isActive = i === activeIdx;

            return (
              <g
                key={d[labelKey] || i}
                className="cursor-pointer"
                onMouseEnter={() => setSelectedIndex(i)}
                onClick={() => setSelectedIndex(i)}
              >
                <rect
                  x={padLeft + i * slotWidth}
                  y={padTop}
                  width={slotWidth}
                  height={chartHeight}
                  fill="transparent"
                />
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barH}
                  rx="6"
                  fill={isActive ? undefined : color}
                  fillOpacity={isActive ? 1 : 0.82}
                  className={cx(
                    'transition-opacity duration-150',
                    isActive && 'fill-stone-900 dark:fill-stone-100'
                  )}
                />
                <text
                  x={x + barWidth / 2}
                  y={padTop + chartHeight + 20}
                  textAnchor="middle"
                  className={cx(
                    'text-xs transition-colors',
                    isActive
                      ? 'fill-stone-900 dark:fill-stone-100 font-medium'
                      : 'fill-stone-500 dark:fill-stone-400 font-normal'
                  )}
                >
                  {d[labelKey]}
                </text>
              </g>
            );
          })}

          {activeDatum && (
            <g transform={`translate(${activeCenterX}, ${Math.max(activeTopY - 36, 4)})`} className="pointer-events-none">
              <rect
                x="-34"
                y="0"
                width="68"
                height="28"
                rx="8"
                className="fill-stone-900 dark:fill-stone-100"
              />
              <text
                x="0"
                y="11"
                textAnchor="middle"
                className="fill-stone-300 dark:fill-stone-600 text-xs"
              >
                {activeDatum[labelKey]}
              </text>
              <text
                x="0"
                y="23"
                textAnchor="middle"
                className="fill-white dark:fill-stone-900 text-xs font-medium tabular-nums"
              >
                {activeVal.toLocaleString()}
              </text>
            </g>
          )}
        </svg>
      </div>
    </Card>
  );
};

// ----------------------------------------------------------------------
// 3. Interactive Area Chart Card (Trends over Time)
// ----------------------------------------------------------------------
export const AreaChartCard = ({
  title,
  subtitle,
  data = [],
  dataKey = 'value',
  labelKey = 'label',
  color = '#059669',
  badgeText = '+14.8%',
  value = '1,420 Patients',
  className = '',
}) => {
  const gradientId = useId();
  const [hoverIndex, setHoverIndex] = useState(null);

  const width = 640;
  const height = 316;
  const padLeft = 50;
  const padRight = 22;
  const padTop = 34;
  const padBottom = 30;

  const chartWidth = width - padLeft - padRight;
  const chartHeight = height - padTop - padBottom;

  const values = data.map((d) => d[dataKey] ?? 0);
  const maxVal = Math.max(...values, 100);

  const points = data.map((d, i) => {
    const val = d[dataKey] ?? 0;
    const x = padLeft + (i / Math.max(data.length - 1, 1)) * chartWidth;
    const y = padTop + chartHeight - (val / maxVal) * chartHeight;
    return { x, y, data: d, val };
  });

  const linePath = getSmoothPath(points);
  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x} ${padTop + chartHeight} L ${points[0].x} ${padTop + chartHeight} Z`
    : '';

  const hoveredPoint = hoverIndex !== null ? points[hoverIndex] : null;
  const tipX = hoveredPoint
    ? Math.min(Math.max(hoveredPoint.x, padLeft + 38), width - padRight - 38)
    : 0;
  const tipY = hoveredPoint ? Math.max(hoveredPoint.y - 38, 4) : 0;

  return (
    <Card
      className={cx('relative h-full', className)}
      innerClassName="flex flex-col justify-between gap-3 h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <h3 className={cx('text-base font-medium flex items-center gap-2', ORGANIC_SURFACES.textPrimary)}>
            <TrendingUp size={16} strokeWidth={1.5} className="text-primary shrink-0" />
            <span className="truncate">{title}</span>
          </h3>
          {subtitle && (
            <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>{subtitle}</p>
          )}
        </div>

        <div className="text-start sm:text-end shrink-0">
          <div className={cx('text-lg font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>
            {value}
          </div>
          <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium tabular-nums">
            {badgeText} vs previous period
          </div>
        </div>
      </div>

      <div className="relative flex-1 min-h-64 w-full flex items-center" dir="ltr">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full select-none"
          onMouseLeave={() => setHoverIndex(null)}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.28} />
              <stop offset="90%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>

          {[0, 0.33, 0.66, 1].map((tick, i) => {
            const y = padTop + chartHeight * (1 - tick);
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  strokeDasharray="3 4"
                  className="text-stone-300/60 dark:text-white/10"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-stone-500 dark:fill-stone-400 text-xs font-mono tabular-nums"
                >
                  {formatAxisValue(maxVal * tick)}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill={`url(#${gradientId})`} />
          <path d={linePath} fill="none" stroke={color} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />

          {points.map((pt, i) => (
            <text
              key={i}
              x={pt.x}
              y={padTop + chartHeight + 20}
              textAnchor="middle"
              className="fill-stone-500 dark:fill-stone-400 text-xs font-normal"
            >
              {pt.data[labelKey]}
            </text>
          ))}

          {points.map((pt, i) => (
            <g key={i} className="cursor-pointer" onMouseEnter={() => setHoverIndex(i)}>
              <rect
                x={pt.x - chartWidth / Math.max(points.length * 2, 2)}
                y={padTop}
                width={chartWidth / Math.max(points.length, 1)}
                height={chartHeight}
                fill="transparent"
              />
              {hoverIndex === i && (
                <>
                  <line
                    x1={pt.x}
                    y1={padTop}
                    x2={pt.x}
                    y2={padTop + chartHeight}
                    stroke={color}
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    className="opacity-70"
                  />
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill={color} />
                  <circle cx={pt.x} cy={pt.y} r="2" fill="#ffffff" />
                </>
              )}
            </g>
          ))}

          {hoveredPoint && (
            <g transform={`translate(${tipX}, ${tipY})`} className="pointer-events-none">
              <rect
                x="-36"
                y="0"
                width="72"
                height="28"
                rx="8"
                className="fill-stone-900 dark:fill-stone-100"
              />
              <text
                x="0"
                y="11"
                textAnchor="middle"
                className="fill-stone-300 dark:fill-stone-600 text-xs"
              >
                {hoveredPoint.data[labelKey]}
              </text>
              <text
                x="0"
                y="23"
                textAnchor="middle"
                className="fill-white dark:fill-stone-900 text-xs font-medium tabular-nums"
              >
                {hoveredPoint.val.toLocaleString()}
              </text>
            </g>
          )}
        </svg>
      </div>
    </Card>
  );
};

// ----------------------------------------------------------------------
// 4. Paired Bar Chart Card (Department Comparisons)
// ----------------------------------------------------------------------
export const BarChartCard = ({
  title,
  subtitle,
  data = [],
  seriesKey1 = 'current',
  seriesKey2 = 'previous',
  seriesLabel1 = 'Current Inflow',
  seriesLabel2 = 'Target Capacity',
  color1 = '#059669',
  color2 = '#0284c7',
  className = '',
}) => {
  const [hoverIndex, setHoverIndex] = useState(null);

  const width = 640;
  const height = 296;
  const padLeft = 50;
  const padRight = 22;
  const padTop = 34;
  const padBottom = 30;

  const chartWidth = width - padLeft - padRight;
  const chartHeight = height - padTop - padBottom;

  const maxVal = Math.max(
    ...data.flatMap((d) => [d[seriesKey1] || 0, d[seriesKey2] || 0]),
    100
  );

  const groupWidth = chartWidth / Math.max(data.length, 1);
  const barWidth = Math.min(groupWidth * 0.3, 18);
  const gap = 4;

  const hoveredDatum = hoverIndex !== null ? data[hoverIndex] : null;
  const tipX =
    hoverIndex !== null
      ? Math.min(
          Math.max(padLeft + hoverIndex * groupWidth + groupWidth / 2, padLeft + 54),
          width - padRight - 54
        )
      : 0;

  return (
    <Card
      className={cx('relative h-full', className)}
      innerClassName="flex flex-col justify-between gap-3 h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <h3 className={cx('text-base font-medium flex items-center gap-2', ORGANIC_SURFACES.textPrimary)}>
            <BarChart2 size={16} strokeWidth={1.5} className="text-primary shrink-0" />
            <span className="truncate">{title}</span>
          </h3>
          {subtitle && (
            <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-4 text-xs font-medium shrink-0">
          <div className="flex items-center gap-1.5">
            <ColorDot color={color1} rounded="rounded-xs" />
            <span className={ORGANIC_SURFACES.textSecondary}>{seriesLabel1}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ColorDot color={color2} rounded="rounded-xs" />
            <span className={ORGANIC_SURFACES.textSecondary}>{seriesLabel2}</span>
          </div>
        </div>
      </div>

      <div className="relative flex-1 min-h-64 w-full flex items-center" dir="ltr">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full select-none"
          onMouseLeave={() => setHoverIndex(null)}
        >
          {[0, 0.33, 0.66, 1].map((tick, i) => {
            const y = padTop + chartHeight * (1 - tick);
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  strokeDasharray="3 4"
                  className="text-stone-300/60 dark:text-white/10"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-stone-500 dark:fill-stone-400 text-xs font-mono tabular-nums"
                >
                  {formatAxisValue(maxVal * tick)}
                </text>
              </g>
            );
          })}

          {data.map((d, i) => {
            const groupCenterX = padLeft + i * groupWidth + groupWidth / 2;
            const val1 = d[seriesKey1] || 0;
            const val2 = d[seriesKey2] || 0;
            const h1 = (val1 / maxVal) * chartHeight;
            const h2 = (val2 / maxVal) * chartHeight;

            const x1 = groupCenterX - barWidth - gap / 2;
            const x2 = groupCenterX + gap / 2;
            const y1 = padTop + chartHeight - h1;
            const y2 = padTop + chartHeight - h2;
            const isHover = hoverIndex === i;

            return (
              <g
                key={i}
                className="cursor-pointer transition-opacity duration-150"
                onMouseEnter={() => setHoverIndex(i)}
                opacity={hoverIndex !== null && !isHover ? 0.45 : 1}
              >
                {isHover && (
                  <rect
                    x={padLeft + i * groupWidth + 4}
                    y={padTop}
                    width={groupWidth - 8}
                    height={chartHeight}
                    fill="currentColor"
                    className="text-stone-300/35 dark:text-white/10"
                    rx="8"
                  />
                )}
                <rect x={x1} y={y1} width={barWidth} height={h1} fill={color1} rx="4" />
                <rect x={x2} y={y2} width={barWidth} height={h2} fill={color2} rx="4" />
                <text
                  x={groupCenterX}
                  y={padTop + chartHeight + 20}
                  textAnchor="middle"
                  className={cx(
                    'text-xs transition-colors',
                    isHover
                      ? 'fill-stone-900 dark:fill-stone-100 font-medium'
                      : 'fill-stone-500 dark:fill-stone-400 font-normal'
                  )}
                >
                  {d.label}
                </text>
              </g>
            );
          })}

          {hoveredDatum && (
            <g transform={`translate(${tipX}, 2)`} className="pointer-events-none">
              <rect
                x="-54"
                y="0"
                width="108"
                height="28"
                rx="8"
                className="fill-stone-900 dark:fill-stone-100"
              />
              <text
                x="0"
                y="12"
                textAnchor="middle"
                className="fill-stone-300 dark:fill-stone-600 text-xs"
              >
                {hoveredDatum.label}
              </text>
              <text
                x="0"
                y="24"
                textAnchor="middle"
                className="fill-white dark:fill-stone-900 text-xs font-medium tabular-nums"
              >
                {hoveredDatum[seriesKey1]} / {hoveredDatum[seriesKey2]}
              </text>
            </g>
          )}
        </svg>
      </div>
    </Card>
  );
};

// ----------------------------------------------------------------------
// 5. Donut & Segment Distribution Chart Card (Segmented Ring + Ranked List)
// ----------------------------------------------------------------------
export const DonutChartCard = ({
  title,
  subtitle,
  data = [],
  totalLabel = 'Total',
  actionLabel,
  onAction,
  unitSuffix = 'beds',
  className = '',
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const size = 188;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const gapPx = data.length > 1 ? 4 : 0;

  const total = data.reduce((s, d) => s + (d.value || 0), 0) || 1;

  const { list: segments } = data.reduce(
    (acc, d, i) => {
      const pct = d.value / total;
      const rawDash = pct * circumference;
      const dash = Math.max(rawDash - gapPx, 2);
      const offset = acc.accumulated * circumference;
      acc.list.push({ ...d, pct: Math.round(pct * 100), dash, offset, index: i });
      acc.accumulated += pct;
      return acc;
    },
    { accumulated: 0, list: [] }
  );

  const activeSlice = hoveredIdx !== null ? segments[hoveredIdx] : null;

  return (
    <Card
      className={cx('relative h-full', className)}
      innerClassName="flex flex-col justify-between h-full"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <h3 className={cx('text-base font-medium tracking-tight', ORGANIC_SURFACES.textPrimary)}>
            {title}
          </h3>
          {subtitle && (
            <p className={cx('text-xs mt-0.5 truncate', ORGANIC_SURFACES.textMuted)}>
              {subtitle}
            </p>
          )}
        </div>
        {actionLabel && onAction ? (
          <button
            type="button"
            onClick={onAction}
            className={cx(
              'text-xs font-medium underline-offset-4 hover:underline shrink-0 cursor-pointer',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            {actionLabel}
          </button>
        ) : (
          <PieIcon size={16} strokeWidth={1.5} className={cx('shrink-0 mt-0.5', ORGANIC_SURFACES.textMuted)} />
        )}
      </div>

      <div className="flex flex-col items-center w-full my-auto">
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full h-full transform -rotate-90 select-none"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              className="text-stone-200/70 dark:text-white/10"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            {segments.map((seg, i) => (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={seg.color}
                strokeWidth={hoveredIdx === i ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={`${seg.dash} ${circumference - seg.dash}`}
                strokeDashoffset={-seg.offset}
                strokeLinecap="butt"
                fill="transparent"
                opacity={hoveredIdx !== null && hoveredIdx !== i ? 0.55 : 1}
                className="cursor-pointer transition-opacity duration-150"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            ))}
          </svg>

          <div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4"
            dir="ltr"
          >
            <span className={cx('text-xs truncate max-w-full', ORGANIC_SURFACES.textMuted)}>
              {activeSlice ? activeSlice.name : totalLabel}
            </span>
            <span className={cx('text-xl font-medium tracking-tight tabular-nums mt-0.5', ORGANIC_SURFACES.textPrimary)}>
              {activeSlice ? activeSlice.value.toLocaleString() : total.toLocaleString()}
            </span>
            {activeSlice && (
              <span className={cx(FONT_MONO, 'text-xs tabular-nums', ORGANIC_SURFACES.textSecondary)}>
                {activeSlice.pct}%
              </span>
            )}
          </div>
        </div>

        <div className={cx('w-full pt-4 mt-4 border-t space-y-1', ORGANIC_SURFACES.hairline)}>
          {segments.map((item, i) => (
            <div
              key={i}
              className={cx(
                'flex items-center justify-between gap-2 px-2 py-1 rounded-xl cursor-pointer transition-colors duration-150 text-xs',
                hoveredIdx === i
                  ? 'bg-primary/10'
                  : 'hover:bg-white/50 dark:hover:bg-white/10'
              )}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <ColorDot color={item.color} rounded="rounded-xs" />
                <span className={cx('truncate', ORGANIC_SURFACES.textSecondary)} title={item.name}>
                  {item.name}
                </span>
              </div>
              <span className={cx('shrink-0 tabular-nums', ORGANIC_SURFACES.textMuted)}>
                {item.pct}%
              </span>
              <span
                className={cx('font-medium shrink-0 tabular-nums w-16 text-end', ORGANIC_SURFACES.textPrimary)}
                dir="ltr"
              >
                {item.value} {unitSuffix}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

// ----------------------------------------------------------------------
// 6. Radar / Spider Web Chart Card (Clinical Quality Indices)
// ----------------------------------------------------------------------
export const RadarChartCard = ({
  title,
  subtitle,
  metrics = [
    { label: 'Patient Safety', value: 94 },
    { label: 'Infection Control', value: 88 },
    { label: 'Bed Turnover', value: 76 },
    { label: 'Med Accuracy', value: 98 },
    { label: 'Nurse Ratio', value: 85 },
  ],
  color = '#059669',
  className = '',
}) => {
  const vbWidth = 380;
  const vbHeight = 264;
  const cxPos = vbWidth / 2;
  const cyPos = 136;
  const radius = 66;
  const totalAxes = Math.max(metrics.length, 1);

  const getCoordinates = (index, valPercent) => {
    const angle = (Math.PI * 2 * index) / totalAxes - Math.PI / 2;
    const r = radius * (valPercent / 100);
    return {
      x: cxPos + r * Math.cos(angle),
      y: cyPos + r * Math.sin(angle),
      cos: Math.cos(angle),
      sin: Math.sin(angle),
    };
  };

  const points = metrics.map((m, i) => getCoordinates(i, m.value));
  const polygonPath = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <Card
      className={cx('relative h-full', className)}
      innerClassName="flex flex-col justify-between h-full"
    >
      <div className="mb-2">
        <h3 className={cx('text-base font-medium flex items-center gap-2', ORGANIC_SURFACES.textPrimary)}>
          <ShieldCheck size={16} strokeWidth={1.5} className="text-primary shrink-0" />
          <span className="truncate">{title}</span>
        </h3>
        {subtitle && (
          <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>{subtitle}</p>
        )}
      </div>

      <div className="w-full flex items-center justify-center my-auto" dir="ltr">
        <svg viewBox={`0 0 ${vbWidth} ${vbHeight}`} className="w-full h-auto max-h-64 select-none">
          {[0.25, 0.5, 0.75, 1].map((pct, idx) => {
            const ringPts = Array.from({ length: totalAxes }).map((_, i) =>
              getCoordinates(i, pct * 100)
            );
            return (
              <polygon
                key={idx}
                points={ringPts.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="text-stone-300/70 dark:text-white/10"
              />
            );
          })}

          {Array.from({ length: totalAxes }).map((_, i) => {
            const outer = getCoordinates(i, 100);
            return (
              <line
                key={i}
                x1={cxPos}
                y1={cyPos}
                x2={outer.x}
                y2={outer.y}
                stroke="currentColor"
                strokeWidth="1"
                className="text-stone-300/70 dark:text-white/10"
              />
            );
          })}

          <polygon
            points={polygonPath}
            fill={color}
            fillOpacity="0.22"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {metrics.map((m, i) => {
            const pt = points[i];
            const labelCoord = getCoordinates(i, 120);
            const anchor =
              labelCoord.cos > 0.25
                ? 'start'
                : labelCoord.cos < -0.25
                  ? 'end'
                  : 'middle';
            const labelY =
              labelCoord.sin < -0.7
                ? labelCoord.y - 10
                : labelCoord.sin > 0.7
                  ? labelCoord.y + 6
                  : labelCoord.y - 4;

            return (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="3.5" fill={color} stroke="#ffffff" strokeWidth="1.5" />
                <text
                  x={labelCoord.x}
                  y={labelY}
                  textAnchor={anchor}
                  className="fill-stone-600 dark:fill-stone-300 text-xs font-medium"
                >
                  <tspan x={labelCoord.x} dy="0">{m.label}</tspan>
                  <tspan
                    x={labelCoord.x}
                    dy="13"
                    className="fill-stone-900 dark:fill-stone-100 font-mono tabular-nums"
                  >
                    {m.value}%
                  </tspan>
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </Card>
  );
};
