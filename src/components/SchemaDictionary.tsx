import React from 'react';
import { X, Database, Table, Key } from 'lucide-react';

interface SchemaDictionaryProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SchemaDictionary: React.FC<SchemaDictionaryProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">SAP ERP Schema Dictionary</h2>
              <p className="text-xs text-slate-400">Database Tables &amp; Field Mappings for Financial Reconciliation</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-xs font-mono">
          <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm mb-2">
              <Table className="w-4 h-4" />
              <span>EKKO (Purchasing Document Header)</span>
            </div>
            <p className="text-slate-400 font-sans text-xs mb-3">
              Stores primary header attributes for Purchase Orders including Vendor ID, currency, and total net value.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px]">
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-amber-400 font-bold flex items-center">
                  <Key className="w-3 h-3 mr-1" /> EBELN
                </span>
                <span className="text-slate-400 block text-[10px]">PO Number (PK)</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-200 font-bold">LIFNR</span>
                <span className="text-slate-400 block text-[10px]">Vendor ID</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-200 font-bold">VENDOR_NAME</span>
                <span className="text-slate-400 block text-[10px]">Vendor Name</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-200 font-bold">NETWR</span>
                <span className="text-slate-400 block text-[10px]">Total Net PO Value</span>
              </div>
            </div>
          </div>

          <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
            <div className="flex items-center space-x-2 text-sky-400 font-bold text-sm mb-2">
              <Table className="w-4 h-4" />
              <span>EKPO (Purchasing Document Line Item)</span>
            </div>
            <p className="text-slate-400 font-sans text-xs mb-3">
              Stores itemized materials, ordered quantities, unit prices, and plant locations.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px]">
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-amber-400 font-bold flex items-center">
                  <Key className="w-3 h-3 mr-1" /> EBELN + EBELP
                </span>
                <span className="text-slate-400 block text-[10px]">PO Number + Line Item</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-200 font-bold">TXZ01</span>
                <span className="text-slate-400 block text-[10px]">Material Description</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-200 font-bold">MENGE</span>
                <span className="text-slate-400 block text-[10px]">PO Ordered Quantity</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-200 font-bold">NETPR</span>
                <span className="text-slate-400 block text-[10px]">Net Unit Price</span>
              </div>
            </div>
          </div>

          <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-2">
              <Table className="w-4 h-4" />
              <span>EKBE (History per Purchasing Document - GR / IR)</span>
            </div>
            <p className="text-slate-400 font-sans text-xs mb-3">
              Tracks actual transaction posting history. Discriminates Goods Receipts (VGABE='1') vs Invoice Receipts (VGABE='2').
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px]">
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-amber-400 font-bold flex items-center">
                  <Key className="w-3 h-3 mr-1" /> EBELN + ZEIKN
                </span>
                <span className="text-slate-400 block text-[10px]">PO Number + Seq No</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-emerald-400 font-bold">VGABE</span>
                <span className="text-slate-400 block text-[10px]">1=Goods Rec, 2=Invoice Rec</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-200 font-bold">BELNR</span>
                <span className="text-slate-400 block text-[10px]">Document Reference No</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-200 font-bold">DMBTR</span>
                <span className="text-slate-400 block text-[10px]">Amount in Local Currency</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-between items-center text-xs">
          <span className="text-slate-400">Tables linked via Foreign Key <strong className="text-indigo-400 font-mono">EBELN</strong> (Purchasing Document Number)</span>
          <button onClick={onClose} className="btn-secondary">Close Dictionary</button>
        </div>
      </div>
    </div>
  );
};
