import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
  CartesianGrid
} from 'recharts';
import type { SAP_EKKO, SAP_EKBE } from '../types/sap';
import { BarChart3, PieChart as PieIcon } from 'lucide-react';

interface AnalyticsChartsProps {
  ekko: SAP_EKKO[];
  ekbe: SAP_EKBE[];
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ ekko, ekbe }) => {
  const poVarianceData = ekko.map(po => {
    const poBe = ekbe.filter(b => b.EBELN === po.EBELN);
    const gr = poBe.filter(b => b.VGABE === '1').reduce((sum, b) => sum + b.DMBTR, 0);
    const ir = poBe.filter(b => b.VGABE === '2').reduce((sum, b) => sum + b.DMBTR, 0);
    const variance = Math.abs(gr - ir);

    return {
      poNumber: po.EBELN.slice(-4),
      fullPo: po.EBELN,
      vendor: po.VENDOR_NAME,
      grAmount: gr,
      irAmount: ir,
      variance,
      isHighVariance: variance > 1000,
    };
  });

  const vendorMap: Record<string, number> = {};
  poVarianceData.forEach(item => {
    vendorMap[item.vendor] = (vendorMap[item.vendor] || 0) + item.variance;
  });

  const vendorData = Object.keys(vendorMap)
    .map(vendor => ({
      name: vendor.split(' ')[0],
      fullName: vendor,
      value: vendorMap[vendor],
    }))
    .filter(v => v.value > 0);

  const COLORS = ['#f59e0b', '#6366f1', '#ec4899', '#10b981', '#3b82f6', '#8b5cf6'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 my-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-200">
            <BarChart3 className="w-4 h-4 text-amber-400" />
            <span>Unmatched Receipt Variance by PO ($)</span>
          </div>
          <span className="text-[10px] text-amber-400 font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            &gt;$1k Cutoff
          </span>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={poVarianceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="poNumber" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} tickFormatter={val => `$${val / 1000}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Unmatched Variance']}
                labelFormatter={(label: any) => `PO #${poVarianceData.find(d => d.poNumber === label)?.fullPo}`}
              />
              <Bar dataKey="variance" radius={[4, 4, 0, 0]}>
                {poVarianceData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.isHighVariance ? '#f59e0b' : '#475569'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-200">
            <PieIcon className="w-4 h-4 text-indigo-400" />
            <span>Financial Exposure Distribution by Vendor</span>
          </div>
        </div>

        <div className="h-56 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={vendorData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
              >
                {vendorData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Exposure']}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value: string) => <span className="text-[11px] text-slate-300">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
