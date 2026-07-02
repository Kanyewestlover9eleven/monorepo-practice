/**
 * Shell Application - MFE Host
 *
 * This is the main shell that hosts all micro-frontends:
 * - mfe-auth: Authentication module
 * - mfe-dashboard: Dashboard module
 * - mfe-inventory: Inventory management module
 * - mfe-orders: Orders management module
 * - mfe-analytics: Analytics module
 */

import React from 'react';

export const Shell: React.FC = () => {
  return (
    <div className="shell-container">
      <header>
        <h1>Monorepo MFE Shell</h1>
        <nav>
          <a href="/auth">Auth</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/inventory">Inventory</a>
          <a href="/orders">Orders</a>
          <a href="/analytics">Analytics</a>
        </nav>
      </header>
      <main>
        {/* MFE modules render here */}
      </main>
    </div>
  );
};

export default Shell;
