import React from 'react';
import { X, Video, Clock, AlertTriangle, Play } from 'lucide-react';

interface DemoGuideProps {
  isOpen: boolean;
  onClose: () => void;
  onRunTargetQuery: () => void;
}

export const DemoGuideModal: React.FC<DemoGuideProps> = ({ isOpen, onClose, onRunTargetQuery }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-amber-950/20">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">5-Minute Assessment Video Script</h2>
              <p className="text-xs text-amber-300/80">Tailored Walkthrough Guide for Supervity Technical Screening Video Submission</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300 leading-relaxed">
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-indigo-400 font-bold text-sm flex items-center">
                <Clock className="w-4 h-4 mr-1.5" /> Step 1: Tech Stack &amp; Architecture (≈ 2 Mins)
              </span>
              <span className="badge-pill bg-indigo-500/20 text-indigo-300 text-[10px]">Minute 0:00 - 2:00</span>
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-slate-300">
              <li><strong>Frontend Framework</strong>: React 18 + Vite + TypeScript for instant client-side execution.</li>
              <li><strong>In-Memory SAP SQL Database</strong>: AlaSQL engine loading SAP standard tables (<code>EKKO</code> PO Header, <code>EKPO</code> PO Item, <code>EKBE</code> PO History).</li>
              <li><strong>Text-to-SQL Translator</strong>: Converts natural language prompts into ANSI SQL with transparent execution timing and step-by-step reasoning steps.</li>
              <li><strong>Zero Hallucination Guarantee</strong>: Every natural language response is strictly grounded in raw SQL execution output.</li>
            </ul>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-emerald-400 font-bold text-sm flex items-center">
                <Play className="w-4 h-4 mr-1.5" /> Step 2: Live Walkthrough &amp; Target Query (≈ 2 Mins)
              </span>
              <span className="badge-pill bg-emerald-500/20 text-emerald-300 text-[10px]">Minute 2:00 - 4:00</span>
            </div>
            <p className="mb-2">Click below to automatically trigger the assessment target question:</p>
            <button
              onClick={() => {
                onRunTargetQuery();
                onClose();
              }}
              className="btn-primary bg-amber-600 hover:bg-amber-500 text-white font-bold w-full mb-3 py-2 flex items-center justify-center space-x-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Execute Target Query: "Which POs have unmatched receipts over $1,000?"</span>
            </button>
            <ul className="space-y-1.5 list-disc list-inside text-slate-300">
              <li>Show the generated SQL query block (<code>LEFT JOIN</code> on <code>EKBE</code> grouped by <code>EBELN</code>).</li>
              <li>Highlight the grounded row table showing PO <code>#4500010101</code> with $12,500 variance.</li>
              <li>Demonstrate the <strong>Ambiguity Resolution Slider</strong> by moving cutoff from $1,000 to $500.</li>
              <li>Show CSV Export and Analytics Chart visualizations.</li>
            </ul>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-amber-400 font-bold text-sm flex items-center">
                <AlertTriangle className="w-4 h-4 mr-1.5" /> Step 3: Design Trade-off Made &amp; Rationale (≈ 1 Min)
              </span>
              <span className="badge-pill bg-amber-500/20 text-amber-300 text-[10px]">Minute 4:00 - 5:00</span>
            </div>
            <div className="bg-amber-950/30 border border-amber-500/30 p-3 rounded-lg text-amber-200">
              <strong>Tradeoff</strong>: Chose <i>Deterministic SQL Query Engine Translation</i> over <i>Direct Black-Box LLM Output Generation</i>.<br />
              <strong>Why</strong>: Enterprise SAP financial audits require 100% verifiability, inspectable SQL code, and exact zero-hallucination compliance. If an auditor asks why a $12,500 variance was flagged, the platform displays the exact ANSI SQL query and raw database rows.
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-between items-center text-xs">
          <span className="text-slate-400">Ready for screen recording</span>
          <button onClick={onClose} className="btn-secondary">Close Guide</button>
        </div>
      </div>
    </div>
  );
};
