import React, { useState, useMemo } from 'react';
import Breadcrumb from '../components/ui/breadcrumbs';
import chartsConfig from '../mokdata/charts.json';
import { SparklineMetricCard, AreaChartCard, BarChartCard, DonutChartCard, RadarChartCard } from '../components/ui/charts';
import { toast } from '../context/toast-context';
import { useTheme } from '../context/theme-context';
import { downloadCsv } from '../utils/exportfile';
import { FiHome, FiDownload, FiActivity, FiUsers, FiClock, FiHeart } from 'react-icons/fi';

const { admissionTrends, departmentCapacity, bedDistribution, qualityMetrics } = chartsConfig;

const RANGE_PRESETS = {
  '7D': {
    census: { value: '1,218', change: '+2.4%', data: [1170, 1185, 1180, 1192, 1205, 1210, 1218] },
    er: { value: '86', change: '-6.2%', data: [98, 94, 92, 90, 88, 87, 86] },
    orUtil: { value: '88.6%', change: '+3.1%', data: [82, 84, 85, 86, 87, 88, 88.6] },
    turnaround: { value: '3.9 hrs', change: '-9.4%', data: [4.5, 4.4, 4.3, 4.2, 4.1, 4.0, 3.9] },
    areaValue: '342 Patients',
    areaBadge: '+6.4%',
    trendSlice: admissionTrends.slice(-6),
    capacityScale: 0.72,
  },
  '30D': {
    census: { value: '1,284', change: '+4.2%', data: [1120, 1150, 1140, 1180, 1210, 1190, 1240, 1220, 1260, 1284] },
    er: { value: '342', change: '-18.5%', data: [420, 395, 410, 380, 360, 370, 350, 365, 330, 342] },
    orUtil: { value: '91.4%', change: '+6.1%', data: [78, 82, 80, 85, 84, 88, 86, 89, 90, 91.4] },
    turnaround: { value: '4.2 hrs', change: '-12.3%', data: [5.8, 5.5, 5.2, 5.0, 4.8, 4.9, 4.6, 4.5, 4.3, 4.2] },
    areaValue: '1,482 Patients',
    areaBadge: '+14.8%',
    trendSlice: admissionTrends,
    capacityScale: 1,
  },
  '90D': {
    census: { value: '3,740', change: '+8.9%', data: [3150, 3240, 3310, 3420, 3490, 3560, 3610, 3680, 3740] },
    er: { value: '984', change: '-11.2%', data: [1140, 1110, 1090, 1065, 1040, 1020, 1010, 995, 984] },
    orUtil: { value: '89.7%', change: '+4.8%', data: [81, 83, 84, 85, 86, 87, 88, 89, 89.7] },
    turnaround: { value: '4.4 hrs', change: '-8.1%', data: [5.2, 5.1, 4.9, 4.8, 4.7, 4.6, 4.5, 4.4, 4.4] },
    areaValue: '4,210 Patients',
    areaBadge: '+11.3%',
    trendSlice: admissionTrends.map((d) => ({ ...d, value: Math.round(d.value * 2.75) })),
    capacityScale: 1.25,
  },
  '1Y': {
    census: { value: '14,230', change: '+16.4%', data: [10800, 11200, 11600, 12100, 12500, 12950, 13400, 13800, 14230] },
    er: { value: '4,120', change: '-14.0%', data: [4900, 4780, 4650, 4520, 4440, 4350, 4260, 4190, 4120] },
    orUtil: { value: '92.8%', change: '+7.5%', data: [80, 82, 84, 86, 87, 89, 90, 91.5, 92.8] },
    turnaround: { value: '4.1 hrs', change: '-15.2%', data: [6.0, 5.7, 5.4, 5.1, 4.8, 4.6, 4.4, 4.2, 4.1] },
    areaValue: '14,230 Patients',
    areaBadge: '+18.2%',
    trendSlice: admissionTrends.map((d) => ({ ...d, value: Math.round(d.value * 9.6) })),
    capacityScale: 1.65,
  },
};

const ChartsPage = () => {
  const { primaryColor } = useTheme();
  const [activeTimeRange, setActiveTimeRange] = useState('30D');
  const activePreset = RANGE_PRESETS[activeTimeRange] || RANGE_PRESETS['30D'];

  const scaledCapacity = useMemo(
    () =>
      departmentCapacity.map((row) => ({
        ...row,
        current: Math.round(row.current * activePreset.capacityScale),
        previous: Math.round(row.previous * activePreset.capacityScale),
      })),
    [activePreset.capacityScale]
  );

  const handleExportReport = () => {
    const headers = ['Period', 'Admissions'];
    const rows = activePreset.trendSlice.map((item) => [item.label, item.value]);
    downloadCsv(`carepulse-clinical-analytics-${activeTimeRange.toLowerCase()}.csv`, headers, rows);

    toast.success(`Clinical analytics report (${activeTimeRange}) exported to CSV.`, {
      title: 'Analytics Report Exported',
    });
  };

  return (
    <div className="p-3.5 sm:p-5 lg:p-6 space-y-4 sm:space-y-6 max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            Clinical Epidemiology &amp; Analytics Charts
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Real-time patient census, department throughput, mortality indices, and hospital velocity telemetry
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Time filter selector */}
          <div className="flex items-center p-1 rounded-xl bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/60 text-xs font-semibold">
            {['7D', '30D', '90D', '1Y'].map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setActiveTimeRange(range)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTimeRange === range
                    ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xs'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-all shadow-sm shadow-primary/25 cursor-pointer"
          >
            <FiDownload className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <FiHome className="w-3.5 h-3.5" /> },
          { label: 'Dashboards' },
          { label: 'Clinical Charts' },
        ]}
      />

      {/* Row 1: KPI Sparkline Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SparklineMetricCard
          title="Active Inpatient Census"
          value={activePreset.census.value}
          change={activePreset.census.change}
          positive={true}
          subtitle={`88.4% total bed occupancy (${activeTimeRange})`}
          color={primaryColor}
          icon={FiUsers}
          data={activePreset.census.data}
        />

        <SparklineMetricCard
          title="Emergency Admissions"
          value={activePreset.er.value}
          change={activePreset.er.change}
          positive={true}
          subtitle={`Avg triage: 9.4 minutes (${activeTimeRange})`}
          color="#06b6d4"
          icon={FiActivity}
          data={activePreset.er.data}
        />

        <SparklineMetricCard
          title="OR Suite Utilization"
          value={activePreset.orUtil.value}
          change={activePreset.orUtil.change}
          positive={true}
          subtitle={`Scheduled theater load (${activeTimeRange})`}
          color="#8b5cf6"
          icon={FiHeart}
          data={activePreset.orUtil.data}
        />

        <SparklineMetricCard
          title="Bed Turnaround Velocity"
          value={activePreset.turnaround.value}
          change={activePreset.turnaround.change}
          positive={true}
          subtitle={`Discharge to sanitize cycle (${activeTimeRange})`}
          color="#f59e0b"
          icon={FiClock}
          data={activePreset.turnaround.data}
        />
      </div>

      {/* Row 2: Inflow Trend (Area) + Bed Allocation (Donut) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 xl:col-span-8">
          <AreaChartCard
            title="Hospital Admissions & Patient Census Velocity"
            subtitle={`Inpatient admission curve with discharge tracking · Range: ${activeTimeRange}`}
            data={activePreset.trendSlice}
            dataKey="value"
            labelKey="label"
            color={primaryColor}
            value={activePreset.areaValue}
            badgeText={activePreset.areaBadge}
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <DonutChartCard
            title="Departmental Bed Occupancy"
            subtitle="Live ward distribution across specialized clinical units"
            data={bedDistribution}
            totalLabel="Active Beds"
          />
        </div>
      </div>

      {/* Row 3: Daily Inflow (Bar) + Quality Indices (Radar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 xl:col-span-8">
          <BarChartCard
            title="Weekly Clinical Inflow vs. Target Capacity"
            subtitle={`Emergency room and scheduled inpatient check-ins (${activeTimeRange})`}
            data={scaledCapacity}
            seriesKey1="current"
            seriesKey2="previous"
            seriesLabel1="Actual Inflow"
            seriesLabel2="Baseline Benchmark"
            color1={primaryColor}
            color2="#06b6d4"
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <RadarChartCard
            title="Clinical Safety & Quality Index"
            subtitle="Joint Commission and accreditation compliance scorecards"
            metrics={qualityMetrics}
            color={primaryColor}
          />
        </div>
      </div>
    </div>
  );
};

export default ChartsPage;
