import {
    HeartPulse,
    Users,
    Calendar,
    Activity,
    Stethoscope,
    Bed,
    FlaskConical,
    Pill,
    Ambulance,
    Sliders,
    KeyRound,
    AlertCircle,
    Layers,
    BarChart3,
    Table2,
    BookOpen,
} from 'lucide-react';

const ICON_PROPS = { size: 16, strokeWidth: 1.5 };

export const menuItems = [
    { section: 'Dashboards & clinical', title: 'Dashboards & clinical' },
    { title: 'Clinical overview', icon: <HeartPulse {...ICON_PROPS} />, path: '/' },
    { title: 'Patient directory', icon: <Users {...ICON_PROPS} />, path: '/patients' },
    { title: 'Appointments', icon: <Calendar {...ICON_PROPS} />, path: '/appointments' },
    { title: 'Vitals & telemetry', icon: <Activity {...ICON_PROPS} />, path: '/vitals' },

    { section: 'Hospital operations', title: 'Hospital operations' },
    { title: 'Physicians & staff', icon: <Stethoscope {...ICON_PROPS} />, path: '/staff' },
    { title: 'Wards & beds', icon: <Bed {...ICON_PROPS} />, path: '/wards' },
    { title: 'Lab diagnostics', icon: <FlaskConical {...ICON_PROPS} />, path: '/lab-results' },
    { title: 'Pharmacy & meds', icon: <Pill {...ICON_PROPS} />, path: '/pharmacy' },
    { title: 'Emergency & triage', icon: <Ambulance {...ICON_PROPS} />, path: '/emergency', badge: 'Live' },
    { title: 'Facility settings', icon: <Sliders {...ICON_PROPS} />, path: '/settings' },

    { section: 'Analytics & records', title: 'Analytics & records' },
    { title: 'Clinical charts', icon: <BarChart3 {...ICON_PROPS} />, path: '/charts' },
    { title: 'Records table', icon: <Table2 {...ICON_PROPS} />, path: '/tables' },

    { section: 'UI components', title: 'UI components' },
    {
        title: 'UI elements',
        icon: <Layers {...ICON_PROPS} />,
        submenu: [
            { title: 'Accordion', path: '/ui-elements/accordion' },
            { title: 'Alerts', path: '/ui-elements/alerts' },
            { title: 'Avatars', path: '/ui-elements/avatars' },
            { title: 'Badges', path: '/ui-elements/badges' },
            { title: 'Buttons', path: '/ui-elements/buttons' },
            { title: 'Breadcrumbs', path: '/ui-elements/breadcrumbs' },
            { title: 'Card', path: '/ui-elements/card' },
            { title: 'Dropdowns', path: '/ui-elements/dropdowns' },
            { title: 'Input', path: '/ui-elements/input' },
            { title: 'Modals', path: '/ui-elements/modals' },
            { title: 'Progress bars', path: '/ui-elements/progressbars' },
            { title: 'Pagination', path: '/ui-elements/pagination' },
            { title: 'Spinner', path: '/ui-elements/spinner' },
            { title: 'Toasts', path: '/ui-elements/toaster' },
        ],
    },

    { section: 'Authentication & pages', title: 'Authentication & pages' },
    {
        title: 'Authentication',
        icon: <KeyRound {...ICON_PROPS} />,
        submenu: [
            { title: 'Login', path: '/login' },
            { title: 'Register', path: '/register' },
            { title: 'Forgot password', path: '/forgot-password' },
            { title: 'Reset password', path: '/reset-password' },
            { title: 'Verify email', path: '/verify-email' },
        ],
    },
    {
        title: 'Error pages',
        icon: <AlertCircle {...ICON_PROPS} />,
        submenu: [
            { title: '404 Not found', path: '/404' },
            { title: '500 Server error', path: '/500' },
        ],
    },

    { section: 'Documentation & help', title: 'Documentation & help' },
    { title: 'Documentation', icon: <BookOpen {...ICON_PROPS} />, path: 'documentation/index.html#dashboards', external: true, badge: 'v1.0' },
];
