import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '../components/layout/main-layout'

// Clinical Dashboard Pages
import Overview from '../pages/overview'
import Patients from '../pages/patients'
import Appointments from '../pages/appointments'
import Vitals from '../pages/vitals'
import ChartsPage from '../pages/charts'
import TablesPage from '../pages/tables'
import StaffPage from '../pages/staff'
import WardsPage from '../pages/wards'
import LabResultsPage from '../pages/lab-results'
import PharmacyPage from '../pages/pharmacy'
import EmergencyPage from '../pages/emergency'
import SettingsPage from '../pages/settings'

// Authentication Pages
import Login from '../pages/auth/login'
import Register from '../pages/auth/register'
import ForgotPassword from '../pages/auth/forgot-password'
import ResetPassword from '../pages/auth/reset-password'
import VerifyEmail from '../pages/auth/verify-email'

// Error Pages
import NotFound from '../pages/not-found'
import ServerError from '../pages/server-error'

// UI Elements Pages
import AccordionUi from '../pages/ui-elements/accordion-ui'
import AlertsUi from '../pages/ui-elements/alerts-ui'
import AvatarUi from '../pages/ui-elements/avatars-ui'
import BadgesUi from '../pages/ui-elements/badges-ui'
import BreadcrumbsUi from '../pages/ui-elements/breadcrumbs-ui'
import ButtonUi from '../pages/ui-elements/buttons-ui'
import CardUi from '../pages/ui-elements/card-ui'
import DropDownUi from '../pages/ui-elements/dropdowns-ui'
import InputUi from '../pages/ui-elements/input-ui'
import ModalsUi from '../pages/ui-elements/modals-ui'
import PaginationUi from '../pages/ui-elements/pagination-ui'
import ProgressbarsUi from '../pages/ui-elements/progress-bars-ui'
import SpinnerUi from '../pages/ui-elements/spinner-ui'
import ToasterUi from '../pages/ui-elements/toasts-ui'

// Direct Documentation Redirect Helper
const DocumentationRedirect = ({ to = '/documentation/documentation.html' }) => {
  useEffect(() => {
    window.location.replace(to)
  }, [to])
  return null
}

export const AppRoutes = () => {
  return (
      <Routes>
        {/* Technical Documentation Direct Redirects */}
        <Route path="/document" element={<DocumentationRedirect to="/documentation/documentation.html" />} />
        <Route path="/docs" element={<DocumentationRedirect to="/documentation/documentation.html" />} />
        <Route path="/documentation" element={<DocumentationRedirect to="/documentation/documentation.html" />} />
        <Route path="/showcase" element={<DocumentationRedirect to="/documentation/index.html" />} />

        {/* Standalone Authentication Pages (No Navbar, No Sidebar) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/auth" element={<Navigate to="/login" replace />} />

        {/* Standalone Error Pages (No Navbar, No Sidebar) */}
        <Route path="/404" element={<NotFound />} />
        <Route path="/500" element={<ServerError />} />

        {/* Main Clinical Layout (With Navbar and Sidebar) */}
        <Route element={<MainLayout />}>
          {/* Healthcare Dashboards */}
          <Route index element={<Overview />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/vitals" element={<Vitals />} />

          {/* Clinical Operations */}
          <Route path="/staff" element={<StaffPage />} />
          <Route path="/wards" element={<WardsPage />} />
          <Route path="/lab-results" element={<LabResultsPage />} />
          <Route path="/pharmacy" element={<PharmacyPage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/settings" element={<SettingsPage />} />

          {/* Analytics & Records */}
          <Route path="/charts" element={<ChartsPage />} />
          <Route path="/tables" element={<TablesPage />} />

          {/* UI Elements Routes */}
          <Route path="/ui-elements" element={<Navigate to="/ui-elements/accordion" replace />} />
          <Route path="/ui-elements/accordion" element={<AccordionUi />} />
          <Route path="/ui-elements/alerts" element={<AlertsUi />} />
          <Route path="/ui-elements/avatars" element={<AvatarUi />} />
          <Route path="/ui-elements/badges" element={<BadgesUi />} />
          <Route path="/ui-elements/breadcrumbs" element={<BreadcrumbsUi />} />
          <Route path="/ui-elements/buttons" element={<ButtonUi />} />
          <Route path="/ui-elements/card" element={<CardUi />} />
          <Route path="/ui-elements/dropdowns" element={<DropDownUi />} />
          <Route path="/ui-elements/input" element={<InputUi />} />
          <Route path="/ui-elements/modals" element={<ModalsUi />} />
          <Route path="/ui-elements/progressbars" element={<ProgressbarsUi />} />
          <Route path="/ui-elements/pagination" element={<PaginationUi />} />
          <Route path="/ui-elements/spinner" element={<SpinnerUi />} />
          <Route path="/ui-elements/toaster" element={<ToasterUi />} />
        </Route>

        {/* Wildcard Catch-All (No Navbar, No Sidebar) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
  )
}

export default AppRoutes
