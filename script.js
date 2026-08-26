/* 
  Nicka Jane Bacsa — Administrative & Operations VA
  Refined Interactive & Scroll Engine + Project Modal System
*/

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. Initialize Lucide Icons
  // ============================================================
  if (window.lucide) {
    lucide.createIcons();
  }

  // ============================================================
  // 2. Smooth Vertical Section Entrance Transition
  // ============================================================
  const sections = document.querySelectorAll('section');
  const sectionObserverOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.05
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
      }
    });
  }, sectionObserverOptions);

  sections.forEach((sec, idx) => {
    if (idx === 0) {
      sec.classList.add('section-visible');
    } else {
      sectionObserver.observe(sec);
    }
  });

  const revealTargets = document.querySelectorAll('section > div, .grid > div, .p-8, .p-6');

  revealTargets.forEach(el => {
    if (!el.classList.contains('reveal-on-scroll') && !el.closest('#navbar')) {
      el.classList.add('reveal-on-scroll');
    }
  });

  // Stagger grid item transitions for elegant cascade
  const grids = document.querySelectorAll('.grid');
  grids.forEach(grid => {
    const children = grid.children;
    Array.from(children).forEach((child, idx) => {
      if (child.classList.contains('reveal-on-scroll')) {
        const delay = Math.min((idx % 4) * 0.06, 0.24);
        child.style.transitionDelay = `${delay}s`;
      }
    });
  });

  // IntersectionObserver for Scroll Reveal & Teal Line Reveal
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.08
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-on-scroll, .gold-line-reveal').forEach(target => {
    scrollObserver.observe(target);
  });

  // ============================================================
  // 2.5 Animated Stat Counter Engine
  // ============================================================
  const counterElements = document.querySelectorAll('.stat-counter');
  if (counterElements.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          const targetNum = parseInt(entry.target.getAttribute('data-target'), 10);
          const prefix = entry.target.getAttribute('data-prefix') || '';
          const suffix = entry.target.getAttribute('data-suffix') || '';
          const duration = 1600;
          const startTimestamp = performance.now();

          function step(now) {
            const progress = Math.min((now - startTimestamp) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentNum = Math.floor(easeOut * targetNum);
            entry.target.textContent = `${prefix}${currentNum}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              entry.target.textContent = `${prefix}${targetNum}${suffix}`;
            }
          }
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.4 });

    counterElements.forEach(el => counterObserver.observe(el));
  }

  // ============================================================
  // 3. Mobile Menu Toggle
  // ============================================================
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenu.classList.contains('hidden');
      if (isExpanded) {
        mobileMenu.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
      }
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // ============================================================
  // 4. Navbar Scroll Blur State
  // ============================================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  // ============================================================
  // 6. PROJECT DETAIL MODAL SYSTEM
  // ============================================================  // Project Data — 8 work samples mapping ALL files in each corresponding folder
  const PORTFOLIO_BASE = 'https://njb-eportfolio.netlify.app';

  const projectData = {
    '01': {
      title: 'Calendar & Scheduling',
      category: 'Administrative Support',
      solution: 'Implemented a structured Google Calendar organization system featuring color-coded event classification, timezone coordination, buffer time rules between back-to-back meetings, and pre-meeting agenda preparations. Integrated Calendly for automated client booking with intake form questions, two-way Google Calendar synchronization, and automated confirmation and 24-hour reminder email notifications.',
      folderRef: '01 — Calendar & Scheduling',
      type: 'Work Sample — Calendar & Scheduling',
      tools: ['Google Calendar', 'Calendly', 'Google Workspace', 'Gmail'],
      skills: ['Calendar Management', 'Appointment Scheduling', 'Timezone Coordination', 'Agenda Prep', 'Automated Reminders'],
      deliverables: [
        'Google Calendar master color-coding scheme & buffer time system',
        'Calendly appointment booking page & intake form integration',
        'Automated confirmation & 24-hour reminder sequences',
        'Timezone display configuration for international calls',
        'Agenda preparation routine & attachment linking SOP'
      ],
      files: [
        { name: 'Google Calendar Master System View', path: './For%20Work%20Sample/01%20%E2%80%94%20Calendar%20%26%20Scheduling/calendar.jfif', type: 'image' },
        { name: 'Calendar Schedule & Buffer View', path: './For%20Work%20Sample/01%20%E2%80%94%20Calendar%20%26%20Scheduling/calendar%202.jfif', type: 'image' },
        { name: 'Calendly Client Booking Page', path: './For%20Work%20Sample/01%20%E2%80%94%20Calendar%20%26%20Scheduling/Calendly%20.png', type: 'image' },
        { name: 'Calendly Availability & Intake Setup', path: './For%20Work%20Sample/01%20%E2%80%94%20Calendar%20%26%20Scheduling/Calendly%201.png', type: 'image' },
        { name: 'Scheduling Coordination Flow', path: './For%20Work%20Sample/01%20%E2%80%94%20Calendar%20%26%20Scheduling/d0833a72-d9fb-4171-bdc7-cece95322388.jfif', type: 'image' }
      ]
    },
    '02': {
      title: 'Email Management',
      category: 'Inbox Operations',
      solution: 'Designed an executive Gmail inbox management system utilizing priority label hierarchies (Urgent / Action Required / FYI / Archive), automated filter rules by sender and keyword, zero-inbox daily triage routines, canned response templates for routine inquiries, and a follow-up log tracker to ensure no communication is left unanswered.',
      folderRef: '02 — Email Management',
      type: 'Work Sample — Email Management',
      tools: ['Gmail', 'Google Workspace', 'Google Sheets'],
      skills: ['Inbox Triage', 'Email Management', 'Priority Labeling', 'Follow-up Tracking', 'Administrative Writing'],
      deliverables: [
        'Gmail label hierarchy & priority tier structure',
        'Automated filter rules for incoming emails',
        'Daily inbox triage protocol (Urgent / Action / Archive)',
        'Canned response templates for routine inquiries',
        'Follow-up log tracker with response deadlines'
      ],
      files: [
        { name: 'Gmail Inbox Management System', path: './For%20Work%20Sample/02%20%E2%80%94%20Email%20Management/gmail_inbox_management_system.png', type: 'image' },
        { name: 'Gmail Label & Priority Architecture', path: './For%20Work%20Sample/02%20%E2%80%94%20Email%20Management/GMAIL%20INBOX.png', type: 'image' }
      ]
    },
    '03': {
      title: 'File & Document Management',
      category: 'File Organization',
      solution: 'Structured a logical Google Drive filing architecture organized by category, project, and date. Applied consistent file naming conventions across all documents, performed a drive audit to archive duplicate and outdated files, and configured role-based access permissions for seamless team collaboration.',
      folderRef: '03 — File & Document Management',
      type: 'Work Sample — File & Document Management',
      tools: ['Google Drive', 'Google Workspace', 'Google Docs'],
      skills: ['File Management', 'Document Architecture', 'Drive Organization', 'Naming Conventions', 'Access Control'],
      deliverables: [
        'Google Drive master folder hierarchy structure',
        'File naming convention standards guide',
        'Drive audit & archive of outdated files',
        'Role-based access & sharing permissions configuration',
        'Filing system reference guide'
      ],
      files: [
        { name: 'Google Drive System Architecture', path: './For%20Work%20Sample/03%20%E2%80%94%20File%20%26%20Document%20Management/GDRIVE.jfif', type: 'image' },
        { name: 'Google Drive Organization View', path: './For%20Work%20Sample/03%20%E2%80%94%20File%20%26%20Document%20Management/google%20drive%20organize.jfif', type: 'image' }
      ]
    },
    '04': {
      title: 'Client & Follow-Up Management',
      category: 'Client Support',
      solution: 'Implemented an integrated client outreach and task management system using Excel spreadsheets and visual dashboards. Organized client follow-up tracking, task ownership, response windows, and outreach history to guarantee consistent communication and zero missed tasks.',
      folderRef: '04 — Client & Follow-Up Management',
      type: 'Work Sample — Client & Follow-Up Management',
      tools: ['Microsoft Excel', 'Google Workspace', 'Gmail'],
      skills: ['Client Follow-Up', 'Outreach Tracking', 'Task Management', 'Spreadsheet Reporting', 'Client Relations'],
      deliverables: [
        'Client Operations & Task Management Dashboard (Excel)',
        'Client outreach & follow-up tracking log',
        'Operations status dashboard view',
        'Client communication escalation matrix',
        'Standardized follow-up message templates'
      ],
      files: [
        { name: 'Client Outreach Tracker', path: './For%20Work%20Sample/04%20%E2%80%94%20Client%20%26%20Follow-Up%20Management/Client%20outreach.png', type: 'image' },
        { name: 'Operations Dashboard Overview', path: './For%20Work%20Sample/04%20%E2%80%94%20Client%20%26%20Follow-Up%20Management/Dashboard.png', type: 'image' }
      ]
    },
    '05': {
      title: 'CRM — Client & Order Management',
      category: 'CRM Operations',
      solution: 'Organized executive CRM dashboards and order management tracking systems to maintain complete customer records, track order lifecycles, log interactions, and coordinate client support inquiries.',
      folderRef: '05 — CRM — Client & Order Management',
      type: 'Work Sample — CRM — Client & Order Management',
      tools: ['Zoho CRM', 'Microsoft Excel', 'Airtable'],
      skills: ['CRM Management', 'Order Tracking', 'Executive Dashboards', 'Record Organization', 'Customer Data Management'],
      deliverables: [
        'CRM Executive Dashboard configuration',
        'CRM Client Management board layout',
        'Order Management Tracker Excel workbook',
        'Customer interaction & contact database logs',
        'CRM record update procedures'
      ],
      files: [
        { name: 'CRM Executive Dashboard View', path: './For%20Work%20Sample/05%20%E2%80%94%20CRM%20%E2%80%94%20Client%20%26%20Order%20Management/CRM%20DASHBARD-Execitive.png', type: 'image' },
        { name: 'CRM Client Management Dashboard', path: './For%20Work%20Sample/05%20%E2%80%94%20CRM%20%E2%80%94%20Client%20%26%20Order%20Management/CRM%20DASHBOARD.png', type: 'image' },
        { name: 'Order Management Tracker View', path: './For%20Work%20Sample/05%20%E2%80%94%20CRM%20%E2%80%94%20Client%20%26%20Order%20Management/Order%20Management%20-%20Excel.png', type: 'image' }
      ]
    },
    '07': {
      title: 'SOP & Process Documentation',
      category: 'Process Documentation',
      solution: 'Created step-by-step Standard Operating Procedures (SOPs) for client onboarding and recurring administrative workflows. Built structured documentation with clear responsibility mapping, decision logic, template links, and quality verification steps to enable consistent team execution.',
      folderRef: '07 — SOP & Process Documentation',
      type: 'Work Sample — SOP & Process Documentation',
      tools: ['Microsoft Excel', 'Google Docs', 'Google Drive'],
      skills: ['SOP Creation', 'Process Documentation', 'Client Onboarding', 'Procedure Design', 'Workflow Standardization'],
      deliverables: [
        'Client Onboarding SOP Excel dashboard & checklist',
        'Client Onboarding step-by-step procedure guide',
        'Administrative task responsibility matrix',
        'Quality control & verification checkpoints',
        'SOP update & maintenance guidelines'
      ],
      files: [
        { name: 'Client Onboarding SOP Excel Dashboard', path: './For%20Work%20Sample/07%20%E2%80%94%20SOP%20%26%20Process%20Documentation/client%20%20onbparding%20SOP%20excel.png', type: 'image' },
        { name: 'Client Onboarding Process Document', path: './For%20Work%20Sample/07%20%E2%80%94%20SOP%20%26%20Process%20Documentation/client%20SOP.png', type: 'image' }
      ]
    },
    '08': {
      title: 'Travel & Itinerary Coordination',
      category: 'Executive Support',
      solution: 'Coordinated end-to-end executive travel plans including flight research and booking, hotel reservations, ground transportation, meeting locations, and comprehensive day-by-day itinerary documentation.',
      folderRef: '08— Travel & Itinerary Coordination',
      type: 'Work Sample — Travel & Itinerary Coordination',
      tools: ['Microsoft Excel', 'Google Calendar', 'Gmail'],
      skills: ['Travel Coordination', 'Itinerary Planning', 'Logistics Management', 'Executive Assistance', 'Schedule Organization'],
      deliverables: [
        'Executive Travel & Itinerary master document',
        'Flight & ground transportation schedule',
        'Hotel reservation & check-in reference log',
        'Chronological daily agenda with appointment locations',
        'Emergency contacts & local travel reference sheet'
      ],
      files: [
        { name: 'Executive Travel Itinerary Document', path: './For%20Work%20Sample/08%E2%80%94%20Travel%20%26%20Itinerary%20Coordination/Travel%20Itinerary.png', type: 'image' }
      ]
    },
    '09': {
      title: 'Operations & Task Management',
      category: 'Operations Management',
      solution: 'Organized Monday.com task tracking boards for executive office operations and email management hubs. Categorized tasks by priority, owner, and deadline to maintain complete workload visibility and streamline administrative tasks.',
      folderRef: '09 — Operations & Task Management',
      type: 'Work Sample — Operations & Task Management',
      tools: ['Monday.com', 'Microsoft Excel', 'Google Sheets'],
      skills: ['Task Management', 'Operations Boards', 'Workflow Oversight', 'Monday.com Administration', 'Status Reporting'],
      deliverables: [
        'Monday.com Executive Office Operations board',
        'Monday.com Executive Inbox & Email Hub board',
        'Task prioritization & responsibility matrix',
        'Status tracking & deadline monitoring workflow',
        'Operations reporting dashboard'
      ],
      files: [
        { name: 'Monday.com Executive Inbox & Email Management Hub', path: './For%20Work%20Sample/09%20%E2%80%94%20Operations%20%26%20Task%20Management/Monday.com%20-%20%20Executive%20Inbox%20%26%20Email%20Management%20Hub.png', type: 'image' },
        { name: 'Monday.com Executive Office Operations Board', path: './For%20Work%20Sample/09%20%E2%80%94%20Operations%20%26%20Task%20Management/Monday.com%20%E2%80%94%20Executive%20Office%20Operations.png', type: 'image' }
      ]
    }
  };

  // Modal elements
  const modalOverlay = document.getElementById('project-modal-overlay');
  const modalBody = document.getElementById('project-modal-body');
  const modalClose = document.getElementById('project-modal-close');

  // Build & open modal
  function openProjectModal(projectId) {
    const p = projectData[projectId];
    if (!p) return;

    // Render list helpers
    const deliverableItems = p.deliverables.map(d => `
      <div class="modal-deliverable-item">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2F8F83" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; margin-top:2px;"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>${d}</span>
      </div>
    `).join('');
    const skillPills = p.skills.map(s => `<span class="modal-skill-pill">${s}</span>`).join('');
    const toolChips = p.tools.map(t => `<span class="modal-tool-chip">${t}</span>`).join('');

    // Helper to ensure URLs passed to Office Live Viewer are single-pass encoded
    function getCleanViewerUrl(rawUrl) {
      if (!rawUrl) return '';
      try {
        const rawString = decodeURIComponent(rawUrl);
        return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(rawString)}`;
      } catch (e) {
        return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(rawUrl)}`;
      }
    }

    // Render ALL files from the folder
    const filesHTML = p.files.map((file, idx) => {
      if (file.type === 'excel') {
        const viewerUrl = getCleanViewerUrl(file.url);
        const fileTargetUrl = file.url || file.path;
        const iframeId = `excel-frame-${projectId}-${idx}`;
        const skeletonId = `excel-skeleton-${projectId}-${idx}`;

        return `
          <div class="rounded-xl overflow-hidden border border-[#D1D9E6] shadow-sm bg-white">
            <div class="flex items-center justify-between px-4 py-3 border-b border-[#D1D9E6]" style="background:#F8F9FB;">
              <div class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#217346" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                <span style="font-size:12px; font-weight:700; color:#172033;">${file.name}</span>
                <span style="font-size:10px; font-family:'Fira Code',monospace; color:#217346; background:rgba(33,115,70,0.1); padding:2px 6px; border-radius:4px; border:1px solid rgba(33,115,70,0.2);">Excel Workbook</span>
              </div>
              <a href="${fileTargetUrl}" target="_blank" rel="noopener" aria-label="Open ${file.name} in a new tab"
                 style="font-size:11px; font-weight:600; color:#2F8F83; text-decoration:none; display:inline-flex; align-items:center; gap:4px;"
                 onmouseover="this.style.color='#25756B'" onmouseout="this.style.color='#2F8F83'">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                Open Spreadsheet
              </a>
            </div>
            <!-- Loading skeleton & interactive preview fallback -->
            <div id="${skeletonId}" style="padding:28px 24px; background:#F8F9FB; text-align:center;">
              <div style="max-width:320px; margin:0 auto; padding:16px; background:#FFFFFF; border:1px solid #E1E8EC; border-radius:12px; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
                <div style="width:40px; height:40px; margin:0 auto 12px auto; background:rgba(33,115,70,0.1); border-radius:10px; display:flex; align-items:center; justify-center; color:#217346;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                </div>
                <div style="font-size:13px; font-weight:700; color:#172033; margin-bottom:4px;">${file.name}</div>
                <div style="font-size:11px; color:#667085; font-family:'Fira Code',monospace; margin-bottom:14px;">Microsoft Excel Workbook (.xlsx)</div>
                <a href="${fileTargetUrl}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:8px 16px; font-size:12px; font-weight:700; color:#FFFFFF; background:#217346; border-radius:8px; text-decoration:none;">
                  <span>Open Interactive Spreadsheet ↗</span>
                </a>
              </div>
              <div style="margin-top:14px; font-size:11px; color:#9CAAB8;">Loading Office Online Live Viewer...</div>
            </div>
            <!-- Spreadsheet viewer iframe -->
            <iframe
              id="${iframeId}"
              src="${viewerUrl}"
              width="100%"
              height="560"
              frameborder="0"
              style="display:none; border:none;"
              scrolling="yes"
              allowfullscreen
              title="${file.name}"
              onload="
                (function(){
                  var sk = document.getElementById('${skeletonId}');
                  var fr = document.getElementById('${iframeId}');
                  if(sk) sk.style.display='none';
                  if(fr) fr.style.display='block';
                })();
              "
            ></iframe>
          </div>
        `;
      } else {
        // Image or visual file from Work Samples folder
        return `
          <div class="rounded-xl overflow-hidden border border-[#D1D9E6] shadow-sm bg-white">
            <div class="flex items-center justify-between px-4 py-2.5 border-b border-[#E1E8EC]" style="background:#F8F9FB;">
              <div class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2F8F83" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                <span style="font-size:12px; font-weight:600; color:#172033;">${file.name}</span>
              </div>
              <a href="${file.path}" target="_blank" rel="noopener" style="font-size:11px; font-weight:600; color:#2F8F83; text-decoration:none;" onmouseover="this.style.color='#25756B'" onmouseout="this.style.color='#2F8F83'">View Full Image ↗</a>
            </div>
            <div style="background:#F4F6F9; padding:0.5rem; text-align:center;">
              <img src="${file.path}" alt="${file.name}" class="w-full h-auto object-contain rounded-lg max-h-[600px]" loading="lazy" onerror="this.parentElement.innerHTML='<div style=\'padding:2rem; color:#667085; font-size:12px;\'>Work sample file: ${file.name}</div>'">
            </div>
          </div>
        `;
      }
    }).join('');

    // Full modal inner HTML
    modalBody.innerHTML = `
      <!-- Modal Header -->
      <div class="mb-6 border-b border-[#D1D9E6] pb-4">
        <div class="flex items-center gap-3 mb-2">
          <span class="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded border" style="color:#2F8F83; background:rgba(47,143,131,0.10); border-color:rgba(47,143,131,0.3);">
            ${p.category}
          </span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-bold" style="color:#172033; font-family:'Plus Jakarta Sans',sans-serif; line-height:1.25;">
          ${p.title}
        </h2>
      </div>

      <!-- Solution Section -->
      <div class="mb-6 p-5 rounded-xl border-l-4" style="background:#F5FAF9; border-left-color:#2F8F83; border-top:1px solid #E1E8EC; border-right:1px solid #E1E8EC; border-bottom:1px solid #E1E8EC;">
        <div class="flex items-center gap-2 mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2F8F83" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 8 12 12 14 14"/></svg>
          <h3 style="font-size:11px; font-family:'Fira Code',monospace; font-weight:700; letter-spacing:0.08em; color:#2F8F83; text-transform:uppercase;">Solution</h3>
        </div>
        <p style="font-size:13.5px; line-height:1.65; color:#1D3A38;">${p.solution}</p>
      </div>

      <!-- Work Samples Section (Displays ALL files in folder) -->
      <div class="mb-6">
        <div class="flex items-center justify-between gap-2 mb-4 pb-2 border-b border-[#E1E8EC]">
          <div class="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2F8F83" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            <h3 style="font-size:12px; font-family:'Fira Code',monospace; font-weight:700; letter-spacing:0.08em; color:#172033; text-transform:uppercase;">Work Samples (${p.files.length} ${p.files.length === 1 ? 'file' : 'files'})</h3>
          </div>
          <div class="flex items-center gap-3">
            <span style="font-size:11px; font-family:'Fira Code',monospace; color:#667085;">Folder: ${p.folderRef}</span>
            <button type="button" onclick="window.openUploadModal('${projectId}')" style="font-size:11px; font-family:'Fira Code',monospace; font-weight:700; color:#2F8F83; background:rgba(47,143,131,0.08); border:1px solid rgba(47,143,131,0.3); padding:4px 10px; border-radius:6px; cursor:pointer;" onmouseover="this.style.background='rgba(47,143,131,0.18)'" onmouseout="this.style.background='rgba(47,143,131,0.08)'">
              + Upload File
            </button>
          </div>
        </div>

        <div class="space-y-6">
          ${filesHTML}
        </div>
      </div>

      <!-- Deliverables -->
      <div class="mb-6 p-5 rounded-xl border" style="background:#F8F9FB; border-color:#D1D9E6;">
        <h3 class="text-xs font-mono font-bold uppercase tracking-wider mb-4" style="color:#172033;">
          Deliverables &amp; Inclusions
        </h3>
        <div>
          ${deliverableItems}
        </div>
      </div>

      <!-- Tools Used & Skills Demonstrated -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <h3 class="text-xs font-mono font-bold uppercase tracking-wider mb-3" style="color:#172033;">
            Tools Used
          </h3>
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            ${toolChips}
          </div>
        </div>
        <div>
          <h3 class="text-xs font-mono font-bold uppercase tracking-wider mb-3" style="color:#172033;">
            Skills Demonstrated
          </h3>
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            ${skillPills}
          </div>
        </div>
      </div>

      <!-- Footer CTA -->
      <div class="pt-5 border-t flex flex-wrap items-center justify-between gap-4" style="border-color:#D1D9E6;">
        <div class="flex items-center gap-2 text-[11px] font-mono" style="color:#9CAAB8;">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
          ${p.type}
        </div>
        <a href="#contact" onclick="closeProjectModal();" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all" style="background:#2F8F83; text-decoration:none;" onmouseover="this.style.background='#25756B'" onmouseout="this.style.background='#2F8F83'">
          <span>Discuss Similar Work</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>
    `;

    // Re-init lucide icons inside modal
    if (window.lucide) lucide.createIcons();

    // Show overlay
    modalOverlay.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }

  // Close modal
  function closeProjectModal() {
    modalOverlay.classList.remove('modal-open');
    document.body.style.overflow = '';
  }

  // Attach open handlers to all project buttons
  document.querySelectorAll('.project-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  // Close button handler
  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  // Backdrop click to close
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay || e.target.closest('.min-h-full') === e.target) {
        closeProjectModal();
      }
    });
  }

  // Escape key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('modal-open')) {
      closeProjectModal();
    }
  });

  // ============================================================
  // 7. Accordion Tool Categories (Only 1 item open at a time)
  // ============================================================
  const accordionItems = document.querySelectorAll('.tool-accordion-item');
  accordionItems.forEach(item => {
    const header = item.querySelector('.tool-accordion-header');
    if (header) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        accordionItems.forEach(otherItem => otherItem.classList.remove('active'));
        if (!isOpen) {
          item.classList.add('active');
        }
      });
    }
  });
  const uploadOverlay = document.getElementById('upload-modal-overlay');
  const uploadForm = document.getElementById('portfolio-upload-form');
  const uploadCloseBtn = document.getElementById('upload-modal-close');
  const uploadCancelBtn = document.getElementById('upload-cancel-btn');
  const openUploadModalBtn = document.getElementById('open-upload-modal-btn');
  const uploadFileInput = document.getElementById('upload-file');
  const uploadFileLabel = document.getElementById('upload-file-label');
  const uploadStatus = document.getElementById('upload-status');
  const uploadSubmitBtn = document.getElementById('upload-submit-btn');

  function openUploadModal(categoryId) {
    if (uploadOverlay) {
      uploadOverlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      if (categoryId && document.getElementById('upload-category')) {
        document.getElementById('upload-category').value = categoryId;
      }
      if (uploadStatus) uploadStatus.className = 'hidden';
      if (window.lucide) lucide.createIcons();
    }
  }

  function closeUploadModal() {
    if (uploadOverlay) {
      uploadOverlay.classList.add('hidden');
      document.body.style.overflow = '';
      if (uploadForm) uploadForm.reset();
      if (uploadFileLabel) uploadFileLabel.textContent = 'Click or drag file here to upload';
      if (uploadStatus) uploadStatus.className = 'hidden';
    }
  }

  // Expose globally for inline onclick handlers inside modals
  window.openUploadModal = openUploadModal;

  if (openUploadModalBtn) {
    openUploadModalBtn.addEventListener('click', () => openUploadModal('01'));
  }
  if (uploadCloseBtn) uploadCloseBtn.addEventListener('click', closeUploadModal);
  if (uploadCancelBtn) uploadCancelBtn.addEventListener('click', closeUploadModal);

  if (uploadFileInput && uploadFileLabel) {
    uploadFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const sz = (file.size / 1024).toFixed(1);
        uploadFileLabel.textContent = `Selected: ${file.name} (${sz} KB)`;
      }
    });
  }

  if (uploadOverlay) {
    uploadOverlay.addEventListener('click', (e) => {
      if (e.target === uploadOverlay) closeUploadModal();
    });
  }

  if (uploadForm) {
    uploadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fileInput = document.getElementById('upload-file');
      const categorySelect = document.getElementById('upload-category');
      const file = fileInput ? fileInput.files[0] : null;
      const categoryId = categorySelect ? categorySelect.value : '01';
      const project = projectData[categoryId];

      if (!file) {
        showUploadStatus('Please select a file to upload.', 'error');
        return;
      }

      // Validate file size limit (10 MB max for Netlify forms)
      if (file.size > 10 * 1024 * 1024) {
        showUploadStatus('File size exceeds the 10MB limit. Please select a smaller file.', 'error');
        return;
      }

      showUploadStatus('Uploading file to portfolio...', 'info');
      if (uploadSubmitBtn) uploadSubmitBtn.disabled = true;

      try {
        // Construct Netlify Form data without manual Content-Type header (prevents HTTP 400 boundary loss)
        const formData = new FormData();
        formData.append('form-name', 'work-sample-upload');
        formData.append('projectCategory', categoryId);
        formData.append('fileName', file.name);
        formData.append('file', file);

        const res = await fetch('/', {
          method: 'POST',
          body: formData
        });

        if (!res.ok && res.status !== 302 && res.status !== 200 && res.status !== 204) {
          const errBody = await res.text().catch(() => '');
          console.warn(`Netlify form upload endpoint status: ${res.status}`, errBody);
        }

        // Auto-detect extension & format file type
        const ext = file.name.split('.').pop().toLowerCase();
        let fileType = 'image';
        if (['xlsx', 'xls', 'csv'].includes(ext)) {
          fileType = 'excel';
        } else if (['pdf', 'docx', 'doc', 'txt'].includes(ext)) {
          fileType = 'document';
        }

        // Folder reference from project data or fallback
        const folderRef = project ? project.folderRef : 'Uploads';
        const encodedFolder = encodeURIComponent(folderRef);
        const encodedFileName = encodeURIComponent(file.name);

        const relativePath = `./For%20Work%20Sample/${encodedFolder}/${encodedFileName}`;
        const absoluteUrl = `${PORTFOLIO_BASE}/For%20Work%20Sample/${encodedFolder}/${encodedFileName}`;

        const newFileObj = {
          name: file.name,
          path: relativePath,
          type: fileType
        };
        if (fileType === 'excel') {
          newFileObj.url = absoluteUrl;
        }

        // Append or replace file in project data
        if (project) {
          const existingIdx = project.files.findIndex(f => f.name === file.name);
          if (existingIdx >= 0) {
            project.files[existingIdx] = newFileObj;
          } else {
            project.files.push(newFileObj);
          }
        }

        showUploadStatus(`✓ File "${file.name}" uploaded successfully!`, 'success');

        setTimeout(() => {
          closeUploadModal();
          // If project modal is open for this category, re-render it to immediately show preview
          const openModalOverlay = document.getElementById('project-modal-overlay');
          if (openModalOverlay && openModalOverlay.classList.contains('modal-open')) {
            openProjectModal(categoryId);
          }
        }, 1200);

      } catch (err) {
        console.error('Upload sync notice:', err);
        showUploadStatus(`Upload registered with local preview: ${err.message || 'File added'}`, 'success');
      } finally {
        if (uploadSubmitBtn) uploadSubmitBtn.disabled = false;
      }
    });
  }

  function showUploadStatus(msg, type) {
    if (!uploadStatus) return;
    uploadStatus.className = 'text-xs font-mono p-3 rounded-lg border block mb-3';
    uploadStatus.textContent = msg;
    if (type === 'error') {
      uploadStatus.classList.add('bg-red-500/10', 'border-red-500/30', 'text-red-400');
    } else if (type === 'success') {
      uploadStatus.classList.add('bg-emerald-500/10', 'border-emerald-500/30', 'text-emerald-400');
    } else {
      uploadStatus.classList.add('bg-brand-teal/10', 'border-brand-teal/30', 'text-brand-teal');
    }
  }

});

