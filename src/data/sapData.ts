import type { SAP_EKKO, SAP_EKPO, SAP_EKBE, SampleQuery } from '../types/sap';

export const MOCK_EKKO: SAP_EKKO[] = [
  {
    EBELN: '4500010101',
    BUKRS: '1000',
    BSTYP: 'F',
    BSART: 'NB',
    LIFNR: 'VEND-8801',
    VENDOR_NAME: 'Acme Industrial Systems',
    BEDAT: '2026-07-10',
    EKORG: '1000',
    EKGRP: '001',
    WAERS: 'USD',
    NETWR: 12500.00,
  },
  {
    EBELN: '4500010102',
    BUKRS: '1000',
    BSTYP: 'F',
    BSART: 'NB',
    LIFNR: 'VEND-8802',
    VENDOR_NAME: 'TechCorp Solutions',
    BEDAT: '2026-07-12',
    EKORG: '1000',
    EKGRP: '002',
    WAERS: 'USD',
    NETWR: 45000.00,
  },
  {
    EBELN: '4500010103',
    BUKRS: '1000',
    BSTYP: 'F',
    BSART: 'NB',
    LIFNR: 'VEND-8803',
    VENDOR_NAME: 'Global Logistics Corp',
    BEDAT: '2026-07-15',
    EKORG: '2000',
    EKGRP: '001',
    WAERS: 'USD',
    NETWR: 8400.00,
  },
  {
    EBELN: '4500010104',
    BUKRS: '1000',
    BSTYP: 'F',
    BSART: 'NB',
    LIFNR: 'VEND-8804',
    VENDOR_NAME: 'Nexus Cloud Systems',
    BEDAT: '2026-07-18',
    EKORG: '1000',
    EKGRP: '003',
    WAERS: 'USD',
    NETWR: 18000.00,
  },
  {
    EBELN: '4500010105',
    BUKRS: '1000',
    BSTYP: 'F',
    BSART: 'NB',
    LIFNR: 'VEND-8805',
    VENDOR_NAME: 'Vanguard Manufacturing',
    BEDAT: '2026-07-20',
    EKORG: '2000',
    EKGRP: '002',
    WAERS: 'USD',
    NETWR: 62000.00,
  },
  {
    EBELN: '4500010106',
    BUKRS: '1000',
    BSTYP: 'F',
    BSART: 'NB',
    LIFNR: 'VEND-8806',
    VENDOR_NAME: 'Apex Electronics',
    BEDAT: '2026-07-22',
    EKORG: '1000',
    EKGRP: '001',
    WAERS: 'USD',
    NETWR: 3200.00,
  },
  {
    EBELN: '4500010107',
    BUKRS: '1000',
    BSTYP: 'F',
    BSART: 'NB',
    LIFNR: 'VEND-8807',
    VENDOR_NAME: 'BioTech Lab Supplies',
    BEDAT: '2026-07-25',
    EKORG: '1000',
    EKGRP: '004',
    WAERS: 'USD',
    NETWR: 950.00,
  },
  {
    EBELN: '4500010108',
    BUKRS: '1000',
    BSTYP: 'F',
    BSART: 'NB',
    LIFNR: 'VEND-8808',
    VENDOR_NAME: 'Synergy Freight & Logistics',
    BEDAT: '2026-08-01',
    EKORG: '2000',
    EKGRP: '003',
    WAERS: 'USD',
    NETWR: 28500.00,
  },
];

export const MOCK_EKPO: SAP_EKPO[] = [
  {
    EBELN: '4500010101',
    EBELP: 10,
    MATNR: 'MAT-1001',
    TXZ01: 'Heavy Duty Pressure Hydraulic Valve A1',
    MENGE: 100,
    MEINS: 'EA',
    NETPR: 125.00,
    PEINH: 1,
    NETWR: 12500.00,
    WERKS: '1001',
    LGORT: '0001',
  },
  {
    EBELN: '4500010102',
    EBELP: 10,
    MATNR: 'MAT-2005',
    TXZ01: 'Enterprise Server Rack Enclosure 42U',
    MENGE: 50,
    MEINS: 'EA',
    NETPR: 600.00,
    PEINH: 1,
    NETWR: 30000.00,
    WERKS: '1001',
    LGORT: '0002',
  },
  {
    EBELN: '4500010102',
    EBELP: 20,
    MATNR: 'MAT-2008',
    TXZ01: 'Fiber Optic Transceiver Module 10Gbps',
    MENGE: 25,
    MEINS: 'EA',
    NETPR: 600.00,
    PEINH: 1,
    NETWR: 15000.00,
    WERKS: '1001',
    LGORT: '0002',
  },
  {
    EBELN: '4500010103',
    EBELP: 10,
    MATNR: 'MAT-3012',
    TXZ01: 'Pallet Container Storage Crate HD',
    MENGE: 70,
    MEINS: 'EA',
    NETPR: 120.00,
    PEINH: 1,
    NETWR: 8400.00,
    WERKS: '2001',
    LGORT: '0001',
  },
  {
    EBELN: '4500010104',
    EBELP: 10,
    MATNR: 'MAT-4099',
    TXZ01: 'Enterprise Network Gateway Appliance',
    MENGE: 10,
    MEINS: 'EA',
    NETPR: 1800.00,
    PEINH: 1,
    NETWR: 18000.00,
    WERKS: '1001',
    LGORT: '0003',
  },
  {
    EBELN: '4500010105',
    EBELP: 10,
    MATNR: 'MAT-5020',
    TXZ01: 'CNC Machined Precision Alloy Rods',
    MENGE: 200,
    MEINS: 'EA',
    NETPR: 310.00,
    PEINH: 1,
    NETWR: 62000.00,
    WERKS: '2001',
    LGORT: '0002',
  },
  {
    EBELN: '4500010106',
    EBELP: 10,
    MATNR: 'MAT-6003',
    TXZ01: 'Microcontroller Circuit Board v4.2',
    MENGE: 16,
    MEINS: 'EA',
    NETPR: 200.00,
    PEINH: 1,
    NETWR: 3200.00,
    WERKS: '1001',
    LGORT: '0001',
  },
  {
    EBELN: '4500010107',
    EBELP: 10,
    MATNR: 'MAT-7001',
    TXZ01: 'Sterile Laboratory Reagent Grade B',
    MENGE: 10,
    MEINS: 'L',
    NETPR: 95.00,
    PEINH: 1,
    NETWR: 950.00,
    WERKS: '1001',
    LGORT: '0004',
  },
  {
    EBELN: '4500010108',
    EBELP: 10,
    MATNR: 'MAT-8088',
    TXZ01: 'Intermodal Freight Shipping Container 40ft',
    MENGE: 3,
    MEINS: 'EA',
    NETPR: 9500.00,
    PEINH: 1,
    NETWR: 28500.00,
    WERKS: '2001',
    LGORT: '0001',
  },
];

export const MOCK_EKBE: SAP_EKBE[] = [
  {
    EBELN: '4500010101',
    EBELP: 10,
    ZEIKN: 1,
    VGABE: '1',
    BELNR: '5000000101',
    BUDAT: '2026-07-14',
    MENGE: 100,
    DMBTR: 12500.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'MAT-GR-5000101',
  },
  {
    EBELN: '4500010102',
    EBELP: 10,
    ZEIKN: 1,
    VGABE: '1',
    BELNR: '5000000102',
    BUDAT: '2026-07-15',
    MENGE: 50,
    DMBTR: 30000.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'MAT-GR-5000102A',
  },
  {
    EBELN: '4500010102',
    EBELP: 10,
    ZEIKN: 2,
    VGABE: '2',
    BELNR: '5100000102',
    BUDAT: '2026-07-18',
    MENGE: 50,
    DMBTR: 30000.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'INV-5100102A',
  },
  {
    EBELN: '4500010102',
    EBELP: 20,
    ZEIKN: 1,
    VGABE: '1',
    BELNR: '5000000103',
    BUDAT: '2026-07-16',
    MENGE: 25,
    DMBTR: 15000.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'MAT-GR-5000102B',
  },
  {
    EBELN: '4500010102',
    EBELP: 20,
    ZEIKN: 2,
    VGABE: '2',
    BELNR: '5100000103',
    BUDAT: '2026-07-20',
    MENGE: 20,
    DMBTR: 11500.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'INV-5100102B (Partial)',
  },
  {
    EBELN: '4500010103',
    EBELP: 10,
    ZEIKN: 1,
    VGABE: '1',
    BELNR: '5000000104',
    BUDAT: '2026-07-19',
    MENGE: 70,
    DMBTR: 8400.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'MAT-GR-5000103',
  },
  {
    EBELN: '4500010103',
    EBELP: 10,
    ZEIKN: 2,
    VGABE: '2',
    BELNR: '5100000104',
    BUDAT: '2026-07-22',
    MENGE: 70,
    DMBTR: 10150.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'INV-5100103 ($145/unit)',
  },
  {
    EBELN: '4500010104',
    EBELP: 10,
    ZEIKN: 1,
    VGABE: '1',
    BELNR: '5000000105',
    BUDAT: '2026-07-21',
    MENGE: 10,
    DMBTR: 18000.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'MAT-GR-5000104',
  },
  {
    EBELN: '4500010104',
    EBELP: 10,
    ZEIKN: 2,
    VGABE: '2',
    BELNR: '5100000105',
    BUDAT: '2026-07-24',
    MENGE: 10,
    DMBTR: 18000.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'INV-5100104',
  },
  {
    EBELN: '4500010105',
    EBELP: 10,
    ZEIKN: 1,
    VGABE: '1',
    BELNR: '5000000106',
    BUDAT: '2026-07-24',
    MENGE: 200,
    DMBTR: 62000.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'MAT-GR-5000105',
  },
  {
    EBELN: '4500010105',
    EBELP: 10,
    ZEIKN: 2,
    VGABE: '2',
    BELNR: '5100000106',
    BUDAT: '2026-07-28',
    MENGE: 174,
    DMBTR: 54000.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'INV-5100105',
  },
  {
    EBELN: '4500010106',
    EBELP: 10,
    ZEIKN: 1,
    VGABE: '1',
    BELNR: '5000000107',
    BUDAT: '2026-07-26',
    MENGE: 16,
    DMBTR: 3200.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'MAT-GR-5000106',
  },
  {
    EBELN: '4500010106',
    EBELP: 10,
    ZEIKN: 2,
    VGABE: '2',
    BELNR: '5100000107',
    BUDAT: '2026-07-30',
    MENGE: 10,
    DMBTR: 2000.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'INV-5100106',
  },
  {
    EBELN: '4500010107',
    EBELP: 10,
    ZEIKN: 1,
    VGABE: '1',
    BELNR: '5000000108',
    BUDAT: '2026-07-28',
    MENGE: 10,
    DMBTR: 950.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'MAT-GR-5000107',
  },
  {
    EBELN: '4500010107',
    EBELP: 10,
    ZEIKN: 2,
    VGABE: '2',
    BELNR: '5100000108',
    BUDAT: '2026-08-02',
    MENGE: 5,
    DMBTR: 450.00,
    WAERS: 'USD',
    SHKZG: 'S',
    BEZWE: 'INV-5100107',
  },
];

export const SAMPLE_QUERIES: SampleQuery[] = [
  {
    id: 'unmatched-over-1000',
    category: 'Reconciliation',
    title: 'Unmatched Receipts Over $1,000',
    prompt: 'Which POs have unmatched receipts over $1,000?',
    description: 'Calculates absolute variance between total Goods Receipts (GR) and Invoice Receipts (IR) per PO header, filtering for delta > $1,000.',
    badge: 'Assessment Target',
    sql: `SELECT 
  ekko.EBELN AS PO_Number,
  ekko.VENDOR_NAME AS Vendor_Name,
  ekko.NETWR AS PO_Net_Value,
  COALESCE(gr.total_gr_amount, 0) AS Total_GR_Amount,
  COALESCE(ir.total_ir_amount, 0) AS Total_IR_Amount,
  ABS(COALESCE(gr.total_gr_amount, 0) - COALESCE(ir.total_ir_amount, 0)) AS Unmatched_Variance
FROM EKKO ekko
LEFT JOIN (
  SELECT EBELN, SUM(DMBTR) AS total_gr_amount
  FROM EKBE
  WHERE VGABE = '1'
  GROUP BY EBELN
) gr ON ekko.EBELN = gr.EBELN
LEFT JOIN (
  SELECT EBELN, SUM(DMBTR) AS total_ir_amount
  FROM EKBE
  WHERE VGABE = '2'
  GROUP BY EBELN
) ir ON ekko.EBELN = ir.EBELN
WHERE ABS(COALESCE(gr.total_gr_amount, 0) - COALESCE(ir.total_ir_amount, 0)) > 1000
ORDER BY Unmatched_Variance DESC;`,
    ambiguity: {
      isAmbiguous: true,
      term: 'unmatched receipts',
      assumedDefinition: 'Abs(Total Goods Receipt Amount - Total Invoice Receipt Amount) > $1,000',
      alternativeOptions: [
        'GR Quantity > IR Quantity',
        'GR recorded but zero IR posted',
        'Invoice Price Delta % > 5%'
      ],
      userConfiguredThreshold: 1000
    }
  },
  {
    id: 'gr-ir-qty-mismatch',
    category: 'GR/IR Variance',
    title: 'Goods Receipt vs Invoice Receipt Quantity Mismatch',
    prompt: 'List all PO line items where Goods Receipt quantity differs from Invoice Receipt quantity',
    description: 'Finds item level physical inventory receipts that do not match billed invoice quantities.',
    badge: 'Quantity Audit',
    sql: `SELECT 
  ekpo.EBELN AS PO_Number,
  ekpo.EBELP AS Line_Item,
  ekpo.TXZ01 AS Description,
  ekpo.MENGE AS PO_Ordered_Qty,
  COALESCE(gr.gr_qty, 0) AS GR_Received_Qty,
  COALESCE(ir.ir_qty, 0) AS IR_Billed_Qty,
  (COALESCE(gr.gr_qty, 0) - COALESCE(ir.ir_qty, 0)) AS Qty_Variance
FROM EKPO ekpo
LEFT JOIN (
  SELECT EBELN, EBELP, SUM(MENGE) AS gr_qty
  FROM EKBE
  WHERE VGABE = '1'
  GROUP BY EBELN, EBELP
) gr ON ekpo.EBELN = gr.EBELN AND ekpo.EBELP = gr.EBELP
LEFT JOIN (
  SELECT EBELN, EBELP, SUM(MENGE) AS ir_qty
  FROM EKBE
  WHERE VGABE = '2'
  GROUP BY EBELN, EBELP
) ir ON ekpo.EBELN = ir.EBELN AND ekpo.EBELP = ir.EBELP
WHERE COALESCE(gr.gr_qty, 0) <> COALESCE(ir.ir_qty, 0)
ORDER BY ABS(COALESCE(gr.gr_qty, 0) - COALESCE(ir.ir_qty, 0)) DESC;`
  },
  {
    id: 'top-vendor-liabilities',
    category: 'Vendor Risk',
    title: 'Top Vendors by Total Unmatched Exposure',
    prompt: 'Show total open unmatched receipt liability aggregated by vendor name',
    description: 'Aggregates unmatched dollar amounts per vendor to highlight financial exposure.',
    badge: 'Vendor Risk',
    sql: `SELECT 
  ekko.VENDOR_NAME AS Vendor_Name,
  COUNT(DISTINCT ekko.EBELN) AS Total_POs,
  SUM(ekko.NETWR) AS Aggregate_PO_Value,
  SUM(COALESCE(gr.total_gr, 0)) AS Aggregate_GR_Value,
  SUM(COALESCE(ir.total_ir, 0)) AS Aggregate_IR_Value,
  SUM(ABS(COALESCE(gr.total_gr, 0) - COALESCE(ir.total_ir, 0))) AS Total_Unmatched_Exposure
FROM EKKO ekko
LEFT JOIN (
  SELECT EBELN, SUM(DMBTR) AS total_gr FROM EKBE WHERE VGABE = '1' GROUP BY EBELN
) gr ON ekko.EBELN = gr.EBELN
LEFT JOIN (
  SELECT EBELN, SUM(DMBTR) AS total_ir FROM EKBE WHERE VGABE = '2' GROUP BY EBELN
) ir ON ekko.EBELN = ir.EBELN
GROUP BY ekko.VENDOR_NAME
ORDER BY Total_Unmatched_Exposure DESC;`
  },
  {
    id: 'price-variance-invoices',
    category: 'Reconciliation',
    title: 'Invoices with Price Overbillings',
    prompt: 'Find line items where billed invoice unit price exceeds PO net unit price',
    description: 'Compares effective invoice unit price against contract PO unit price.',
    badge: 'Price Variance',
    sql: `SELECT 
  ekpo.EBELN AS PO_Number,
  ekpo.EBELP AS Line_Item,
  ekpo.TXZ01 AS Description,
  ekpo.NETPR AS Contract_PO_Unit_Price,
  ROUND(ir.DMBTR / NULLIF(ir.MENGE, 0), 2) AS Effective_Invoice_Unit_Price,
  ROUND((ir.DMBTR / NULLIF(ir.MENGE, 0)) - ekpo.NETPR, 2) AS Unit_Price_Overbilling,
  ROUND((((ir.DMBTR / NULLIF(ir.MENGE, 0)) - ekpo.NETPR) / ekpo.NETPR) * 100, 1) AS Percent_Variance
FROM EKPO ekpo
JOIN EKBE ir ON ekpo.EBELN = ir.EBELN AND ekpo.EBELP = ir.EBELP
WHERE ir.VGABE = '2'
  AND (ir.DMBTR / NULLIF(ir.MENGE, 0)) > ekpo.NETPR
ORDER BY Percent_Variance DESC;`
  },
  {
    id: 'pending-deliveries',
    category: 'Executive Summary',
    title: 'PO Items Pending Goods Receipt',
    prompt: 'Which POs have been issued but have 0 Goods Receipts recorded?',
    description: 'Identifies open commitments where physical delivery has not occurred.',
    badge: 'Logistics',
    sql: `SELECT 
  ekko.EBELN AS PO_Number,
  ekko.VENDOR_NAME AS Vendor_Name,
  ekko.BEDAT AS PO_Date,
  ekko.NETWR AS PO_Value,
  ekpo.TXZ01 AS Item_Description
FROM EKKO ekko
JOIN EKPO ekpo ON ekko.EBELN = ekpo.EBELN
LEFT JOIN EKBE gr ON ekpo.EBELN = gr.EBELN AND ekpo.EBELP = gr.EBELP AND gr.VGABE = '1'
WHERE gr.BELNR IS NULL
ORDER BY ekko.BEDAT ASC;`
  }
];
