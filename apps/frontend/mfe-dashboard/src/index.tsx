/**
 * MFE Dashboard Module
 *
 * Connected Backend Services:
 * - dashboard-service: Dashboard data aggregation
 * - widgets-service: Configurable widgets
 * - notifications-service: User notifications
 */

import React from 'react';

export const DashboardModule: React.FC = () => {
  return (
    <div className="mfe-dashboard">
      <h2>Dashboard</h2>
      <div className="widgets-grid">
        <div className="widget">Sales Overview</div>
        <div className="widget">Recent Orders</div>
        <div className="widget">Inventory Alerts</div>
        <div className="widget">Notifications</div>
      </div>
    </div>
  );
};

export const WidgetConfig = () => <div>Widget Configuration</div>;
export const NotificationCenter = () => <div>Notification Center</div>;

export default DashboardModule;
