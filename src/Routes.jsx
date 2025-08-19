import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import SystemConfigurationSettings from './pages/system-configuration-settings';
import ClientProfileManagement from './pages/client-profile-management';
import ExecutiveDashboard from './pages/executive-dashboard';
import NotificationAlertCenter from './pages/notification-alert-center';
import SubscriptionAnalyticsReporting from './pages/subscription-analytics-reporting';
import ClientSubscriptionManagement from './pages/client-subscription-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ClientProfileManagement />} />
        <Route path="/system-configuration-settings" element={<SystemConfigurationSettings />} />
        <Route path="/client-profile-management" element={<ClientProfileManagement />} />
        <Route path="/executive-dashboard" element={<ExecutiveDashboard />} />
        <Route path="/notification-alert-center" element={<NotificationAlertCenter />} />
        <Route path="/subscription-analytics-reporting" element={<SubscriptionAnalyticsReporting />} />
        <Route path="/client-subscription-management" element={<ClientSubscriptionManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
