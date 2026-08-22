import React, { useState } from 'react';
import { X, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { sqlEngine } from '../engine/sqlEngine';

interface CSVImporterProps {
  isOpen: boolean;
  onClose: () => void;
  onDataImported: () => void;
}

export const CSVImporter: React.FC<CSVImporterProps> = ({ isOpen, onClose, onDataImported }) => {
  const [jsonInput, setJsonInput] = useState('');
  const [targetTable, setTargetTable] = useState<'EKKO' | 'EKPO' | 'EKBE'>('EKKO');
  const [statusMsg, setStatusMsg] = useState<{ text: string; isError: boolean } | null>(null);

  if (!isOpen) return null;

  const handleImportJSON = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!Array.isArray(parsed)) {
        throw new Error('Input must be a JSON Array of objects.');
      }

      const active = sqlEngine.getActiveTables();
      let ekko = active.EKKO;
      let ekpo = active.EKPO;
      let ekbe = active.EKBE;

      if (targetTable === 'EKKO') ekko = parsed;
      if (targetTable === 'EKPO') ekpo = parsed;
      if (targetTable === 'EKBE') ekbe = parsed;

      sqlEngine.initDatabase(ekko, ekpo, ekbe);
      setStatusMsg({ text: `Successfully imported ${parsed.length} rows into SAP ${targetTable} table!`, isError: false });
      onDataImported();
      setTimeout(() => {
        setStatusMsg(null);
        onClose();
      }, 1500);
    } catch (err: any) {
      setStatusMsg({ text: `Import failed: ${err.message}`, isError: true });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Import Custom SAP Exports</h2>
              <p className="text-xs text-slate-400">Upload or paste custom JSON records into SAP database tables</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs font-mono">
          <div>
            <label className="block text-slate-300 font-semibold mb-2">Target SAP Table:</label>
            <div className="flex space-x-3">
              {(['EKKO', 'EKPO', 'EKBE'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setTargetTable(tab)}
                  className={`px-4 py-2 rounded-lg font-bold transition-all ${
                    targetTable === tab
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {tab} Table
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-2">Paste JSON Records Array:</label>
            <textarea
              rows={8}
              value={jsonInput}
              onChange={e => setJsonInput(e.target.value)}
              placeholder={`[\n  {\n    "EBELN": "4500099999",\n    "VENDOR_NAME": "Custom Vendor Ltd",\n    "NETWR": 50000\n  }\n]`}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-indigo-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
            />
          </div>

          {statusMsg && (
            <div className={`p-3 rounded-lg flex items-center space-x-2 text-xs ${
              statusMsg.isError ? 'bg-red-500/10 border border-red-500/30 text-red-400' : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
            }`}>
              {statusMsg.isError ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-between items-center text-xs">
          <span className="text-slate-400">Updates in-memory SQL database instantly</span>
          <div className="flex space-x-2">
            <button onClick={onClose} className="btn-secondary">Cancel</button>
            <button onClick={handleImportJSON} className="btn-primary">Import into {targetTable}</button>
          </div>
        </div>
      </div>
    </div>
  );
};
