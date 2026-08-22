# SUPERVITY — FDE Assessment (Problem 8)
## SAP-Style Data Reconciliation Chatbot

**Live Application Link**: [https://siddarthapeddi.github.io/supervity-sap-data-reconciliation/](https://siddarthapeddi.github.io/supervity-sap-data-reconciliation/)  
**Code Repository**: [https://github.com/siddarthapeddi/supervity-sap-data-reconciliation](https://github.com/siddarthapeddi/supervity-sap-data-reconciliation)  
**Candidate**: Siddartha Peddi  

---

## 🛠️ Setup & Local Running Instructions

### Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

### Local Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/siddarthapeddi/supervity-sap-data-reconciliation.git
cd supervity-sap-data-reconciliation

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

Open `http://localhost:5173/` in your browser to view the application locally.

### Production Build & Deployment Commands

```bash
# Build production bundle
npm run build

# Deploy to GitHub Pages
npx gh-pages -d dist
```

---

## 🧠 Key Assumptions Made (Judgment Under Ambiguity)

1. **Definition of "Unmatched Receipts Over $1,000"**:
   - The underspecified phrase *"unmatched receipts"* is mathematically defined as:
     $$\text{Unmatched Variance} = \left| \sum \text{Goods Receipt Amount (EKBE where VGABE='1')} - \sum \text{Invoice Receipt Amount (EKBE where VGABE='2')} \right| > \$1,000$$
   - To handle ambiguity transparently, an **Ambiguity Resolution Card** is rendered in the UI with an interactive **Variance Cutoff Slider** ($100 to $10,000) allowing financial reviewers to adjust parameters dynamically.

2. **Schema & Database Mapping**:
   - Ingests mock SAP ERP exports into an in-memory SQL database (`AlaSQL`):
     - `EKKO`: Purchase Order Header (PO Number, Vendor ID, Vendor Name, Document Date, Total Value).
     - `EKPO`: Purchase Order Line Items (PO Number, Item No, Description, Quantity, Unit Price, Line Total).
     - `EKBE`: Purchase Order History (PO Number, Item No, Transaction Type `1`=GR / `2`=IR, Document Reference, Amount).

3. **Data Grounding vs Black-Box Generation**:
   - In enterprise SAP financial audits, raw LLM text generation can hallucinate numbers. Therefore, the system translates natural language queries into ANSI SQL statements executed against the database.
   - Every response presents the exact SQL query, execution timing, step-by-step join reasoning, and raw grounded data rows.

---

## 🎥 5-Minute Video Recording Script

1. **Tech Stack & Architecture (0:00 - 2:00)**: React 18, Vite, TypeScript, AlaSQL in-memory database, and Text-to-SQL intent translation engine.
2. **Live Walkthrough & Target Query (2:00 - 4:00)**: Demonstration of *"Which POs have unmatched receipts over $1,000?"*, showing generated SQL, PO #4500010101 ($12,500 variance), the interactive ambiguity slider, and CSV export.
3. **Design Tradeoff (4:00 - 5:00)**: Choice of deterministic SQL translation with inspectable lineage over direct black-box LLM text output for enterprise audit compliance.
