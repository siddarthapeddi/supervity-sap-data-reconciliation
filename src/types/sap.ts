// SAP Data Models & Data Reconciliation Interfaces

/**
 * SAP EKKO: Purchasing Document Header
 */
export interface SAP_EKKO {
  EBELN: string;      // Purchasing Document Number (e.g., '4500010101')
  BUKRS: string;      // Company Code (e.g., '1000')
  BSTYP: string;      // Document Category ('F' = Purchase Order)
  BSART: string;      // Document Type ('NB' = Standard PO)
  LIFNR: string;      // Vendor Account Number (e.g., 'VEND-8801')
  VENDOR_NAME: string;// Vendor Name
  BEDAT: string;      // Purchasing Document Date (YYYY-MM-DD)
  EKORG: string;      // Purchasing Organization
  EKGRP: string;      // Purchasing Group
  WAERS: string;      // Currency Key (USD, EUR, GBP)
  NETWR: number;      // Total Net PO Value
}

/**
 * SAP EKPO: Purchasing Document Item
 */
export interface SAP_EKPO {
  EBELN: string;      // Purchasing Document Number
  EBELP: number;      // Item Number of Purchasing Document (10, 20, 30...)
  MATNR: string;      // Material Number
  TXZ01: string;      // Short Text / Material Description
  MENGE: number;      // PO Quantity
  MEINS: string;      // Base Unit of Measure (EA, KG, L, BOX)
  NETPR: number;      // Net Price per Unit
  PEINH: number;      // Price Unit (1, 100, 1000)
  NETWR: number;      // Net Item Value (MENGE * NETPR / PEINH)
  WERKS: string;      // Plant
  LGORT: string;      // Storage Location
}

/**
 * SAP EKBE: History per Purchasing Document (Goods Receipt / Invoice Receipt)
 */
export interface SAP_EKBE {
  EBELN: string;      // Purchasing Document Number
  EBELP: number;      // Item Number
  ZEIKN: number;      // Sequence Number
  VGABE: '1' | '2';   // Transaction Type: '1' = Goods Receipt (GR), '2' = Invoice Receipt (IR)
  BELNR: string;      // Document Number of Goods Receipt or Invoice
  BUDAT: string;      // Posting Date
  MENGE: number;      // Quantity in Unit of Measure
  DMBTR: number;      // Amount in Local Currency
  WAERS: string;      // Currency Key
  SHKZG: 'S' | 'H';   // Debit/Credit Indicator: 'S' = Debit (+), 'H' = Credit (-)
  BEZWE: string;      // Reference text / Material Doc or Invoice No.
}

/**
 * SQL Execution Result
 */
export interface QueryResult {
  success: boolean;
  sql: string;
  data: Record<string, any>[];
  columns: string[];
  rowCount: number;
  executionTimeMs: number;
  error?: string;
}

/**
 * Ambiguity & Assumption Metadata
 */
export interface AmbiguityInfo {
  isAmbiguous: boolean;
  term: string;
  assumedDefinition: string;
  alternativeOptions: string[];
  userConfiguredThreshold?: number;
}

/**
 * Suggested / Sample Query
 */
export interface SampleQuery {
  id: string;
  category: 'Reconciliation' | 'GR/IR Variance' | 'Vendor Risk' | 'Executive Summary' | 'Custom';
  title: string;
  prompt: string;
  description: string;
  badge?: string;
  sql: string;
  ambiguity?: AmbiguityInfo;
}

/**
 * Chat Message Structure
 */
export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  timestamp: string;
  text: string;
  sqlQuery?: string;
  queryResult?: QueryResult;
  ambiguity?: AmbiguityInfo;
  explanationSteps?: string[];
  groundingHighlights?: {
    table: 'EKKO' | 'EKPO' | 'EKBE';
    keyFields: string[];
    matchingRowsCount: number;
  };
}

/**
 * Audit Log Action
 */
export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: 'QUERY_EXECUTED' | 'DATA_EXPORTED' | 'THRESHOLD_UPDATED' | 'CSV_IMPORTED';
  queryText?: string;
  sqlExecuted?: string;
  userRole: string;
  details: string;
}
