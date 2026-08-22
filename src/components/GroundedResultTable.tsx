import React, { useState } from 'react';
import { Download, Search, ChevronUp, ChevronDown, Copy, Check, Table, Clock } from 'lucide-react';
import type { QueryResult } from '../types/sap';

interface ResultTableProps {
  queryResult: QueryResult;
}

export const GroundedResultTable: React.FC<ResultTableProps> = ({ queryResult }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [copied, setCopied] = useState(false);

  if (!queryResult.success || queryResult.data.length === 0) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-center text-slate-400 text-sm">
        <Table className="w-8 h-8 text-slate-600 mx-auto mb-2" />
        <div>No matching data rows returned for this query.</div>
      </div>
    );
  }

  const { data, columns, executionTimeMs, rowCount } = queryResult;

  const filteredData = data.filter(row =>
    Object.values(row).some(val =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0;
    const aVal = a[sortColumn];
    const bVal = b[sortColumn];

    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    }
    return sortDirection === 'asc'
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const handleSort = (col: string) => {
    if (sortColumn === col) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(col);
      setSortDirection('asc');
    }
  };

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [columns.join(','), ...sortedData.map(row => columns.map(c => `"${row[c] ?? ''}"`).join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sap_reconciliation_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(sortedData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="result-table-container bg-slate-900 border border-slate-800 rounded-xl overflow-hidden my-4 shadow-xl">
      <div className="flex flex-wrap items-center justify-between p-3.5 border-b border-slate-800 bg-slate-950/60 gap-2">
        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center text-emerald-400 font-semibold font-mono bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
            <Check className="w-3.5 h-3.5 mr-1" />
            <span>{rowCount} Grounded Row{rowCount > 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center text-slate-400 font-mono">
            <Clock className="w-3.5 h-3.5 mr-1 text-slate-500" />
            <span>{executionTimeMs} ms</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search table rows..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-slate-900 border border-slate-700/80 rounded-md pl-8 pr-3 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-44"
            />
          </div>

          <button
            onClick={handleCopyJSON}
            className="btn-icon-text text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700 transition-colors"
            title="Copy as JSON"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="btn-icon-text text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 py-1 rounded-md transition-colors"
          >
            <Download className="w-3.5 h-3.5 mr-1" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto max-h-96">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-950/80 sticky top-0 border-b border-slate-800 text-slate-300 font-mono">
            <tr>
              {columns.map(col => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="px-4 py-2.5 hover:bg-slate-800/80 cursor-pointer select-none transition-colors"
                >
                  <div className="flex items-center space-x-1">
                    <span>{col}</span>
                    {sortColumn === col && (
                      sortDirection === 'asc' ? (
                        <ChevronUp className="w-3.5 h-3.5 text-indigo-400" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-indigo-400" />
                      )
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {sortedData.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                {columns.map(col => {
                  const val = row[col];
                  const isCurrency = col.toLowerCase().includes('amount') || col.toLowerCase().includes('value') || col.toLowerCase().includes('variance');
                  const isNumber = typeof val === 'number';
                  const isHighlightVariance = col === 'Unmatched_Variance' && Number(val) > 1000;

                  return (
                    <td
                      key={col}
                      className={`px-4 py-2 whitespace-nowrap text-slate-300 ${
                        isHighlightVariance ? 'text-amber-400 font-bold bg-amber-500/10' : ''
                      }`}
                    >
                      {isNumber
                        ? isCurrency
                          ? `$${val.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
                          : val.toLocaleString()
                        : String(val ?? '')}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
