/**
 * ApexArbitri — Central State Engine & Client-Side Controller
 * GLA University Mini Project-1 | Multi-Page Routing Architecture
 * Pure Vanilla JavaScript (ES6+) with localStorage & CustomEvent Bridge
 */

(() => {
  'use strict';

  // =========================================================================
  // 1. DEFAULT SEED REGISTRY & REQUISITIONS
  // =========================================================================

  const PRESET_USERS = {
    "client@veritas.com": {
      pass: "admin123",
      role: "client",
      name: "Veritas Enterprises LLC",
      initials: "CLI"
    },
    "devin@apex.com": {
      pass: "dev123",
      role: "freelancer",
      name: "Devin Vance",
      initials: "DEV"
    },
    "admin@apex.com": {
      pass: "super123",
      role: "authority",
      name: "Apex Arbitrator",
      initials: "ARB"
    }
  };

  const SEED_REQUISITIONS = [
    {
      id: "req-101",
      title: "Cross-Platform Fintech Mobile App with Biometric Auth & Stripe",
      category: "Dev & IT",
      type: "Fixed-Price",
      budget: 42000,
      days: 21,
      postedAt: "2 hours ago",
      timestamp: Date.now() - 2 * 3600 * 1000,
      skills: ["Flutter", "Node.js", "Stripe API", "Biometric Auth"],
      scope: "Deliver production-grade decentralized payment mobile application with biometric authorization and encrypted local credential vault.",
      clientName: "Veritas Enterprises LLC",
      clientEmail: "client@veritas.com",
      clientRating: 4.95,
      clientReviews: 28,
      status: "OPEN",
      awardedTo: null,
      bids: [
        {
          id: "bid-201",
          freelancerName: "Devin Vance",
          freelancerEmail: "devin@apex.com",
          amount: 40000,
          fee: 4000,
          netPay: 36000,
          days: 18,
          pitch: "Lead Mobile Architect with 4+ enterprise Flutter fintech deployments. Clean architecture with automated test coverage guaranteed.",
          timestamp: Date.now() - 3600 * 1000,
          status: "PENDING"
        }
      ]
    },
    {
      id: "req-102",
      title: "Enterprise Zero-Trust SOC Cloud Architecture & AWS Hardening",
      category: "Cybersecurity",
      type: "Fixed-Price",
      budget: 75000,
      days: 30,
      postedAt: "4 hours ago",
      timestamp: Date.now() - 4 * 3600 * 1000,
      skills: ["AWS", "Terraform", "Zero-Trust", "Kubernetes"],
      scope: "Audit and architect defense-in-depth security boundaries on multi-region AWS infrastructure including EKS network policies and GuardDuty.",
      clientName: "AetherSec Systems",
      clientEmail: "client@veritas.com",
      clientRating: 4.98,
      clientReviews: 41,
      status: "OPEN",
      awardedTo: null,
      bids: []
    },
    {
      id: "req-103",
      title: "Glassmorphic Bento UI Design System for Web3 SaaS Platform",
      category: "Design & Creative",
      type: "Fixed-Price",
      budget: 32000,
      days: 14,
      postedAt: "6 hours ago",
      timestamp: Date.now() - 6 * 3600 * 1000,
      skills: ["Figma", "Design Systems", "Bento UI", "Tailwind CSS"],
      scope: "Comprehensive 40+ screen Bento Box layout system with light/dark tokens, responsive grids, and interactive prototype specifications.",
      clientName: "OmniLayer Labs",
      clientEmail: "client@veritas.com",
      clientRating: 4.88,
      clientReviews: 19,
      status: "OPEN",
      awardedTo: null,
      bids: []
    },
    {
      id: "req-104",
      title: "Retrieval-Augmented Generation (RAG) Pipeline with Vector DB",
      category: "AI Services",
      type: "Hourly",
      budget: 650,
      days: 45,
      postedAt: "1 day ago",
      timestamp: Date.now() - 24 * 3600 * 1000,
      skills: ["Python", "LangChain", "Vector DB", "OpenAI API"],
      scope: "Engineer enterprise streaming document question-answering pipeline using LangChain, Pinecone vector embeddings, and reranking evaluation.",
      clientName: "CognitivePulse Analytics",
      clientEmail: "client@veritas.com",
      clientRating: 4.92,
      clientReviews: 34,
      status: "OPEN",
      awardedTo: null,
      bids: []
    }
  ];

  // =========================================================================
  // 1.1 SEED AUDIT LOGS (INDIAN STANDARDS COMPLIANT)
  // =========================================================================

  const SEED_AUDIT_LOGS = [
    // --- CLIENT PERSONA AUDIT RECORDS (client@veritas.com) ---
    {
      id: "log-c101",
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
      action: "ESCROW_DEPOSIT",
      actor: "client@veritas.com",
      role: "client",
      details: "Client deposited ₹36,000 via NetBanking (UPI/NEFT) into Escrow Safehold Vault for Contract #CON-7801.",
      metadata: { clientEmail: "client@veritas.com", amount: 36000, contractId: "CON-7801", role: "client" },
      hash: "0x8f4a21e9c71b4a390...sha256"
    },
    {
      id: "log-c102",
      timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
      action: "CONTRACT_AWARDED",
      actor: "client@veritas.com",
      role: "client",
      details: "Client awarded contract 'Enterprise Zero-Trust SOC Cloud Architecture' to Devin Vance (devin@apex.com) for ₹75,000. Escrow safehold FUNDED & locked.",
      metadata: { clientEmail: "client@veritas.com", freelancerEmail: "devin@apex.com", amount: 75000, role: "client" },
      hash: "0x4b7e8912d09a721c5...sha256"
    },
    {
      id: "log-c103",
      timestamp: new Date(Date.now() - 3600000 * 6).toISOString(),
      action: "REQUISITION_POSTED",
      actor: "client@veritas.com",
      role: "client",
      details: "Client published tender requisition: 'Enterprise Zero-Trust SOC Cloud Architecture & AWS Hardening' with approved budget ₹75,000 (30 days delivery SLA).",
      metadata: { clientEmail: "client@veritas.com", amount: 75000, role: "client" },
      hash: "0x1d6a992bc014897ff...sha256"
    },
    {
      id: "log-c104",
      timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
      action: "ESCROW_RELEASED",
      actor: "client@veritas.com",
      role: "client",
      details: "Client verified Milestone M-1. Approved & released payment of ₹12,000 to Arjun Mehta via RBI-compliant banking rails.",
      metadata: { clientEmail: "client@veritas.com", amount: 12000, milestoneId: "M-1", role: "client" },
      hash: "0x9c3e1104d55ab8821...sha256"
    },
    {
      id: "log-c105",
      timestamp: new Date(Date.now() - 3600000 * 22).toISOString(),
      action: "DISPUTE_FILED",
      actor: "client@veritas.com",
      role: "client",
      details: "Client filed formal dispute on Milestone M-2 (Contested: ₹1,600). Evidentiary freeze enacted under Indian Arbitration & Conciliation Act guidelines.",
      metadata: { clientEmail: "client@veritas.com", amount: 1600, milestoneId: "M-2", role: "client" },
      hash: "0x77ab4901fc33089d1...sha256"
    },
    {
      id: "log-c106",
      timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
      action: "USER_AUTHENTICATED",
      actor: "client@veritas.com",
      role: "client",
      details: "Client session authenticated from New Delhi, India via Two-Factor Security Protocol.",
      metadata: { clientEmail: "client@veritas.com", role: "client" },
      hash: "0x2e8f199cb4819aa30...sha256"
    },

    // --- FREELANCER PERSONA AUDIT RECORDS (devin@apex.com) ---
    {
      id: "log-f201",
      timestamp: new Date(Date.now() - 3600000 * 3).toISOString(),
      action: "PROPOSAL_SUBMITTED",
      actor: "devin@apex.com",
      role: "freelancer",
      details: "Freelancer placed proposal bid of ₹72,000 (10% Fee: ₹7,200 | Net Take-Home Pay: ₹64,800) on 'Enterprise Zero-Trust SOC Cloud Architecture'.",
      metadata: { freelancerEmail: "devin@apex.com", amount: 72000, fee: 7200, netPay: 64800, role: "freelancer" },
      hash: "0x3f5c9018ab7e20491...sha256"
    },
    {
      id: "log-f202",
      timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
      action: "CONTRACT_AWARDED",
      actor: "client@veritas.com",
      role: "client",
      details: "Client awarded contract 'Enterprise Zero-Trust SOC Cloud Architecture' to Devin Vance (devin@apex.com) for ₹75,000. Escrow safehold locked by client.",
      metadata: { clientEmail: "client@veritas.com", freelancerEmail: "devin@apex.com", amount: 75000, role: "freelancer" },
      hash: "0x4b7e8912d09a721c5...sha256"
    },
    {
      id: "log-f203",
      timestamp: new Date(Date.now() - 3600000 * 8).toISOString(),
      action: "WORK_SUBMITTED",
      actor: "devin@apex.com",
      role: "freelancer",
      details: "Freelancer uploaded completed production deliverables for Milestone M-2 ('Plaid & Stripe API Payment Orchestration') for client verification.",
      metadata: { freelancerEmail: "devin@apex.com", milestoneId: "M-2", role: "freelancer" },
      hash: "0x6d1a9028ef34892bc...sha256"
    },
    {
      id: "log-f204",
      timestamp: new Date(Date.now() - 3600000 * 16).toISOString(),
      action: "PAYMENT_RECEIVED",
      actor: "devin@apex.com",
      role: "freelancer",
      details: "Escrow disbursement of ₹12,000 successfully settled into registered Indian bank account (HDFC Bank IFSC: HDFC0001234).",
      metadata: { freelancerEmail: "devin@apex.com", amount: 12000, role: "freelancer" },
      hash: "0x89ab1143c98ef2014...sha256"
    },
    {
      id: "log-f205",
      timestamp: new Date(Date.now() - 3600000 * 20).toISOString(),
      action: "EVIDENCE_SUBMITTED",
      actor: "devin@apex.com",
      role: "freelancer",
      details: "Submitted technical build logs and webhook signature documentation to Tribunal for Dispute #DIS-404.",
      metadata: { freelancerEmail: "devin@apex.com", caseId: "DIS-404", role: "freelancer" },
      hash: "0x5e2b8109aa776c401...sha256"
    },
    {
      id: "log-f206",
      timestamp: new Date(Date.now() - 3600000 * 25).toISOString(),
      action: "USER_AUTHENTICATED",
      actor: "devin@apex.com",
      role: "freelancer",
      details: "Freelancer session authenticated from Bengaluru, Karnataka, India via verified IP address.",
      metadata: { freelancerEmail: "devin@apex.com", role: "freelancer" },
      hash: "0x11ab499c8e223011a...sha256"
    },

    // --- AUTHORITY PERSONA AUDIT RECORDS (admin@apex.com) ---
    {
      id: "log-a301",
      timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
      action: "TRIBUNAL_VERDICT",
      actor: "admin@apex.com",
      role: "authority",
      details: "Tribunal Arbitrator executed binding settlement on Case #DIS-404. Dispatched refund order of ₹1,600 to Client under Indian Arbitral Bench jurisdiction.",
      metadata: { caseId: "DIS-404", amount: 1600, verdict: "REFUND", role: "authority" },
      hash: "0x99fe4412ab300298d...sha256"
    },
    {
      id: "log-a302",
      timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
      action: "DISPUTE_DOCKETED",
      actor: "admin@apex.com",
      role: "authority",
      details: "Case File #DIS-404 officially docketed for Contract #CON-7801 (Contested Amount: ₹1,600). Milestone safehold frozen.",
      metadata: { caseId: "DIS-404", amount: 1600, role: "authority" },
      hash: "0x44ab8811ee902341b...sha256"
    },
    {
      id: "log-a303",
      timestamp: new Date(Date.now() - 3600000 * 15).toISOString(),
      action: "EVIDENCE_REVIEWED",
      actor: "admin@apex.com",
      role: "authority",
      details: "Cross-examined evidence arguments from Client (client@veritas.com) and Freelancer (devin@apex.com) under Indian Arbitration & Conciliation Act guidelines.",
      metadata: { caseId: "DIS-404", role: "authority" },
      hash: "0x77bb2299aa110488e...sha256"
    },
    {
      id: "log-a304",
      timestamp: new Date(Date.now() - 3600000 * 26).toISOString(),
      action: "USER_AUTHENTICATED",
      actor: "admin@apex.com",
      role: "authority",
      details: "Authorized Tribunal Arbitrator session initiated from Mumbai Arbitral Bench, India.",
      metadata: { role: "authority" },
      hash: "0x00ff8822cc449911b...sha256"
    }
  ];

  // =========================================================================
  // 2. CENTRAL DATA STORE (DATABASE EMULATOR)
  // =========================================================================

  const DB = {
    users: {},
    jobs: [],
    logs: [],

    init() {
      // 1. Users registry
      const storedUsers = localStorage.getItem('apex_users');
      if (storedUsers) {
        try {
          this.users = JSON.parse(storedUsers);
        } catch (e) {
          this.users = { ...PRESET_USERS };
          this.saveUsers();
        }
      } else {
        this.users = { ...PRESET_USERS };
        this.saveUsers();
      }

      // 2. Jobs store with INR currency migration check
      const currentCurrency = localStorage.getItem('apex_currency');
      if (currentCurrency !== 'INR') {
        this.jobs = [...SEED_REQUISITIONS];
        this.saveJobs();
        localStorage.setItem('apex_currency', 'INR');
      } else {
        const storedJobs = localStorage.getItem('apex_jobs');
        if (storedJobs) {
          try {
            this.jobs = JSON.parse(storedJobs);
          } catch (e) {
            this.jobs = [...SEED_REQUISITIONS];
            this.saveJobs();
          }
        } else {
          this.jobs = [...SEED_REQUISITIONS];
          this.saveJobs();
        }
      }

      // 3. Audit ledger with Indian Standards migration check
      const currentLedgerVer = localStorage.getItem('apex_audit_version');
      if (currentLedgerVer !== 'v2_inr') {
        this.logs = [...SEED_AUDIT_LOGS];
        this.saveLogs();
        localStorage.setItem('apex_audit_version', 'v2_inr');
      } else {
        const storedLogs = localStorage.getItem('apex_audit_ledger');
        if (storedLogs) {
          try {
            this.logs = JSON.parse(storedLogs);
          } catch (e) {
            this.logs = [...SEED_AUDIT_LOGS];
            this.saveLogs();
          }
        } else {
          this.logs = [...SEED_AUDIT_LOGS];
          this.saveLogs();
        }
      }
    },

    saveUsers() {
      localStorage.setItem('apex_users', JSON.stringify(this.users));
    },

    saveJobs() {
      localStorage.setItem('apex_jobs', JSON.stringify(this.jobs));
    },

    saveLogs() {
      localStorage.setItem('apex_audit_ledger', JSON.stringify(this.logs));
    },

    addJob(job) {
      this.jobs.unshift(job);
      this.saveJobs();
      this.appendAuditLog(
        "REQUISITION_POSTED",
        job.clientEmail,
        `Client published tender requisition: '${job.title}' with approved budget ₹${job.budget.toLocaleString('en-IN')} (${job.days} days delivery SLA).`,
        { amount: job.budget, clientEmail: job.clientEmail, jobId: job.id, role: "client" }
      );
    },

    addBid(jobId, bid) {
      const job = this.jobs.find(j => j.id === jobId);
      if (!job) return false;
      if (!job.bids) job.bids = [];
      job.bids.unshift(bid);
      this.saveJobs();
      this.appendAuditLog(
        "PROPOSAL_SUBMITTED",
        bid.freelancerEmail,
        `Freelancer placed proposal bid of ₹${bid.amount.toLocaleString('en-IN')} (10% Fee: ₹${bid.fee.toLocaleString('en-IN')} | Net Take-Home Pay: ₹${bid.netPay.toLocaleString('en-IN')}) on '${job.title}'.`,
        { amount: bid.amount, fee: bid.fee, netPay: bid.netPay, freelancerEmail: bid.freelancerEmail, clientEmail: job.clientEmail, jobId: job.id, role: "freelancer" }
      );
      return true;
    },

    awardJob(jobId, bidId) {
      const job = this.jobs.find(j => j.id === jobId);
      if (!job) return null;
      const bid = job.bids.find(b => b.id === bidId);
      if (!bid) return null;

      job.status = "AWARDED";
      job.awardedTo = bid.freelancerName;
      bid.status = "AWARDED";

      this.saveJobs();

      const contractId = "CON-" + Math.floor(1000 + Math.random() * 9000);

      // Append audit log with Indian standard formatting
      this.appendAuditLog(
        "CONTRACT_AWARDED",
        job.clientEmail,
        `Client awarded contract #${contractId} to '${bid.freelancerName}' (${bid.freelancerEmail}) for ₹${bid.amount.toLocaleString('en-IN')}. Escrow safehold FUNDED & locked.`,
        {
          contractId,
          amount: bid.amount,
          clientEmail: job.clientEmail,
          freelancerEmail: bid.freelancerEmail,
          freelancerName: bid.freelancerName,
          jobId: job.id,
          role: "client"
        }
      );

      // Dispatch decoupled CustomEvents
      window.dispatchEvent(new CustomEvent('contractAwarded', {
        detail: {
          jobId: job.id,
          contractId,
          title: job.title,
          amount: bid.amount,
          freelancer: bid.freelancerName,
          client: job.clientEmail,
          timestamp: new Date().toISOString()
        }
      }));

      return { job, bid };
    },

    appendAuditLog(action, actor, details, metadata = {}) {
      const pseudoHash = "0x" + Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10);
      const logEntry = {
        id: "log-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        timestamp: new Date().toISOString(),
        action,
        actor,
        role: metadata.role || (actor.includes('client') ? 'client' : actor.includes('dev') ? 'freelancer' : actor.includes('admin') ? 'authority' : 'client'),
        details,
        metadata: { ...metadata },
        hash: pseudoHash.substring(0, 18) + "...sha256"
      };
      this.logs.unshift(logEntry);
      this.saveLogs();

      window.dispatchEvent(new CustomEvent('auditLogged', {
        detail: { ...logEntry, _persisted: true }
      }));
    }
  };

  // =========================================================================
  // 3. SESSION MANAGER (SESSIONSTORAGE & LOCALSTORAGE)
  // =========================================================================

  const ApexSession = {
    get() {
      try {
        const session = sessionStorage.getItem('apex_active_session') || localStorage.getItem('apex_active_session');
        if (session) return JSON.parse(session);
      } catch (e) {
        return null;
      }
      return null;
    },

    set(user, remember = false) {
      const payload = JSON.stringify(user);
      sessionStorage.setItem('apex_active_session', payload);
      if (remember) {
        localStorage.setItem('apex_active_session', payload);
      } else {
        localStorage.removeItem('apex_active_session');
      }
    },

    clear() {
      sessionStorage.removeItem('apex_active_session');
      localStorage.removeItem('apex_active_session');
    },

    requireAuth() {
      const user = this.get();
      if (!user) {
        window.location.replace('login.html');
        return null;
      }
      return user;
    }
  };

  // =========================================================================
  // 4. TOAST NOTIFICATIONS
  // =========================================================================

  const ApexToast = {
    container: null,

    init() {
      this.container = document.getElementById('toast-stack');
      if (!this.container) {
        this.container = document.createElement('div');
        this.container.id = 'toast-stack';
        this.container.className = 'toast-stack';
        document.body.appendChild(this.container);
      }
    },

    show(message, type = 'info') {
      this.init();
      const pill = document.createElement('div');
      pill.className = `toast-pill-item toast-${type}`;
      const icon = type === 'success' ? 'ti-circle-check' : 'ti-info-circle';

      pill.innerHTML = `
        <i class="ti ${icon}" style="font-size: 1.15rem;"></i>
        <span>${escapeHTML(message)}</span>
      `;

      this.container.appendChild(pill);

      setTimeout(() => {
        pill.style.opacity = '0';
        pill.style.transform = 'translateY(16px)';
        pill.style.transition = 'all 240ms ease';
        setTimeout(() => pill.remove(), 260);
      }, 3500);
    }
  };

  // =========================================================================
  // 5. LOGIN.HTML CONTROLLER (SPLIT AUTH GATEWAY)
  // =========================================================================

  const LoginController = {
    init() {
      const signinForm = document.getElementById('signin-form');
      const signupForm = document.getElementById('signup-form');
      const forgotForm = document.getElementById('forgot-form');

      if (!signinForm && !signupForm && !forgotForm) return; // Not on login.html

      // 1. URL Parameter Parser
      const urlParams = new URLSearchParams(window.location.search);
      const viewParam = urlParams.get('view');
      const roleParam = urlParams.get('role');

      if (roleParam) {
        const signupRoleEl = document.getElementById('signup-role');
        if (signupRoleEl) signupRoleEl.value = roleParam;
      }

      if (viewParam === 'signup' || roleParam) {
        this.switchView('signup');
      } else {
        this.switchView('signin');
      }

      // 2. Form Submissions
      if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleSignin();
        });
      }

      if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleSignup();
        });
      }

      if (forgotForm) {
        forgotForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleForgotPassword();
        });
      }
    },

    switchView(viewName) {
      const signinView = document.getElementById('view-signin');
      const signupView = document.getElementById('view-signup');
      const forgotView = document.getElementById('view-forgot');
      const signinBtn = document.getElementById('tab-signin-btn');
      const signupBtn = document.getElementById('tab-signup-btn');
      const alertBox = document.getElementById('auth-error-alert');

      if (alertBox) alertBox.classList.add('d-none');

      if (viewName === 'signin') {
        if (signinView) signinView.classList.remove('d-none');
        if (signupView) signupView.classList.add('d-none');
        if (forgotView) forgotView.classList.add('d-none');
        if (signinBtn) signinBtn.classList.add('active');
        if (signupBtn) signupBtn.classList.remove('active');
      } else if (viewName === 'signup') {
        if (signinView) signinView.classList.add('d-none');
        if (signupView) signupView.classList.remove('d-none');
        if (forgotView) forgotView.classList.add('d-none');
        if (signinBtn) signinBtn.classList.remove('active');
        if (signupBtn) signupBtn.classList.add('active');
      } else if (viewName === 'forgot') {
        if (signinView) signinView.classList.add('d-none');
        if (signupView) signupView.classList.add('d-none');
        if (forgotView) forgotView.classList.remove('d-none');
        if (signinBtn) signinBtn.classList.remove('active');
        if (signupBtn) signupBtn.classList.remove('active');
      }
    },

    fillDemo(email, pass) {
      const emailEl = document.getElementById('signin-email');
      const passEl = document.getElementById('signin-password');
      if (emailEl) emailEl.value = email;
      if (passEl) passEl.value = pass;
      this.handleSignin();
    },

    handleSignin() {
      const email = document.getElementById('signin-email').value.trim().toLowerCase();
      const pass = document.getElementById('signin-password').value;
      const remember = document.getElementById('remember-me-checkbox')?.checked || false;
      const alertBox = document.getElementById('auth-error-alert');

      const user = DB.users[email];
      if (!user || user.pass !== pass) {
        if (alertBox) {
          alertBox.textContent = "Access Denied: Invalid Security Hash or Password Code.";
          alertBox.classList.remove('d-none');
        }
        return;
      }

      const activeUser = { ...user, email };
      ApexSession.set(activeUser, remember);
      const city = user.role === 'client' ? 'New Delhi' : user.role === 'freelancer' ? 'Bengaluru, Karnataka' : 'Mumbai Arbitral Bench';
      DB.appendAuditLog(
        "USER_AUTHENTICATED",
        email,
        `Session authenticated for persona '${user.role.toUpperCase()}' from ${city}, India via Two-Factor Security Protocol.`,
        { role: user.role, clientEmail: user.role === 'client' ? email : undefined, freelancerEmail: user.role === 'freelancer' ? email : undefined }
      );
      window.location.replace('dashboard.html');
    },

    handleSignup() {
      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim().toLowerCase();
      const role = document.getElementById('signup-role').value;
      const pass = document.getElementById('signup-password').value;
      const alertBox = document.getElementById('auth-error-alert');

      if (!name || !email || !pass) {
        if (alertBox) {
          alertBox.textContent = "Please fill in all mandatory credential codes.";
          alertBox.classList.remove('d-none');
        }
        return;
      }

      if (DB.users[email]) {
        if (alertBox) {
          alertBox.textContent = "This email is already registered in client-side memory.";
          alertBox.classList.remove('d-none');
        }
        return;
      }

      const initials = name.split(' ').map(n => n[0]).join('').substring(0, 3).toUpperCase() || 'USR';
      const newUser = { name, pass, role, initials };
      DB.users[email] = newUser;
      DB.saveUsers();
      DB.appendAuditLog("USER_REGISTERED", email, `Created new '${role.toUpperCase()}' persona for ${name}`);

      this.switchView('signin');
      const signinEmail = document.getElementById('signin-email');
      if (signinEmail) signinEmail.value = email;
      ApexToast.show(`Account created for ${name}! Please sign in.`, 'success');
    },

    handleForgotPassword() {
      const email = document.getElementById('forgot-email').value.trim().toLowerCase();
      const newPass = document.getElementById('forgot-new-pass').value;
      const alertBox = document.getElementById('auth-error-alert');

      if (!DB.users[email]) {
        if (alertBox) {
          alertBox.textContent = "No authorized profile found matching this email address.";
          alertBox.classList.remove('d-none');
        }
        return;
      }

      DB.users[email].pass = newPass;
      DB.saveUsers();
      DB.appendAuditLog("PASSWORD_OVERRIDE", email, "Security password code reset via override flow");

      this.switchView('signin');
      const signinEmail = document.getElementById('signin-email');
      if (signinEmail) signinEmail.value = email;
      ApexToast.show("Password updated successfully! Sign in with your new code.", 'success');
    }
  };

  // =========================================================================
  // 6. DASHBOARD.HTML CONTROLLER (ROLE-BASED HUB & MODULE TABS)
  // =========================================================================

  const DashboardController = {
    user: null,
    targetBidJob: null,
    auditFilterMode: 'my',

    init() {
      const dashboardContainer = document.getElementById('dashboard-app-container');
      if (!dashboardContainer) return; // Not on dashboard.html

      // 1. Session Guard
      this.user = ApexSession.requireAuth();
      if (!this.user) return;

      // 2. Set RBAC body class & dataset
      document.body.classList.remove('role-client', 'role-freelancer', 'role-authority');
      document.body.classList.add(`role-${this.user.role}`);
      document.body.dataset.userRole = this.user.role;

      // 3. Render User Header Profile
      const userNameEl = document.getElementById('header-user-name');
      const userInitialsEl = document.getElementById('header-user-initials');
      const userRolePill = document.getElementById('header-role-pill');

      if (userNameEl) userNameEl.textContent = this.user.name;
      if (userInitialsEl) userInitialsEl.textContent = this.user.initials || 'USR';
      if (userRolePill) {
        userRolePill.textContent = this.user.role.toUpperCase();
        userRolePill.className = `role-badge-pill role-badge-${this.user.role}`;
      }

      // 4. Tab Navigation hooks
      this.initTabs();

      // 5. Initialize Role View
      if (this.user.role === 'client') {
        this.initClientView();
      } else if (this.user.role === 'authority') {
        this.initAuthorityView();
      } else {
        this.initFreelancerView();
      }

      // 6. Initialize Escrow and Dispute sub-modules
      if (window.EscrowModule) window.EscrowModule.render();
      if (window.DisputeModule) window.DisputeModule.render();

      // 7. Render Audit Ledger
      this.renderAuditLedger();

      // 8. Event Bridge Listeners
      window.addEventListener('contractAwarded', (e) => {
        console.log("🔒 Event Captured: contractAwarded", e.detail);
        ApexToast.show(`Contract #${e.detail.contractId} awarded! Escrow safehold funded for ₹${Number(e.detail.amount).toLocaleString('en-IN')}.`, 'success');
        this.renderClientPostedJobs();
        this.renderFreelancerJobFeed();
        this.renderAuditLedger();
        if (window.EscrowModule) window.EscrowModule.render();
      });

      window.addEventListener('auditLogged', (e) => {
        const d = e.detail;
        if (d && !d._persisted) {
          DB.appendAuditLog(d.action, d.actor, d.details, {
            milestoneId: d.milestoneId,
            contractId: d.contractId,
            caseId: d.caseId,
            amount: d.amount,
            clientEmail: d.clientEmail,
            freelancerEmail: d.freelancerEmail,
            role: d.role
          });
        }
        this.renderAuditLedger();
      });
    },

    initTabs() {
      const tabs = [
        { btnId: 'tab-btn-marketplace', panelId: 'panel-marketplace', onShow: () => { } },
        { btnId: 'tab-btn-escrow', panelId: 'escrow-panel', onShow: () => window.EscrowModule?.render() },
        { btnId: 'tab-btn-dispute', panelId: 'dispute-panel', onShow: () => window.DisputeModule?.render() },
        { btnId: 'tab-btn-audit', panelId: 'panel-audit', onShow: () => this.renderAuditLedger() }
      ];

      const activateTab = (targetPanelId) => {
        tabs.forEach(t => {
          const btn = document.getElementById(t.btnId);
          const panel = document.getElementById(t.panelId);
          if (t.panelId === targetPanelId) {
            if (btn) btn.classList.add('active');
            if (panel) panel.classList.remove('d-none');
            try { t.onShow(); } catch (err) { console.warn("Tab onShow error:", err); }
          } else {
            if (btn) btn.classList.remove('active');
            if (panel) panel.classList.add('d-none');
          }
        });
      };

      tabs.forEach(t => {
        const btn = document.getElementById(t.btnId);
        if (btn) {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            activateTab(t.panelId);
          });
        }
      });

      // Filter switchers inside Audit Ledger
      const filterMyBtn = document.getElementById('audit-filter-my-btn');
      const filterAllBtn = document.getElementById('audit-filter-all-btn');
      if (filterMyBtn && filterAllBtn) {
        filterMyBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.auditFilterMode = 'my';
          filterMyBtn.className = 'btn btn-sm btn-royal';
          filterAllBtn.className = 'btn btn-sm btn-royal-outline';
          this.renderAuditLedger();
        });
        filterAllBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.auditFilterMode = 'all';
          filterAllBtn.className = 'btn btn-sm btn-royal';
          filterMyBtn.className = 'btn btn-sm btn-royal-outline';
          this.renderAuditLedger();
        });
      }

      // Expose globally so inline onclick="window.showWorkspacePanel('panelId')" works seamlessly
      window.showWorkspacePanel = (panelId) => {
        activateTab(panelId);
      };
    },

    initAuthorityView() {
      // Authority tribunal officer view
      if (window.EscrowModule) window.EscrowModule.render();
      if (window.DisputeModule) window.DisputeModule.render();
    },

    // --- CLIENT WORKSPACE LOGIC ---
    initClientView() {
      const postForm = document.getElementById('client-post-requisition-form');
      if (postForm) {
        postForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleClientPostRequisition();
        });
      }
      this.renderClientPostedJobs();
    },

    handleClientPostRequisition() {
      const title = document.getElementById('post-req-title').value.trim();
      const category = document.getElementById('post-req-category').value;
      const budget = parseFloat(document.getElementById('post-req-budget').value) || 1000;
      const days = parseInt(document.getElementById('post-req-days').value, 10) || 14;
      const skillsRaw = document.getElementById('post-req-skills').value.trim();
      const scope = document.getElementById('post-req-scope').value.trim();

      const skills = skillsRaw.split(',').map(s => s.trim()).filter(Boolean);

      const newJob = {
        id: "req-" + Date.now(),
        title,
        category,
        type: "Fixed-Price",
        budget,
        days,
        postedAt: "Just now",
        timestamp: Date.now(),
        skills: skills.length ? skills : ["Web Development"],
        scope,
        clientName: this.user.name,
        clientEmail: this.user.email,
        clientRating: 5.0,
        clientReviews: 1,
        status: "OPEN",
        awardedTo: null,
        bids: []
      };

      DB.addJob(newJob);
      document.getElementById('client-post-requisition-form').reset();
      this.renderClientPostedJobs();
      ApexToast.show("Requisition published to Escrow network!", 'success');
    },

    renderClientPostedJobs() {
      const container = document.getElementById('client-requisitions-feed');
      if (!container) return;

      const myJobs = DB.jobs.filter(j => j.clientEmail === this.user.email || j.clientName === "Veritas Enterprises LLC");

      if (myJobs.length === 0) {
        container.innerHTML = `
          <div class="bento-card text-center py-5">
            <i class="ti ti-briefcase-off text-muted mb-2" style="font-size: 2.5rem;"></i>
            <h3 class="h6 mb-1">No Active Requisitions</h3>
            <p class="text-muted small mb-0">Post a project on the left to attract verified developer bids.</p>
          </div>
        `;
        return;
      }

      const html = myJobs.map(job => {
        const bids = job.bids || [];
        const isAwarded = job.status === "AWARDED";

        let bidsListHTML = '';
        if (bids.length === 0) {
          bidsListHTML = `<div class="p-3 rounded border bg-light text-center small text-muted">No developer bids submitted yet.</div>`;
        } else {
          bidsListHTML = bids.map(bid => {
            const bidAwarded = bid.status === "AWARDED";
            return `
              <div class="bid-item-card ${bidAwarded ? 'is-awarded' : ''}">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <strong class="d-block text-dark">${escapeHTML(bid.freelancerName)}</strong>
                    <span class="small text-muted mono">${escapeHTML(bid.freelancerEmail)} &bull; ${bid.days} days delivery</span>
                  </div>
                  <div class="text-end">
                    <strong class="mono text-primary fs-6">₹${bid.amount.toLocaleString()}</strong>
                    <div class="small text-success mono">Net Pay: ₹${bid.netPay.toLocaleString()}</div>
                  </div>
                </div>
                <p class="small text-slate mb-3">${escapeHTML(bid.pitch)}</p>
                <div class="d-flex justify-content-end">
                  ${bidAwarded
                ? `<span class="badge bg-success py-2 px-3 mono"><i class="ti ti-shield-check"></i> Escrow Funded &amp; Awarded</span>`
                : `<button class="btn btn-sm btn-royal btn-award-action" data-job-id="${job.id}" data-bid-id="${bid.id}" data-name="${escapeHTML(bid.freelancerName)}" data-amount="${bid.amount}">
                         <i class="ti ti-shield-check"></i> Award Contract
                       </button>`
              }
                </div>
              </div>
            `;
          }).join('');
        }

        return `
          <article class="job-item-card">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
              <div>
                <span class="badge bg-light text-primary border mb-1">${escapeHTML(job.category)}</span>
                <h3 class="h5 mb-1">${escapeHTML(job.title)}</h3>
                <span class="small text-muted mono">Budget: <strong>₹${job.budget.toLocaleString()}</strong> &bull; Timeline: ${job.days} days</span>
              </div>
              <div>
                ${isAwarded
            ? `<span class="badge bg-success mono"><i class="ti ti-lock"></i> Awarded to ${escapeHTML(job.awardedTo)}</span>`
            : `<span class="badge bg-light text-dark border mono">Accepting Bids</span>`
          }
              </div>
            </div>
            <p class="small text-muted mb-3">${escapeHTML(job.scope)}</p>
            <div class="border-top pt-3">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="fw-bold small text-uppercase tracking-wider text-muted">
                  <i class="ti ti-file-text"></i> Submitted Proposals (${bids.length})
                </span>
              </div>
              <div class="d-flex flex-column gap-2">
                ${bidsListHTML}
              </div>
            </div>
          </article>
        `;
      }).join('');

      container.innerHTML = html;

      // Attach Award Contract confirmation prompts
      container.querySelectorAll('.btn-award-action').forEach(btn => {
        btn.addEventListener('click', () => {
          const jobId = btn.getAttribute('data-job-id');
          const bidId = btn.getAttribute('data-bid-id');
          const name = btn.getAttribute('data-name');
          const amount = btn.getAttribute('data-amount');

          const confirmed = window.confirm(
            `Are you sure you want to award this contract to ${name} for ₹${parseFloat(amount).toLocaleString()}? This will securely fund the Escrow Safehold.`
          );

          if (confirmed) {
            DB.awardJob(jobId, bidId);
          }
        });
      });
    },

    // --- FREELANCER WORKSPACE LOGIC ---
    initFreelancerView() {
      // Setup Proposal Bid Slip
      const bidAmountInput = document.getElementById('bid-slip-amount');
      if (bidAmountInput) {
        bidAmountInput.addEventListener('input', (e) => {
          this.calculateFee(e.target.value);
        });
      }

      const bidForm = document.getElementById('freelancer-bid-slip-form');
      if (bidForm) {
        bidForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleFreelancerSubmitBid();
        });
      }

      this.renderFreelancerJobFeed();
    },

    calculateFee(amount) {
      const gross = Math.max(0, parseFloat(amount) || 0);
      const fee = gross * 0.10;
      const net = gross - fee;

      const grossEl = document.getElementById('fee-line-gross');
      const feeEl = document.getElementById('fee-line-deduction');
      const netEl = document.getElementById('fee-line-net');

      if (grossEl) grossEl.textContent = `₹${gross.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      if (feeEl) feeEl.textContent = `-₹${fee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      if (netEl) netEl.textContent = `₹${net.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    },

    selectJobForBid(jobId) {
      const job = DB.jobs.find(j => j.id === jobId);
      if (!job) return;

      this.targetBidJob = job;

      const titleEl = document.getElementById('bid-target-job-title');
      const budgetEl = document.getElementById('bid-target-job-budget');
      const amountInput = document.getElementById('bid-slip-amount');
      const daysInput = document.getElementById('bid-slip-days');

      if (titleEl) titleEl.textContent = job.title;
      if (budgetEl) budgetEl.textContent = `₹${job.budget.toLocaleString()}`;
      if (amountInput) {
        amountInput.value = job.budget;
        this.calculateFee(job.budget);
      }
      if (daysInput) daysInput.value = job.days;

      // Scroll bid slip into view
      const slipCard = document.getElementById('sticky-bid-slip-card');
      if (slipCard) slipCard.scrollIntoView({ behavior: 'smooth' });

      ApexToast.show(`Targeting: "${job.title}" for bid submission`, 'info');
    },

    handleFreelancerSubmitBid() {
      if (!this.targetBidJob) {
        alert("Please select a job requisition from the left feed before submitting your bid slip.");
        return;
      }

      const amount = parseFloat(document.getElementById('bid-slip-amount').value) || 0;
      const days = parseInt(document.getElementById('bid-slip-days').value, 10) || 14;
      const pitch = document.getElementById('bid-slip-pitch').value.trim();

      if (amount <= 0) {
        alert("Please enter a valid bid amount.");
        return;
      }

      const fee = amount * 0.10;
      const netPay = amount - fee;

      const newBid = {
        id: "bid-" + Date.now(),
        freelancerName: this.user.name,
        freelancerEmail: this.user.email,
        amount,
        fee,
        netPay,
        days,
        pitch,
        timestamp: Date.now(),
        status: "PENDING"
      };

      DB.addBid(this.targetBidJob.id, newBid);

      document.getElementById('freelancer-bid-slip-form').reset();
      this.calculateFee(0);
      this.targetBidJob = null;
      document.getElementById('bid-target-job-title').textContent = "None Selected (Click a job below)";
      document.getElementById('bid-target-job-budget').textContent = "₹0.00";

      this.renderFreelancerJobFeed();
      ApexToast.show("Proposal bid slip submitted with 10% fee calculation!", 'success');
    },

    renderFreelancerJobFeed() {
      const container = document.getElementById('freelancer-requisitions-feed');
      if (!container) return;

      const jobs = DB.jobs;

      if (jobs.length === 0) {
        container.innerHTML = `
          <div class="bento-card text-center py-5">
            <i class="ti ti-briefcase-off text-muted mb-2" style="font-size: 2.5rem;"></i>
            <h3 class="h6 mb-1">No Open Contracts Found</h3>
          </div>
        `;
        return;
      }

      const html = jobs.map(job => {
        const skillsHTML = job.skills.map(s => `<span class="skill-tag-chip">${escapeHTML(s)}</span>`).join('');
        const bidsCount = job.bids ? job.bids.length : 0;
        const isAwarded = job.status === "AWARDED";
        const budgetBadge = job.type === 'Hourly' ? `₹${job.budget}/hr Hourly` : `₹${job.budget.toLocaleString()} Fixed`;

        return `
          <article class="job-item-card" data-job-id="${job.id}">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
              <div>
                <span class="small text-muted mb-1 d-block"><i class="ti ti-clock"></i> Posted ${escapeHTML(job.postedAt)}</span>
                <h3 class="h5 mb-1">${escapeHTML(job.title)}</h3>
              </div>
              <div class="budget-pill-badge">
                <i class="ti ti-cash"></i> ${budgetBadge}
              </div>
            </div>

            <div class="d-flex flex-wrap align-items-center gap-3 text-muted small mb-2">
              <span><i class="ti ti-category"></i> ${escapeHTML(job.category)}</span>
              <span><i class="ti ti-calendar"></i> ${job.days} days delivery</span>
            </div>

            <p class="small text-slate mb-3">${escapeHTML(job.scope)}</p>

            <div class="d-flex flex-wrap gap-1 mb-3">
              ${skillsHTML}
            </div>

            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 pt-2 border-top">
              <div class="small text-muted">
                <i class="ti ti-discount-check-filled text-success"></i> <strong>${escapeHTML(job.clientName)}</strong> &bull; ${bidsCount} proposals
              </div>
              <div>
                ${isAwarded
            ? `<span class="badge bg-success mono py-2 px-3"><i class="ti ti-shield-check"></i> Award Closed</span>`
            : `<button class="btn btn-sm btn-royal btn-select-job-bid" data-job-id="${job.id}">
                       Target for Bid <i class="ti ti-pencil"></i>
                     </button>`
          }
              </div>
            </div>
          </article>
        `;
      }).join('');

      container.innerHTML = html;

      // Attach Target for Bid buttons
      container.querySelectorAll('.btn-select-job-bid').forEach(btn => {
        btn.addEventListener('click', () => {
          const jobId = btn.getAttribute('data-job-id');
          this.selectJobForBid(jobId);
        });
      });
    },

    // --- AUDIT LEDGER LOGIC (ACCOUNT-SPECIFIC & INDIAN STANDARDS) ---
    renderAuditLedger() {
      const tbody = document.getElementById('audit-ledger-tbody');
      if (!tbody) return;

      const user = this.user || ApexSession.get();
      if (!user) return;

      const allLogs = DB.logs || [];

      // Account relevance filter for the active persona
      const isMyLog = (log) => {
        const uEmail = (user.email || "").toLowerCase();
        const uRole = (user.role || "").toLowerCase();
        const uName = (user.name || "").toLowerCase();

        // 1. Direct actor match
        if (log.actor && log.actor.toLowerCase() === uEmail) return true;

        // 2. Metadata references (client or freelancer involvement)
        if (log.metadata) {
          if (log.metadata.clientEmail && log.metadata.clientEmail.toLowerCase() === uEmail) return true;
          if (log.metadata.freelancerEmail && log.metadata.freelancerEmail.toLowerCase() === uEmail) return true;
        }

        // 3. Detail text references
        const d = (log.details || "").toLowerCase();
        if (d.includes(uEmail)) return true;
        if (uName && d.includes(uName)) return true;

        // 4. Role specific fallback
        if (uRole === 'authority') {
          if (log.role === 'authority' || log.action.includes('DISPUTE') || log.action.includes('TRIBUNAL') || log.action.includes('VERDICT')) {
            return true;
          }
        } else if (uRole === 'client') {
          if (log.role === 'client') return true;
          if (log.actor && log.actor.includes('client')) return true;
        } else if (uRole === 'freelancer') {
          if (log.role === 'freelancer') return true;
          if (log.actor && (log.actor.includes('dev') || log.actor.includes('freelancer'))) return true;
        }

        return false;
      };

      const myLogs = allLogs.filter(isMyLog);
      const displayLogs = this.auditFilterMode === 'my' ? myLogs : allLogs;

      // Update Header Info & Bento Stat Cards
      const personaEl = document.getElementById('audit-stat-persona');
      const emailEl = document.getElementById('audit-stat-email');
      const volumeEl = document.getElementById('audit-stat-volume');
      const eventsEl = document.getElementById('audit-stat-events');
      const myCountEl = document.getElementById('audit-my-count');
      const allCountEl = document.getElementById('audit-all-count');

      if (personaEl) personaEl.textContent = `${user.name} (${user.role.toUpperCase()})`;
      if (emailEl) emailEl.textContent = user.email;
      if (myCountEl) myCountEl.textContent = myLogs.length;
      if (allCountEl) allCountEl.textContent = allLogs.length;

      // Calculate total financial volume (in ₹) for current view
      let totalVolume = 0;
      displayLogs.forEach(l => {
        if (l.metadata && l.metadata.amount) {
          totalVolume += Number(l.metadata.amount) || 0;
        } else {
          // Extract ₹ amount from details text if present
          const match = (l.details || "").match(/₹([\d,]+)/);
          if (match) {
            const parsed = Number(match[1].replace(/,/g, ''));
            if (!isNaN(parsed)) totalVolume += parsed;
          }
        }
      });

      if (volumeEl) volumeEl.textContent = `₹${totalVolume.toLocaleString('en-IN')}`;
      if (eventsEl) eventsEl.textContent = `${displayLogs.length} Events Logged`;

      if (displayLogs.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="5" class="text-center py-5 text-muted">
              <i class="ti ti-file-analytics d-block mb-2" style="font-size: 2.2rem; color: var(--border-soft);"></i>
              No account activity logs recorded for <strong>${escapeHTML(user.email)}</strong> yet.
            </td>
          </tr>
        `;
        return;
      }

      const getActionBadge = (action) => {
        const a = action.toUpperCase();
        if (a.includes('DEPOSIT') || a.includes('RELEASED') || a.includes('PAYMENT') || a.includes('AWARDED')) {
          return `<span class="badge bg-success-subtle text-success border border-success-subtle mono px-2 py-1">${escapeHTML(action)}</span>`;
        }
        if (a.includes('REQUISITION') || a.includes('AUTH') || a.includes('LOGIN')) {
          return `<span class="badge bg-primary-subtle text-primary border border-primary-subtle mono px-2 py-1">${escapeHTML(action)}</span>`;
        }
        if (a.includes('PROPOSAL') || a.includes('BID')) {
          return `<span class="badge bg-info-subtle text-info-emphasis border border-info-subtle mono px-2 py-1">${escapeHTML(action)}</span>`;
        }
        if (a.includes('WORK') || a.includes('EVIDENCE')) {
          return `<span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle mono px-2 py-1">${escapeHTML(action)}</span>`;
        }
        if (a.includes('DISPUTE') || a.includes('TRIBUNAL') || a.includes('VERDICT')) {
          return `<span class="badge bg-danger-subtle text-danger border border-danger-subtle mono px-2 py-1">${escapeHTML(action)}</span>`;
        }
        return `<span class="badge bg-light text-dark border mono px-2 py-1">${escapeHTML(action)}</span>`;
      };

      const html = displayLogs.map(log => {
        // Indian Standard Time (IST) formatting: DD Mon YYYY, hh:mm:ss AM/PM IST
        const dateObj = new Date(log.timestamp);
        const formattedDate = dateObj.toLocaleDateString("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "2-digit",
          month: "short",
          year: "numeric"
        });
        const formattedTime = dateObj.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        });
        const istFormatted = `${formattedDate}, ${formattedTime} IST`;

        // Highlight Rupee figures in details
        let detailsHtml = escapeHTML(log.details);
        detailsHtml = detailsHtml.replace(/₹[\d,]+/g, match => `<strong class="mono text-success fw-bold">${match}</strong>`);

        const roleTag = log.role ? log.role.toUpperCase() : (log.actor.includes('client') ? 'CLIENT' : log.actor.includes('dev') ? 'FREELANCER' : 'AUTHORITY');

        return `
          <tr>
            <td class="mono small text-muted text-nowrap">
              <i class="ti ti-clock text-primary"></i> ${istFormatted}
            </td>
            <td>${getActionBadge(log.action)}</td>
            <td>
              <div class="d-flex align-items-center gap-1 flex-wrap">
                <strong class="small text-dark">${escapeHTML(log.actor)}</strong>
                <span class="badge bg-light text-muted border mono" style="font-size: 0.65rem;">${roleTag}</span>
              </div>
            </td>
            <td class="small text-slate">${detailsHtml}</td>
            <td class="mono small text-muted text-nowrap">
              <code class="px-1 py-0.5 rounded bg-light border text-dark">${escapeHTML(log.hash ? log.hash.substring(0, 16) : '0x7fa2...9b14')}</code>
              <i class="ti ti-shield-check text-success ms-1" title="SHA-256 Validated"></i>
            </td>
          </tr>
        `;
      }).join('');

      tbody.innerHTML = html;
    }
  };

  // =========================================================================
  // 7. UTILITY HELPERS
  // =========================================================================

  function escapeHTML(str) {
    if (!str) return '';
    return str.toString()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // =========================================================================
  // 8. DOM READY BOOTSTRAP
  // =========================================================================

  document.addEventListener('DOMContentLoaded', () => {
    DB.init();
    LoginController.init();
    DashboardController.init();
  });

  // Expose global controller
  window.ApexDB = DB;
  window.ApexSession = ApexSession;
  window.ApexToast = ApexToast;
  window.LoginController = LoginController;
  window.DashboardController = DashboardController;

})();
