# SUPERVITY — FDE Technical Screening Assessment
## Problem 8: SAP-Style Data Reconciliation Chatbot

**Live Application Link**: [https://siddarthapeddi.github.io/supervity-sap-data-reconciliation/](https://siddarthapeddi.github.io/supervity-sap-data-reconciliation/)  
**Code Repository**: [https://github.com/siddarthapeddi/supervity-sap-data-reconciliation](https://github.com/siddarthapeddi/supervity-sap-data-reconciliation)  

---

## 1. Setup Instructions

### Prerequisites
- Node.js (v18.x or higher)
- npm (v9.x or higher)

### Steps to Run Locally

1. Clone the repository and navigate to the project directory:
   ```bash
   git clone https://github.com/siddarthapeddi/supervity-sap-data-reconciliation.git
   cd supervity-sap-data-reconciliation
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser to view the working application.

4. Production Build (Optional):
   ```bash
   npm run build
   ```

---

## 2. Assumptions Made

1. **Definition & Calculation of "Unmatched Receipts Over $1,000"**:
   - The underspecified term *"unmatched receipts"* is defined as the absolute dollar discrepancy between total Goods Receipts (GR, transaction type `VGABE = '1'`) and total Invoice Receipts (IR, transaction type `VGABE = '2'`) recorded for a given Purchase Order header:
     $$\text{Unmatched Variance} = \left| \sum \text{GR Amount} - \sum \text{IR Amount} \right| > \$1,000$$
   - To resolve ambiguity transparently, the system displays an explicit **Assumption Card** with an interactive **Variance Cutoff Threshold Slider** ($100 to $10,000) allowing reviewers to adjust parameters in real time.

2. **Database & Schema Structure**:
   - Standardized mock exports into three core SAP ERP tables loaded into an in-memory SQL database (`AlaSQL`):
     - `EKKO`: Purchase Order Header (PO Number, Vendor ID, Vendor Name, Document Date, Total Value).
     - `EKPO`: Purchase Order Line Items (PO Number, Item No, Description, Quantity, Unit Price, Net Value).
     - `EKBE`: Purchase Order History (PO Number, Item No, Transaction Type `1`=GR / `2`=IR, Reference, Amount).

3. **Data Grounding & Auditability**:
   - In enterprise SAP financial audits, black-box LLM generation is unreliable due to hallucination risks. It is assumed that reviewers require 100% verifiable data grounding. 
   - Natural language prompts are translated into ANSI SQL statements executed against the database, presenting the exact generated SQL query, step-by-step join logic, and raw output data rows.
