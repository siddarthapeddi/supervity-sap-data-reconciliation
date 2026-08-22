import React from 'react';
import { SAMPLE_QUERIES } from '../data/sapData';
import type { SampleQuery } from '../types/sap';
import { Sparkles, Terminal } from 'lucide-react';

interface SampleQueriesProps {
  onSelectQuery: (query: SampleQuery) => void;
  activeQueryId?: string;
}

export const SampleQueriesCarousel: React.FC<SampleQueriesProps> = ({
  onSelectQuery,
  activeQueryId,
}) => {
  return (
    <div className="sample-queries-section mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-semibold text-slate-200">Recommended SAP Financial Queries</h3>
          <span className="text-xs text-slate-400">(Click any scenario to translate &amp; execute)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {SAMPLE_QUERIES.map(q => {
          const isActive = activeQueryId === q.id;
          return (
            <div
              key={q.id}
              onClick={() => onSelectQuery(q)}
              className={`sample-card ${isActive ? 'sample-card-active' : ''}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                  {q.category}
                </span>
                {q.badge && (
                  <span className={`px-2 py-0.5 text-[10px] rounded font-medium ${
                    q.id === 'unmatched-over-1000' 
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse' 
                      : 'bg-indigo-500/20 text-indigo-300'
                  }`}>
                    {q.badge}
                  </span>
                )}
              </div>

              <div className="text-xs font-bold text-white mb-1.5 line-clamp-2">
                {q.title}
              </div>

              <p className="text-[11px] text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                "{q.prompt}"
              </p>

              <div className="mt-auto pt-2 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-indigo-400 font-mono">
                <span className="flex items-center">
                  <Terminal className="w-3 h-3 mr-1 text-slate-400" />
                  Run SQL Query
                </span>
                <span>&rarr;</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
