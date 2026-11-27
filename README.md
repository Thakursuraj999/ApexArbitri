# ApexArbitri

## Next-Generation Freelance Marketplace & Trustless Escrow Protocol

[![GitHub Repository](https://img.shields.io/badge/GitHub-ApexArbitri-1e40af?style=for-the-badge&logo=github)](https://github.com/Thakursuraj999/ApexArbitri)
[![License: Academic](https://img.shields.io/badge/License-Academic%20Evaluation-047857?style=for-the-badge)](#)
[![GLA University](https://img.shields.io/badge/Institution-GLA%20University-b45309?style=for-the-badge)](#)
[![Standards: Indian INR/IST](https://img.shields.io/badge/Standards-INR%20₹%20|%20IST%20UTC%2B05:30-be123c?style=for-the-badge)](#)

> **GLA University — Mini Project–1**  
> **Course:** Bachelor of Technology / Computer Science & Engineering  
> **Industry Alliance Partner:** IntegraMinds  
> **Project Faculty Mentor:** Mr. Satyam Kumar Jha  
> **Module Lead — Bidding & Marketplace:** SURAJ KUMAR THAKUR (Roll No: 2415001634)  
> **Live Repository:** [https://github.com/Thakursuraj999/ApexArbitri](https://github.com/Thakursuraj999/ApexArbitri)

---

## 1. Executive Summary & Project Identity

**ApexArbitri** is an Upwork-inspired, enterprise-grade, client-side freelance marketplace and decentralized trust protocol prototype. The platform bridges the trust deficit inherent in remote digital contracting by decoupling marketplace discovery, milestone escrow custody, evidentiary dispute arbitration, and cryptographic auditability into modular, observable frontend architectures.

Built under strict **zero-backend and zero-external-database constraints**, ApexArbitri leverages client-side browser storage (`localStorage` and `sessionStorage`) along with a decoupled native browser `CustomEvent` communication bus (`contractAwarded`, `disputeInitiated`, `disputeResolved`, `auditLogged`) to deliver a production-grade single-page and multi-page routing experience.

### Key Value Propositions
- **100% Pre-Funded Escrow Safehold:** Milestone funds are deposited securely before freelancers commence development execution.
- **Real-Time Transparent 10% Fee Breakdown:** Dynamic client-side mathematical fee engine displaying Gross Bid, Platform Deduction (-10%), and Net Take-Home Pay in real time.
- **Three-Party Dispute Tribunal Bench:** Decentralized arbitration flow featuring evidentiary freeze, argument timelines, counter-evidence submissions, and binding arbitrator verdicts (*Refund Client* vs. *Release to Freelancer*).
- **Account-Specific Cryptographic Audit Ledger:** Indian Standards compliant (`₹ INR`, `IST UTC+05:30`) audit trail tracking tender postings, bids, escrow deposits, and settlements with SHA-256 state hashes.

---

## 2. Team Structure & Module Allocations

| Team Member | Roll / Role | Module & Responsibility |
|---|---|---|
| **SURAJ KUMAR THAKUR** | **2415001634** (Module Lead) | **Bidding & Marketplace Architecture:** Requisition lifecycle, form validation, live proposal bid slip, dynamic 10% fee calculator, Upwork-style Mega Footer directory, and multi-page routing flow. |
| **TRIMOHAN** | Module Contributor | **Shared State & Session Engine:** Client-side RBAC session guards, multi-persona authentication gateway, and state hydration. |
| **SUJAL** | Module Contributor | **Milestone Escrow Vault:** Lifecycle state transitions (`pending_funding` &rarr; `in_escrow` &rarr; `under_review` &rarr; `released`), deposit triggers, and visual progress tracking. |
| **UDDALAK** | Module Contributor | **Dispute Resolution Board:** Tribunal dossier management, argument timeline rendering, evidentiary freeze, and binding arbitrator settlements. |

---

## 3. Architecture & Multi-Page Routing Model

ApexArbitri replaces single-file monolithic setups with a clean physical multi-page routing pipeline:

```text
[ index.html ] ──────────────► [ login.html ] ──────────────► [ dashboard.html ]
  Landing Page &                  Split-Screen Auth Gateway       Role-Based Workspaces:
  Trust Bento Grid &              - Client Profile                ├── Tab 1: Marketplace
  Upwork Mega Footer              - Freelancer Profile            ├── Tab 2: Escrow Vault
                                  - Arbitrator (Authority)        ├── Tab 3: Dispute Board
                                                                  └── Tab 4: Audit Ledger
```

### Physical File Map
```
d:/MINI PROJECT/ApexArbitri/
├── index.html                   # Launching Home Page with Hero, Bento Grids, Upwork Directory Footer
├── login.html                   # Split-pane Auth Gateway with 1-click Demo Account Chips
├── dashboard.html               # Secured Workspace Panel housing all 4 decoupled tabs
├── css/
│   ├── style.css                # Strict Light Bento Design System & Global Tokens
│   ├── escrow.css               # Milestone Escrow Vault & Lifecycle Badges
│   ├── dispute.css              # Tribunal Inspector, Case Files & Evidence Timeline
│   └── marketplace.css          # Bid Slips, Requisition Cards & Fee Math
├── js/
│   ├── app.js                   # Central Database Emulator, Auth Session, Event Bus & Ledger
│   ├── escrow.js                # Milestone Escrow Module & State Machine
│   ├── dispute.js               # Decentralized Arbitration Module & Verdict Execution
│   ├── marketplace.js           # Requisition Feed, Filter Engine & Proposal Math
│   └── audit.js                 # Cryptographic SHA-256 Block Generator & Hash Verification
├── PROJECT-REPORT.md            # Comprehensive Academic Project Report
└── README.md                    # Project Documentation & Verification Guide
```

---

## 4. Design System & Bento Box UI Tokens

ApexArbitri adheres strictly to a modern **Light Bento Box** visual identity, offering clean contrasts, subtle hover elevations, and responsive glassmorphic cards:

| Token Name | Hex Code | Visual Meaning & Purpose |
|---|---|---|
| `--bg-light` | `#faf9f6` | Warm Alabaster Canvas Background |
| `--card-white` | `#ffffff` | Crisp Pure White Bento Modular Cards |
| `--border-soft` | `#e2e8f0` | Soft Slate Gray Container Dividers |
| `--primary-blue` | `#1e40af` | Deep Royal Blue for Primary Actions & Badges |
| `--primary-hover` | `#1d4ed8` | Interactive Hover State for CTAs |
| `--accent-emerald` | `#047857` | Forest Mint for Net Pay, Escrow Deposits & Verified Badges |
| `--accent-rose` | `#be123c` | Crimson Red for Fee Deductions & Active Disputes |
| `--accent-amber` | `#b45309` | Amber Gold for Pending Review & Milestone States |
| `--text-main` | `#0f172a` | High-Fidelity Charcoal for Headings & Titles |
| `--text-slate` | `#475569` | Cool Gray for Subtitles & Explanatory Copy |

### Typography Stack
- **Headings & Body Copy:** `'Outfit', sans-serif`
- **Financial Figures, Timestamps & Hashes:** `'JetBrains Mono', monospace`

---

## 5. Indian Standards Compliance (INR / IST / RBI)

As an academic project developed in India, every financial, chronological, and statutory element is built to Indian standards:
1. **Currency & Numbering Format:**
   - Indian Rupee (`₹ INR`) throughout all inputs, budgets, proposals, and payouts.
   - Formatted strictly with the Indian Numbering System (`en-IN` Lakhs/Crores grouping): `₹1,50,000`, `₹75,000`, `₹36,000`, `₹12,000`, `₹1,600`.
2. **Timezone Standard:**
   - All audit logs and timeline events are serialized in Indian Standard Time (`Asia/Kolkata`, `IST, UTC+05:30`): e.g. `27 Nov 2026, 10:45:12 PM IST`.
3. **Regulatory Escrow & Arbitration Framework:**
   - Simulates Reserve Bank of India (RBI) Escrow Account directions for milestone retention.
   - Dispute resolution model structured in alignment with the Indian Arbitration and Conciliation Act framework.

---

## 6. Role-Based Access Control (RBAC) & 4 Workspace Tabs

The secured dashboard provides four fully decoupled modules that adapt dynamically to the logged-in user's role:

### Tab 1: Requisitions Marketplace
- **Client View:** Post new requisitions with budget in `₹`, delivery SLA, and skill tags; review incoming freelancer bids; award contracts with single-click confirmation.
- **Freelancer View:** Filter open requisitions by category and budget; select jobs into the sticky bid slip; calculate 10% platform fee in real time; submit proposals.
- **Authority / Arbitrator View:** Dedicated Tribunal Oversight Console with quick-jump controls to inspect escrows and arbitrate disputes.

### Tab 2: Milestone Escrow (`js/escrow.js`)
- Visual multi-stage milestone lifecycle:
  `PENDING_FUNDING` &rarr; `IN_ESCROW` &rarr; `UNDER_REVIEW` &rarr; `RELEASED` (or `DISPUTED`).
- **Client Actions:** Deposit funds into escrow vault; review deliverables; approve & release payments in `₹`; initiate disputes.
- **Freelancer Actions:** Track locked funds in `₹`; submit work deliverables once milestones are funded.
- **Authority Actions:** Comprehensive oversight of active safehold balances across all contracts.

### Tab 3: Dispute Board (`js/dispute.js`)
- Evidentiary freeze prevents unauthorized capital release during contract disputes.
- Three-party chronological argument timeline where clients and freelancers submit evidence statements.
- **Arbitrator Verdict Console:** Authorized tribunal officers execute legally binding settlements:
  - **Execute Verdict: Refund Client** (dispatches contested funds back to client safehold).
  - **Execute Verdict: Release to Freelancer** (dispatches contested funds to freelancer bank account).

### Tab 4: Cryptographic Audit Ledger (`#panel-audit`)
- **Account-Specific Filtering:**
  - When logged in as **Client**, shows client-specific tenders, bids received, contracts awarded, and escrow deposits/releases.
  - When logged in as **Freelancer**, shows bids submitted, 10% fee deductions, contracts won, deliverables submitted, and bank payouts received.
  - When logged in as **Authority**, shows dispute docketing, evidentiary reviews, and binding verdicts executed.
- **Interactive UI Features:**
  - Real-time Bento stat cards tracking active account persona, total capital transacted (in `₹`), and compliance status.
  - 1-click filter toggle between `[My Account Records]` and `[Full Network Ledger]`.
  - SHA-256 state validation hashes on every row.

---

## 7. Demo Credentials for Evaluation

The split-screen authentication gateway ([login.html](file:///d:/MINI%20PROJECT/ApexArbitri/login.html)) provides 1-click quick-fill demo account chips:

| Persona | Email / User ID | Password | Role & Permissions |
|---|---|---|---|
| **Client** | `client@veritas.com` | `admin123` | Commission jobs, review bids, fund escrow, release pay, raise disputes |
| **Freelancer** | `devin@apex.com` | `dev123` | Browse jobs, submit proposals with 10% fee math, submit deliverables |
| **Arbitrator (Authority)** | `admin@apex.com` | `super123` | Tribunal oversight, review evidence timeline, execute binding verdicts |

---

## 8. How to Run the Project Locally

No Node.js, npm, or database installation is required. Run directly in any modern browser via Python's built-in HTTP server:

```powershell
# 1. Clone repository
git clone https://github.com/Thakursuraj999/ApexArbitri.git
cd ApexArbitri

# 2. Start local HTTP server
python -m http.server 5500

# 3. Open in browser
# Visit: http://localhost:5500/
# Or login directly: http://localhost:5500/login.html
```

---

## 9. Verification & Quality Checklist

- [x] Pure client-side architecture (HTML5, CSS3, Vanilla JS ES6+, Bootstrap 5 utilities, Tabler vector icons).
- [x] Multi-page routing flow (`index.html` &rarr; `login.html` &rarr; `dashboard.html`).
- [x] Strict Light Bento Box design tokens and hover animations.
- [x] Full Indian Standards implementation (Indian Rupee `₹`, IST `UTC+05:30` timestamps).
- [x] Complete Upwork-style Mega Footer directory on landing page.
- [x] Account-specific Cryptographic Audit Ledger with 1-click filter toggle.
- [x] Milestone Escrow and Dispute Board integrated and accessible across all roles.
- [x] Clean browser event bus coupling (`contractAwarded`, `disputeInitiated`, `disputeResolved`, `auditLogged`).
- [x] Zero external backend or database dependencies.

---

## 10. Academic Attribution & License

- **Institution:** GLA University, Lucknow/Mathura, Uttar Pradesh  
- **Subject:** Mini Project–1  
- **Faculty Mentor:** Mr. Satyam Kumar Jha  
- **Lead Developer:** SURAJ KUMAR THAKUR (2415001634)  
- **GitHub Repository:** [https://github.com/Thakursuraj999/ApexArbitri](https://github.com/Thakursuraj999/ApexArbitri)  
- **License:** Educational & Academic Project Evaluation License (2026).
