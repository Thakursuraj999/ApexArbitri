# ApexArbitri: Secure Freelance Marketplace & Trustless Escrow Protocol

### Comprehensive Academic Project Report — Mini Project–1

**Institution:** GLA University, Lucknow/Mathura, Uttar Pradesh  
**Department:** Computer Science & Engineering  
**Academic Year:** 2026  
**Industry Alliance Partner:** IntegraMinds  
**Project Faculty Mentor:** Mr. Satyam Kumar Jha  
**Module Lead — Bidding & Marketplace:** SURAJ KUMAR THAKUR  
**University Roll Number:** 2415001634  
**Project Repository:** [https://github.com/Thakursuraj999/ApexArbitri](https://github.com/Thakursuraj999/ApexArbitri)  

---

## Abstract

In contemporary gig economies and digital service contracting, traditional centralized freelance marketplaces (such as Upwork and Fiverr) operate as opaque intermediaries controlling talent discovery, fund custody, milestone enforcement, and dispute resolution. This centralized topology introduces significant friction: opaque and unpredictable platform fee deductions, arbitrary payment delays, and non-transparent dispute verdicts where participants cannot independently audit how conclusions were reached.

**ApexArbitri** addresses these systemic challenges through a deterministic, client-side, event-driven web prototype that decouples digital service contracting into four transparent, observable subsystems:
1. **Requisitions Marketplace:** Transparent job publishing, competitive bidding, and dynamic mathematical 10% fee calculations.
2. **Milestone Escrow Vault:** Verifiable milestone funding lifecycle (`pending_funding` &rarr; `in_escrow` &rarr; `under_review` &rarr; `released`).
3. **Dispute Resolution Board:** Three-party decentralized arbitration workflow with evidentiary freezes, argument timelines, and binding tribunal verdicts.
4. **Cryptographic Audit Ledger:** An immutable, account-specific chronological transaction log complying with Indian Standards (`₹ INR`, `IST UTC+05:30`, RBI Escrow Account frameworks) and verified by SHA-256 state hashes.

The application is implemented under strict pure client-side constraints utilizing **HTML5, CSS3, Bootstrap 5 utilities, Vanilla JavaScript (ES6+), and Tabler vector icons**, requiring zero backend runtimes, Node.js servers, or external databases. Data persistence is managed deterministically via browser `localStorage` and `sessionStorage`, while subsystem decoupling is achieved through native browser `CustomEvent` dispatching.

**Keywords:** Freelance Marketplace, Escrow Protocol, Deterministic State Machine, Decentralized Arbitration, Cryptographic Audit Ledger, Event-Driven Architecture, Light Bento UI, Indian Financial Standards.

---

## 1. Introduction & Background

### 1.1 The Freelance Contracting Problem
Digital freelancing operates across jurisdictional and geographical boundaries where counterparty trust is fundamentally absent. A hiring client requires certainty that deliverables will meet architectural specifications before capital is released; conversely, a contracted specialist requires a guarantee that funds are secured in escrow before development labor commences.

Conventional platforms resolve this dilemma by assuming complete custodial and adjudicative control. However, this creates three structural vulnerabilities:
1. **Hidden & Unpredictable Fees:** Freelancers often submit proposals without understanding the precise take-home wage after platform cuts and currency conversion spreads.
2. **Custodial Opacity:** Clients deposit funds, yet the intermediary's internal escrow state is obscured behind generic UI indicators rather than deterministic lifecycle stages.
3. **Black-Box Dispute Resolution:** In the event of contract specification drift, dispute resolutions are handled by non-verifiable internal staff without an auditable evidentiary trail.

### 1.2 The ApexArbitri Paradigm
ApexArbitri re-engineers this workflow by establishing an open, deterministic protocol at the frontend interface layer. Every meaningful financial and contractual interaction—tenders published, bids placed, safeholds funded, deliverables submitted, disputes raised, and settlements executed—produces an observable, chronological state transition that is cryptographically validated and attributed to the specific user's persona ledger.

---

## 2. Project Identity & Team Allocations

### 2.1 Academic Attribution
- **Institution:** GLA University, Lucknow/Mathura, Uttar Pradesh
- **Industry Alliance Partner:** IntegraMinds
- **Project Faculty Mentor:** Mr. Satyam Kumar Jha
- **Academic Submission:** Mini Project–1 Evaluation (2026)

### 2.2 Team Responsibility Matrix

| Team Member | Roll Number | Primary Assigned Module | Technical Contributions |
|---|---|---|---|
| **SURAJ KUMAR THAKUR** | **2415001634** | **Module Lead: Bidding & Marketplace** | - Multi-page frontend routing (`index.html`, `login.html`, `dashboard.html`)<br>- Requisition commissioning forms & input validation<br>- Live Proposal Bid Slip with real-time 10% fee math<br>- Upwork-inspired Platform Directory Mega Footer<br>- Account-specific Indian Standards Audit Ledger implementation |
| **TRIMOHAN** | Contributor | **Shared State & Session Engine** | - Client-side RBAC session management (`ApexSession`)<br>- Multi-persona authentication gateway with 1-click demo chips<br>- Data store persistence (`localStorage` / `sessionStorage`) |
| **SUJAL** | Contributor | **Milestone Escrow Vault** | - Multi-stage milestone state transitions (`js/escrow.js`)<br>- Escrow deposit, deliverable submission, and approval triggers<br>- Financial safehold overview and capital locking metrics |
| **UDDALAK** | Contributor | **Dispute Resolution Board** | - Case docket management (`#DIS-404`) and evidentiary freeze<br>- Multi-party argument timeline with dynamic testimony submissions<br>- Arbitrator binding verdict console (*Refund Client* vs. *Release to Freelancer*) |

---

## 3. Technology Stack & Architectural Constraints

### 3.1 Strict Pure Client-Side Constraints
To guarantee uninterrupted execution during academic evaluations and eliminate dependencies on external hosting or database services:
- **No Node.js or Express.js Backend:** The entire presentation executes in the client browser.
- **No External SQL / NoSQL Databases:** Persistence is simulated using browser `localStorage` and `sessionStorage`.
- **Zero Build Tooling Overhead:** No Webpack, Vite, or npm installs required; runs seamlessly via Python's built-in HTTP server (`python -m http.server 5500`).

### 3.2 Technology Overview

| Architectural Layer | Technology Selected | Implementation Rationale |
|---|---|---|
| **Document Shells** | HTML5 Semantic Elements | Accessible structures, `<article>`, `<nav>`, `<section>`, `<header>`, `<footer>` |
| **Styling & Layout** | CSS3 + Bootstrap 5 Grid CDN | Strict Light Bento Box design tokens, CSS Grid templates, Flexbox alignments |
| **Iconography** | Tabler Icons Webfont CDN | Scalable vector icon set without raster image bloat |
| **Typography** | Google Fonts (Outfit & JetBrains Mono) | Humanist sans-serif for UI copy; Monospaced font strictly for currencies, hashes & dates |
| **Application Logic** | Vanilla JavaScript (ES6+) | Object-oriented modular controllers, closures, template literals, and regex parsing |
| **Inter-Module Bus** | Browser `window.CustomEvent` | Decoupled event-driven synchronization (`contractAwarded`, `auditLogged`, etc.) |
| **State Persistence** | Web Storage API (`localStorage`) | Preserves jobs, bids, dispute files, and audit records across physical page navigation |

---

## 4. Multi-Page Architecture & User Flow

ApexArbitri enforces a structured physical multi-page routing hierarchy:

```
[ index.html ] ─────────────► [ login.html ] ─────────────► [ dashboard.html ]
(Home & Directory)             (Split-Screen Auth)          (Secured 4-Tab Workspace)
```

### 4.1 File 1: `index.html` (Launching Home Page)
- **Sticky Topbar Navigation:** Brand logo badge (`ApexArbitri`), category navigation, and direct CTA links.
- **Hero Banner:** Dual pathway entry ("Hire Verified Talent" & "Find Escrow Contracts").
- **3-Column Trust Metric Bento Grid:** Explaining Escrow Safeholds, 10% Transparent Fees, and Verifiable Audit Ledgers.
- **Category Browse Grid:** Filterable discipline cards (Dev & IT, AI Services, Design & Creative, Cybersecurity).
- **Upwork-Style Mega Footer:** Complete 4-column directory (*For Clients, For Talent, Resources, Company*), social follow buttons, mobile app download pills, and international legal links.

### 4.2 File 2: `login.html` (Unified Split Auth Screen)
- **Left Showcase Pane:** Royal blue branded gradient highlighting escrow security pillars and zero-hidden-fee architecture.
- **Right Interactive Form Pane:** Dynamic view switching between **Sign In**, **Sign Up**, and **Forgot Password** without page reloads.
- **1-Click Quick Demo Access Chips:** Pre-seeded with three operational personas:
  - Client: `client@veritas.com` / `admin123`
  - Freelancer: `devin@apex.com` / `dev123`
  - Arbitrator (Authority): `admin@apex.com` / `super123`

### 4.3 File 3: `dashboard.html` (Secured Role Workspaces)
A unified workspace containing a global 4-tab selector:
1. **Requisitions Marketplace** (`#panel-marketplace`)
2. **Milestone Escrow** (`#escrow-panel`)
3. **Dispute Board** (`#dispute-panel`)
4. **Cryptographic Audit Ledger** (`#panel-audit`)

---

## 5. Indian Standards Compliance (INR / IST / RBI Framework)

To align with national academic guidelines in India, the application incorporates complete adherence to Indian business standards:

1. **Monetary System (Indian Rupee - ₹ INR):**
   - All requisition budgets, proposal bids, platform fees, escrow deposits, and releases are denominated in **₹ INR**.
   - Formatted in the Indian Numbering System (`en-IN` grouping): `₹1,50,000`, `₹75,000`, `₹36,000`, `₹12,000`, `₹1,600`.
2. **Chronological Timezone (IST - UTC+05:30):**
   - Every log entry, case filing, and milestone timestamp is parsed and rendered in Indian Standard Time (`Asia/Kolkata`): e.g. `27 Nov 2026, 10:45:12 PM IST`.
3. **Regulatory Escrow & Arbitration Simulation:**
   - Incorporates Reserve Bank of India (RBI) Escrow Account regulatory principles ensuring funds are held in third-party fiduciary safeholds.
   - Arbitration benchmarks reflect the Indian Arbitration and Conciliation Act framework.

---

## 6. Detailed Subsystem Specifications

### 6.1 Bidding & Marketplace Subsystem (Suraj Kumar Thakur)
- **Commissioning Console (Client):** Input fields for title, category, budget (₹), delivery SLA (days), and required skills. Form submission writes directly to `DB.jobs` in `localStorage` and publishes a `REQUISITION_POSTED` audit record.
- **Requisition Review (Client):** Displays all incoming bids submitted by freelancers, detailing bid amounts, delivery timelines, and proposals, with a single-click "Award Contract" confirmation.
- **Proposal Bid Slip (Freelancer):** Sticky interactive card on the freelancer feed. As the freelancer enters their bid amount, a mathematical listener dynamically computes:
  $$\text{Gross Bid} = B$$
  $$\text{Platform Fee (10\%)} = 0.10 \times B$$
  $$\text{Net Take-Home Pay} = B - 0.10 \times B$$
- **Tender Feed (Freelancer):** Filterable list supporting category pills and budget sliders, enabling instant selection of requisitions into the active bid slip.

### 6.2 Milestone Escrow Vault Subsystem (Sujal)
Operates as a four-stage finite state machine:
```text
[PENDING_FUNDING] ──(Deposit ₹)──► [IN_ESCROW] ──(Submit Work)──► [UNDER_REVIEW] ──(Approve)──► [RELEASED]
        │                                                                │
        └───────────────────────────(Raise Dispute)──────────────────────┴──────────────────► [DISPUTED]
```
- **Fiduciary Locking:** Funds remain in `IN_ESCROW` until deliverables are supplied by the freelancer.
- **Dispute Bridge:** If work drifts from specifications, the client can initiate a dispute, freezing the funds and routing the case to the Dispute Board.

### 6.3 Dispute Resolution Board Subsystem (Uddalak)
- **Evidentiary Dossier (#DIS-404):** Displays contested milestone details, reference contract ID, contested amount in `₹`, and the filing party.
- **Arguments Timeline:** Interactive timeline displaying submissions and evidence file attachments from both parties.
- **Arbitrator Verdict Console:** Role-gated to the Arbitrator (`admin@apex.com`), allowing legally binding settlement execution:
  - *Execute Verdict: Refund Client* &rarr; dispatches funds back to client safehold.
  - *Execute Verdict: Release to Freelancer* &rarr; dispatches funds to freelancer bank account.

### 6.4 Cryptographic Audit Ledger Subsystem (Suraj Kumar Thakur)
- **Account-Specific Filtering:** Rather than a generic log, the ledger detects the active persona and renders only relevant events:
  - *Client:* Tenders posted, bids received, contracts awarded, escrow deposits paid, and releases.
  - *Freelancer:* Proposals submitted, 10% fee deductions, contracts won, deliverables uploaded, and bank payouts received.
  - *Authority:* Case dockets received, evidence evaluated, and binding arbitration verdicts executed.
- **Interactive Controls:** Live Bento stat cards (Account Persona, Financial Capital Tracked in `₹`, Compliance Status) and a 1-click filter toggle (`My Account Records` vs. `Full Network Ledger`).
- **Cryptographic Validation:** Each row features a SHA-256 state hash slice validating block integrity.

---

## 7. Decoupled Event-Driven Communication

The application achieves decoupled coupling through native browser `CustomEvent` dispatches:

```javascript
// 1. Contract Awarded (Marketplace -> Escrow & Ledger)
window.dispatchEvent(new CustomEvent('contractAwarded', {
  detail: { jobId, contractId, title, amount, freelancer, client, timestamp }
}));

// 2. Dispute Initiated (Escrow -> Dispute Board & Ledger)
window.dispatchEvent(new CustomEvent('disputeInitiated', {
  detail: { milestoneId, contractId, title, amount, initiator, timestamp }
}));

// 3. Dispute Resolved (Dispute Board -> Escrow & Ledger)
window.dispatchEvent(new CustomEvent('disputeResolved', {
  detail: { caseId, contractId, milestoneId, outcome, timestamp }
}));

// 4. Audit Logged (All Modules -> Audit Ledger)
window.dispatchEvent(new CustomEvent('auditLogged', {
  detail: { action, actor, role, details, amount, timestamp }
}));
```

---

## 8. Verification & Execution Instructions

### 8.1 Local Execution
Clone the repository and run using Python's standard HTTP server:
```powershell
# Step 1: Clone repository
git clone https://github.com/Thakursuraj999/ApexArbitri.git
cd ApexArbitri

# Step 2: Launch local server
python -m http.server 5500

# Step 3: Open in browser
# Landing Page:  http://localhost:5500/index.html
# Auth Gateway:  http://localhost:5500/login.html
# Dashboard:     http://localhost:5500/dashboard.html
```

### 8.2 Testing Scenarios
1. **Client Tender & Award Flow:**
   - Log in as `client@veritas.com` (`admin123`).
   - Post a requisition: "Autonomous AI Agent Workflow Engine" with budget `₹80,000`.
   - Observe immediate appearance in "My Commissioned Requisitions".
   - Award an open bid to Devin Vance; verify contract award alert and Escrow safehold funding.
2. **Freelancer Bid & Fee Math Flow:**
   - Log in as `devin@apex.com` (`dev123`).
   - Click any job in the left feed; observe auto-population in the sticky proposal card.
   - Enter a bid of `₹50,000`; verify real-time deduction of `₹5,000` (10%) and net pay of `₹45,000`.
   - Submit proposal; observe dynamic insertion into requisition bids.
3. **Arbitrator Verdict Flow:**
   - Log in as `admin@apex.com` (`super123`).
   - Switch to **Dispute Board** tab; select Case `#DIS-404`.
   - Inspect evidence arguments; click **Execute Verdict: Refund Client**.
   - Verify milestone settlement in **Milestone Escrow** and check recorded verdict in **Audit Ledger**.

---

## 9. Conclusion

**ApexArbitri** successfully demonstrates that a high-fidelity, production-grade freelance marketplace and escrow protocol can be engineered entirely on the client side using pure web technologies. By decoupling marketplace discovery, milestone escrow, dispute arbitration, and audit verification into modular, event-driven components, the platform resolves the critical trust, fee transparency, and custodial deficits of traditional platforms.

The project satisfies all academic parameters of **GLA University Mini Project–1**, exhibiting rigorous front-end engineering, responsive Bento UI aesthetics, complete Indian Standards compliance, and deterministic state-machine integrity.

---

### End of Project Report
*Submitted in partial fulfillment of the requirements for Mini Project–1 at GLA University.*
