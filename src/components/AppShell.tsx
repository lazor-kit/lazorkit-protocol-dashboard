import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="appShell">
      <a className="skipLink" href="#dashboard-content">Skip to dashboard</a>
      <header className="siteHeader">
        <div className="pageWidth siteHeaderInner">
          <a className="brandHeader" href="https://www.lazorkit.com/" aria-label="LazorKit home">
            <img src="/brand/mark-dark.svg" alt="" className="brandLogo brandLogoDark" width={32} height={32} />
            <img src="/brand/mark-light.svg" alt="" className="brandLogo brandLogoLight" width={32} height={32} />
            LazorKit
          </a>
          <nav className="siteActions" aria-label="LazorKit">
            <a className="dashboardDocsLink" href="https://docs.lazorkit.com/">
              Docs <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="pageWidth dashboard" id="dashboard-content">{children}</main>
    </div>
  );
}
