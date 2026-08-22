import React from 'react';
import { HelpCircle, Sliders, CheckCircle2, RefreshCw } from 'lucide-react';
import type { AmbiguityInfo } from '../types/sap';

interface AmbiguityCardProps {
  ambiguity: AmbiguityInfo;
  onThresholdChange?: (newThreshold: number) => void;
  onSelectAlternative?: (altOption: string) => void;
}

export const AmbiguityCard: React.FC<AmbiguityCardProps> = ({
  ambiguity,
  onThresholdChange,
  onSelectAlternative,
}) => {
  const [currentThreshold, setCurrentThreshold] = React.useState<number>(
    ambiguity.userConfiguredThreshold || 1000
  );

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentThreshold(val);
    if (onThresholdChange) {
      onThresholdChange(val);
    }
  };

  return (
    <div className="ambiguity-card border border-amber-500/30 bg-amber-950/20 rounded-xl p-4 my-3 text-sm">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2 text-amber-300 font-semibold">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span>Ambiguity Resolution &amp; Assumptions Applied</span>
        </div>
        <span className="badge-pill bg-amber-500/20 text-amber-300 text-xs">
          Transparent Assumption
        </span>
      </div>

      <div className="text-slate-300 text-xs mb-3 leading-relaxed">
        The prompt contained the underspecified term <strong className="text-amber-300 font-mono">"{ambiguity.term}"</strong>. To generate a data-grounded SQL query without guessing, the following assumption was applied:
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-400 mb-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{ambiguity.assumedDefinition}</span>
        </div>
      </div>

      {ambiguity.userConfiguredThreshold !== undefined && (
        <div className="bg-slate-900/60 border border-slate-800/60 rounded-lg p-3 mb-3">
          <div className="flex items-center justify-between mb-2 text-xs">
            <span className="flex items-center text-slate-300 font-medium">
              <Sliders className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
              Adjust Variance Cutoff Threshold ($):
            </span>
            <span className="font-mono text-indigo-300 font-bold bg-indigo-500/20 px-2 py-0.5 rounded">
              ${currentThreshold.toLocaleString()}
            </span>
          </div>

          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={currentThreshold}
            onChange={handleSliderChange}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
            <span>$100 (Strict)</span>
            <span>$1,000 (Assessment Target)</span>
            <span>$5,000 (Major Only)</span>
            <span>$10,000</span>
          </div>
        </div>
      )}

      {ambiguity.alternativeOptions && ambiguity.alternativeOptions.length > 0 && (
        <div>
          <div className="text-[11px] text-slate-400 font-medium mb-1.5">
            Or re-run query using alternative financial logic:
          </div>
          <div className="flex flex-wrap gap-2">
            {ambiguity.alternativeOptions.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => onSelectAlternative && onSelectAlternative(opt)}
                className="text-xs bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 px-2.5 py-1 rounded-md transition-colors flex items-center"
              >
                <RefreshCw className="w-3 h-3 mr-1 text-amber-400" />
                <span>{opt}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
