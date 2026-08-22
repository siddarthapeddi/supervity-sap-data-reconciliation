import React from 'react';
import { DollarSign, AlertTriangle, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import type { SAP_EKKO, SAP_EKBE } from '../types/sap';

interface MetricsProps {
  ekko: SAP_EKKO[];
  ekbe: SAP_EKBE[];
  onQuickQuery: (prompt: string) => void;
}

export const MetricsOverview: React.FC<MetricsProps> = ({ ekko, ekbe, onQuickQuery }) => {
  const totalPoValue = ekko.reduce((sum, item) => sum + item.NETWR, 0);
  const totalGr = ekbe.filter(b => b.VGABE === '1').reduce((sum, b) => sum + b.DMBTR, 0);
  const totalIr = ekbe.filter(b => b.VGABE === '2').reduce((sum, b) => sum + b.DMBTR, 0);

  let unmatchedVarianceTotal = 0;
  let flaggedPoCount = 0;

  ekko.forEach(po => {
    const poBe = ekbe.filter(b => b.EBELN === po.EBELN);
    const grSum = poBe.filter(b => b.VGABE === '1').reduce((sum, b) => sum + b.DMBTR, 0);
    const irSum = poBe.filter(b => b.VGABE === '2').reduce((sum, b) => sum + b.DMBTR, 0);
    const diff = Math.abs(grSum - irSum);

    if (diff > 1000) {
      unmatchedVarianceTotal += diff;
      flaggedPoCount++;
    }
  });

  return (
    <div className="metrics-grid">
      <div className="metric-card">
        <div className="metric-header">
          <span className="metric-title">Total PO Commitments</span>
          <div className="metric-icon-bg bg-indigo-500/10 text-indigo-400">
            <DollarSign className="w-4 h-4" />
          </div>
        </div>
        <div className="metric-value">${totalPoValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
        <div className="metric-subtext text-slate-400">
          Across {ekko.length} Active PO Headers (EKKO)
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-header">
          <span className="metric-title">Goods Receipts (GR)</span>
          <div className="metric-icon-bg bg-emerald-500/10 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="metric-value text-emerald-400">${totalGr.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
        <div className="metric-subtext text-emerald-400/80">
          {Math.round((totalGr / totalPoValue) * 100)}% of Total PO Value Delivered
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-header">
          <span className="metric-title">Invoice Receipts (IR)</span>
          <div className="metric-icon-bg bg-sky-500/10 text-sky-400">
            <Layers className="w-4 h-4" />
          </div>
        </div>
        <div className="metric-value text-sky-400">${totalIr.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
        <div className="metric-subtext text-sky-400/80">
          Posted Liabilities in EKBE Table
        </div>
      </div>

      <div 
        onClick={() => onQuickQuery('Which POs have unmatched receipts over $1,000?')}
        className="metric-card cursor-pointer hover:border-amber-500/50 transition-all group"
      >
        <div className="metric-header">
          <span className="metric-title text-amber-300">Unmatched Receipts (&gt;$1k)</span>
          <div className="metric-icon-bg bg-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>
        <div className="metric-value text-amber-400">
          ${unmatchedVarianceTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
        <div className="metric-subtext text-amber-300/80 flex items-center justify-between">
          <span>{flaggedPoCount} POs Flagged</span>
          <span className="underline text-xs group-hover:text-amber-200">Run Target Query &rarr;</span>
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-header">
          <span className="metric-title">Data Grounding Guarantee</span>
          <div className="metric-icon-bg bg-purple-500/10 text-purple-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="metric-value text-purple-300 text-2xl font-bold">100% ANSI SQL</div>
        <div className="metric-subtext text-purple-300/70">
          Zero LLM Hallucinations (Inspectable SQL)
        </div>
      </div>
    </div>
  );
};
