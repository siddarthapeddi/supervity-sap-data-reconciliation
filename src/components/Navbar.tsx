import React from 'react';
import { Database, FileSpreadsheet, BookOpen, Video, RefreshCw } from 'lucide-react';

interface NavbarProps {
  onOpenSchema: () => void;
  onOpenCSVImport: () => void;
  onOpenDemoGuide: () => void;
  onResetData: () => void;
  rowCount: { ekko: number; ekpo: number; ekbe: number };
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSchema,
  onOpenCSVImport,
  onOpenDemoGuide,
  onResetData,
  rowCount
}) => {
  return (
    <header className="navbar-container">
      <div className="navbar-left">
        <div className="brand-logo-badge">
          <div className="logo-icon-box">
            <Database className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <div className="brand-title">
              SUPERVITY <span className="text-indigo-400 font-semibold">SAP Copilot</span>
            </div>
            <div className="brand-subtitle">Data Reconciliation &amp; Text-to-SQL Assistant</div>
          </div>
        </div>

        <div className="db-status-pill">
          <span className="pulse-dot"></span>
          <span>SAP DB Active</span>
          <span className="divider">|</span>
          <span className="text-xs text-slate-400 font-mono">
            EKKO:{rowCount.ekko} • EKPO:{rowCount.ekpo} • EKBE:{rowCount.ekbe}
          </span>
        </div>
      </div>

      <div className="navbar-right">
        <button 
          onClick={onOpenDemoGuide}
          className="btn-secondary text-amber-400 border-amber-500/30 hover:bg-amber-500/10"
          title="Open 5-Minute Video Recording Guide"
        >
          <Video className="w-4 h-4 mr-1.5" />
          <span>Demo Video Script</span>
          <span className="badge-pill bg-amber-500/20 text-amber-300 text-[10px] ml-1">5 Min</span>
        </button>

        <button 
          onClick={onOpenSchema}
          className="btn-secondary"
          title="View SAP EKKO / EKPO / EKBE Table Dictionary"
        >
          <BookOpen className="w-4 h-4 mr-1.5 text-sky-400" />
          <span>SAP Schema</span>
        </button>

        <button 
          onClick={onOpenCSVImport}
          className="btn-secondary"
          title="Import Custom SAP CSV Table Exports"
        >
          <FileSpreadsheet className="w-4 h-4 mr-1.5 text-emerald-400" />
          <span>Import CSV</span>
        </button>

        <button 
          onClick={onResetData}
          className="btn-icon"
          title="Reset to Enterprise Baseline Mock Dataset"
        >
          <RefreshCw className="w-4 h-4 text-slate-400 hover:text-white transition-colors" />
        </button>
      </div>
    </header>
  );
};
