# SUPERVITY — Forward Deployed Engineer Assessment
## Problem 8: SAP-Style Data Reconciliation Chatbot

![Supervity SAP Copilot Banner](https://img.shields.bg/badge/Supervity-FDE_Assessment-indigo)
![Problem Statement 8](https://img.shields.io/badge/Problem-8_SAP_Reconciliation-amber)
![Data Grounding](https://img.shields.io/badge/Data_Grounding-100%25_ANSI_SQL-emerald)

---

## Executive Overview
This application is a enterprise-grade solution built for **Problem 8: SAP-Style Data Reconciliation Chatbot** of the Supervity Forward Deployed Engineer Technical Screening Assessment.

The platform ingests mock exports resembling standard SAP ERP tables:
- **`EKKO`**: Purchasing Document Header Table (PO Number, Vendor ID, Date, Total PO Value, Currency).
- **`EKPO`**: Purchasing Document Line Item Table (PO Item, Material Description, Quantity, Unit Price, Line Total).
- **`EKBE`**: Purchasing Document History Table (Goods Receipts `VGABE='1'` & Invoice Receipts `VGABE='2'`).

It loads these tables into an in-memory SQL relational database (`AlaSQL`) and presents a natural-language chat interface that translates user questions into ANSI SQL queries, returns data-grounded answers with raw tabular proof, and transparently resolves ambiguous or underspecified financial questions.

---

## Key Features & Evaluation Criteria Met

| Assessment Evaluation Criteria | How Built & Demonstrated in App |
| :--- | :--- |
| **1. Target Requirement Query** | Answers aggregate multi-condition questions such as: *"Which POs have unmatched receipts over $1,000?"* with exact calculation: $| \sum \text{GR Amount} - \sum \text{IR Amount} | > \$1,000$. |
| **2. Accuracy of Query Translation** | Displays generated ANSI SQL code blocks with syntax highlighting, target table selection, join keys (`EBELN`, `EBELP`), and step-by-step translation reasoning logic. |
| **3. Verifiable Data Grounding** | Every answer is backed by raw database execution. Users can inspect row counts, copy generated SQL, view raw result rows in an interactive table, or export CSV files. |
| **4. Ambiguity & Assumption Resolution** | Identifies underspecified terms (e.g. *"unmatched receipts"*, *"high value"*) and renders an **Ambiguity Resolution Card** with explicit assumption notes and an interactive **Variance Cutoff Slider** ($100 to $10,000). |
| **5. Custom Data Import** | Allows importing custom `EKKO`, `EKPO`, and `EKBE` CSV/JSON table exports directly into the live SQL database. |

---

## Tech Stack & Architecture

- **Frontend Framework**: React 18 + Vite + TypeScript
- **Styling**: Modern Custom CSS Design System with dark enterprise theme (SAP Fiori / Supervity visual identity), CSS Variables, micro-animations, and Tailwind utility components.
- **SQL Relational Engine**: `AlaSQL` in-memory database supporting ANSI standard SQL (`LEFT JOIN`, `GROUP BY`, `COALESCE`, `SUM`, `ABS`, `HAVING`).
- **Icons & Data Visualization**: `Lucide React` icons & `Recharts` (Variance bar charts, Vendor exposure pie charts).

---

## Quick Start & Local Running Instructions

### Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

### Installation & Launch Commands

```bash
# 1. Navigate to the project directory
cd supervity_proj

# 2. Install dependencies (if not already installed)
npm install

# 3. Start local Vite development server
npm run dev
```

Open `http://localhost:5173` in your browser to view the live application.

---

## 5-Minute Demo Video Recording Script

For candidate convenience when recording the 5-minute assessment video submission:

### Part 1: Tech Stack & Architecture (≈ 2 minutes)
1. **Explain Stack**: React 18 + Vite + TypeScript frontend powered by an in-memory `AlaSQL` database loading standard SAP ERP tables (`EKKO`, `EKPO`, `EKBE`).
2. **Explain Core Design**: Highlight that natural language questions are converted into explicit, inspectable ANSI SQL queries to guarantee 100% data grounding with zero AI hallucinations.

### Part 2: Live Walkthrough (≈ 2 minutes)
1. **Execute Target Question**: Click on the preset scenario card: *"Which POs have unmatched receipts over $1,000?"*.
2. **Inspect Generated SQL**: Point out the `LEFT JOIN` between `EKKO` and aggregated `EKBE` transaction history grouped by `EBELN` filtering for `ABS(Total_GR - Total_IR) > 1000`.
3. **Review Grounded Data Table**: Show PO `#4500010101` (Acme Industrial) with **$12,500** in unmatched receipts (Goods Receipt recorded, zero Invoice Receipts posted).
4. **Demonstrate Ambiguity Control**: Move the **Variance Cutoff Threshold Slider** from $1,000 down to $500 to show dynamic SQL re-querying and ambiguity resolution.
5. **Show Analytics & Export**: Click **Export CSV** and review the Vendor Exposure chart.

### Part 3: Design Trade-off Made & Rationale (≈ 1 minute)
- **Trade-off**: Selected *Deterministic SQL Relational Query Execution* over *Direct Open-Ended LLM Text Generation*.
- **Rationale**: In enterprise SAP financial auditing, compliance teams require 100% auditability. If an auditor asks why a $12,500 discrepancy was flagged, the platform must produce the exact SQL query and database row lineage, not a statistical guess from a LLM.

---

## Project Structure

```
supervity_proj/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Header bar with DB status & action triggers
│   │   ├── MetricsOverview.tsx    # Enterprise financial reconciliation KPI cards
│   │   ├── SampleQueriesCarousel.tsx # Preset benchmark questions
│   │   ├── ChatInterface.tsx      # Main Text-to-SQL chat stream & input
│   │   ├── AmbiguityCard.tsx      # Ambiguity resolution & threshold slider
│   │   ├── GroundedResultTable.tsx# Interactive result data table with CSV export
│   │   ├── AnalyticsCharts.tsx    # Recharts financial visualizations
│   │   ├── SchemaDictionary.tsx   # SAP EKKO/EKPO/EKBE table schema documentation
│   │   ├── CSVImporter.tsx        # Custom SAP table import modal
│   │   └── DemoGuideModal.tsx     # 5-minute video recording script helper
│   ├── data/
│   │   └── sapData.ts             # Mock SAP ERP tables & enterprise test cases
│   ├── engine/
│   │   ├── sqlEngine.ts           # AlaSQL database initializer & execution wrapper
│   │   └── textToSql.ts           # Natural Language to SQL translation engine
│   ├── types/
│   │   └── sap.ts                 # TypeScript domain interfaces
│   ├── App.tsx                    # Main app container & state orchestrator
│   ├── index.css                  # Global design system & theme variables
│   └── main.tsx                   # React root entry point
├── package.json
└── README.md
```
