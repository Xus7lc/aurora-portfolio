(function () {
  'use strict';

  // Mobile Menu Toggle
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.hidden = true;
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Case Study Filter Tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      caseCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const match = target === 'all' || categories.includes(target);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Interactive Technical-to-Marketing Translator Samples
  const samples = {
    building: {
      rawTitle: 'Multi-Unit Residential Finishes Schedule & Structural Certs',
      rawItems: [
        '30-bedroom Class 1a multi-unit build (~812 m\u00b2) across 3 two-storey dwellings.',
        'Architectural drawing sets (A05–A36), structural slab/bracing certs, and interior finishes schedule.',
        'Raw schedule listed legacy engineered stone benchtops, which are restricted under current Australian silica ban regulations.',
        'Mixed responsibility notes ("Builder to supply", "Check on site", "Refer to structural drawings").'
      ],
      outTitle: 'Clear Scope Positioning + Risk-First Web Copy',
      eyebrow: 'REAL DELIVERABLE // HELP-OPTIMIZATION WEB COPY',
      headline: 'One team to coordinate your building product journey.',
      copy: 'Complex building products stall when design, budget, suppliers, and site checks run in silos. We coordinate planning, costing, pre-shipment checks, and compliant material alternatives (such as porcelain and sintered stone) before production begins.',
      tags: ['Compliance boundary preserved', 'Lead-qualifying CTA attached', 'SEO terms embedded naturally']
    },
    control: {
      rawTitle: 'Imported Gas Control System & Australian Regulatory Pathway',
      rawItems: [
        'GV60 bidirectional electronic control module installation and operating manual.',
        'Victorian Section 69 Type A gas appliance acceptance form and AGA certification requirements.',
        'Door hardware order forms (EzyJamb SRC/EZC jamb profiles, wall thickness tolerances, 1020mm latch punching, 5-day FIFO lead times).'
      ],
      outTitle: 'Structured Trade Checklist & Plain-English Pre-Quote Guide',
      eyebrow: 'REAL DELIVERABLE // PRE-PRODUCTION & COMPLIANCE BRIEF',
      headline: 'Confirm dimensions, hardware specs, and Australian compliance before ordering.',
      copy: 'Custom building systems and control hardware require exact specification sign-off. Our pre-quotation checklist walks builders through wall thickness, door handing, certification pathways, and confirmed shipping lead times so orders arrive site-ready without costly rework.',
      tags: ['Reduces sales back-and-forth', 'Built for builders & specifiers', 'Zero overpromising on statutory certs']
    },
    machine: {
      rawTitle: 'Demonstration Sample: 3D Excavator / Grader Machine Control Spec',
      rawItems: [
        'Dual-GNSS + IMU sensor kit for hydraulic excavators and motor graders.',
        'Real-time blade/bucket guidance to millimetre-level design tolerances using imported 3D site plans.',
        'IP67 weather-sealed cab display, cloud file sync between survey office and operator cab, reduced manual pegging.'
      ],
      outTitle: 'Contractor-Focused LinkedIn Launch Post & Landing Hook',
      eyebrow: 'DEMONSTRATION SAMPLE // CONSTRUCTION AUTOMATION B2B',
      headline: 'Cut manual re-pegging and hit design grade on the first pass.',
      copy: 'Every hour waiting on survey re-checks or correcting over-excavation eats straight into project margin.\n\nWith real-time 3D cab guidance synced directly from your survey files, operators see exact cut-and-fill depths from the seat, cutting rework, fuel burn, and crew exposure near live plant.\n\nBook a 15-minute technical walkthrough with our Melbourne team to check machine compatibility.',
      tags: ['Demo sample for role fit', 'Speaks contractor ROI', 'Direct sales-enquiry CTA']
    }
  };

  const transTabs = document.querySelectorAll('.trans-tab');
  const translatorContent = document.getElementById('translatorContent');

  function renderSample(key) {
    const item = samples[key];
    if (!item || !translatorContent) return;

    const rawListHtml = item.rawItems.map((line) => `<li>${line}</li>`).join('');
    const tagsHtml = item.tags.map((tag) => `<span>${tag}</span>`).join('');

    translatorContent.innerHTML = `
      <div class="trans-grid">
        <div class="trans-col trans-raw">
          <div class="trans-label">SOURCE TECHNICAL INPUT (SPEC / COMPLIANCE DOC)</div>
          <h4>${item.rawTitle}</h4>
          <ul>${rawListHtml}</ul>
        </div>
        <div class="trans-col trans-out">
          <div class="trans-label trans-label-accent">BUYER-READY B2B MARKETING &amp; WEB OUTPUT</div>
          <h4>${item.outTitle}</h4>
          <div class="output-card">
            <p class="out-eyebrow">${item.eyebrow}</p>
            <p class="out-headline">${item.headline}</p>
            <p class="out-copy">${item.copy}</p>
          </div>
          <div class="output-meta">${tagsHtml}</div>
        </div>
      </div>
    `;
  }

  transTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-sample');
      transTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderSample(key);
    });
  });

  // Case Study Detail Modal
  const modal = document.getElementById('caseModal');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  const caseDetails = {
    help: {
      eyebrow: 'CASE 01 // HELP-OPTIMIZATION (MELBOURNE, AUSTRALIA)',
      title: 'B2B Project Support Page Architecture & Tracking Spec',
      html: `
        <div class="modal-section">
          <h4>9-Module Conversion Page Flow</h4>
          <p>Designed to convert Melbourne builders, designers, and project owners from broad service interest into qualified project brief submissions.</p>
          <ol class="flow-list">
            <li><strong>01 / HERO</strong>Positioning + primary "Start a project brief" CTA</li>
            <li><strong>02 / COORDINATION</strong>4-pillar summary: Design, Budget, Technical, Procurement</li>
            <li><strong>03 / SUPPORT TIERS</strong>4 selectable cards routing B2C vs Trade users</li>
            <li><strong>04 / PRODUCT FAMILIES</strong>Windows &amp; Doors, Stairs, Bespoke Interiors, Garden Metal</li>
            <li><strong>05 / PROCUREMENT + QC</strong>Hardware collage + concrete pre-shipment checklist</li>
            <li><strong>06 / WORKFLOW</strong>5-step timeline with 1-business-day response promise</li>
            <li><strong>07 / PROOF SCENARIOS</strong>Real project summaries with compliance boundaries</li>
            <li><strong>08 / LEAD FORM</strong>9 fields (stage, budget, timeline, drawings upload)</li>
            <li><strong>09 / TRADE CTA + FAQ</strong>Repeat B2B account signup &amp; scope protection</li>
          </ol>
        </div>
        <div class="modal-section">
          <h4>SEO &amp; GA4 Conversion Tracking Specification</h4>
          <table class="spec-table">
            <thead>
              <tr><th>Area</th><th>Defined Specification</th></tr>
            </thead>
            <tbody>
              <tr><td>Target Keywords</td><td>Building Materials Procurement Melbourne; Custom Product Sourcing Melbourne; Trade Supply for Builders and Designers</td></tr>
              <tr><td>GA4 Event Names</td><td><code>project_brief_submit</code>, <code>trade_support_apply</code>, <code>support_level_click</code>, <code>qc_highlight_cta_click</code></td></tr>
              <tr><td>Lead Qualification</td><td>Customer Type, Project Stage, Product Category, Budget Range, Timeline, File Upload + UTM Source routing to CRM</td></tr>
              <tr><td>Confidentiality Note</td><td>Client site addresses, personal contacts, permit numbers, and commercial quotes are redacted from this public portfolio.</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    pixorae: {
      eyebrow: 'CASE 02 // PIXORAE & PIXORAE STUDIO (LIVE AUSTRALIAN SITES)',
      title: 'E-commerce Storefront, SEO Setup & Campaign Launch Assets',
      html: `
        <div class="modal-section">
          <h4>Technical &amp; Marketing Milestones Completed Independently</h4>
          <table class="spec-table">
            <thead>
              <tr><th>Workstream</th><th>Execution Proof</th></tr>
            </thead>
            <tbody>
              <tr><td>Shopify Storefront</td><td>14 active SKUs on <strong>pixorae.com</strong>, Horizon theme customisation, AU size conversion tables, K1 30% pre-order deposit logic, 3 promo codes (<code>FESTIVE10</code>, <code>BOXING15</code>, <code>STUDIO15</code>)</td></tr>
              <tr><td>WordPress CMS</td><td>6-page service &amp; booking site on <strong>studio.pixorae.com</strong> with transparent AUD packages and mobile-first enquiry flow</td></tr>
              <tr><td>Search &amp; Indexing</td><td>Google Search Console &amp; Bing Webmaster Tools verification, XML sitemaps submitted, 5 legacy 301 redirects configured</td></tr>
              <tr><td>Email Auth &amp; Outreach</td><td>Custom domain aliases configured with SPF, DKIM, and DMARC passing 10/10 on mail-tester; Melbourne B2B outreach sequences deployed</td></tr>
            </tbody>
          </table>
        </div>
        <div class="modal-section">
          <h4>Selected Visual Assets</h4>
          <div class="modal-gallery">
            <img src="assets/pixorae-ig-cover.jpg" alt="Pixorae 4:5 Instagram campaign cover">
            <img src="assets/pixorae-ig-under40.jpg" alt="Pixorae product feature carousel slide">
          </div>
        </div>
      `
    },
    tcl: {
      eyebrow: 'CASE 03 // TCL INDUSTRIES (FORTUNE 500)',
      title: 'Eagle Warrior Global Marketing Leadership Program',
      html: `
        <div class="modal-section">
          <h4>Program Scope &amp; Cross-Regional Delivery</h4>
          <p>Worked inside TCL Industries' Training &amp; Development team in Shenzhen supporting a flagship globalisation initiative for <strong>42 overseas Marketing Directors</strong>.</p>
          <table class="spec-table">
            <thead>
              <tr><th>Responsibility</th><th>Contribution</th></tr>
            </thead>
            <tbody>
              <tr><td>Cross-Border Coordination</td><td>Managed training schedules, participant communications, attendance tracking, and feedback collection across regional teams</td></tr>
              <tr><td>Event &amp; Digital Collateral</td><td>Supported key visual adaptations, lobby horizontal/vertical digital screens, executive speaker invitations, and annual conference slide decks</td></tr>
              <tr><td>Outcome</td><td>Recognised for fast execution and reliability; invited by the Public Affairs Department to join full-time within two months</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    media: {
      eyebrow: 'CASE 04 // SOCIAL GROWTH, BRAND CAMPAIGNS & MEDIA PRODUCTION',
      title: 'Organic Performance, Brand Collaborations & Editorial Credits',
      html: `
        <div class="modal-section">
          <h4>Verified Highlights</h4>
          <table class="spec-table">
            <thead>
              <tr><th>Channel / Project</th><th>Measurable Result</th></tr>
            </thead>
            <tbody>
              <tr><td>Xiaohongshu Content &amp; Brand Promos</td><td>200+ posts published; single post exceeded <strong>100,000+ views</strong> and 8,000+ likes; campaigns with Australian brands (including Sukin) and Melbourne local clinic &amp; hospitality store-visit promotions</td></tr>
              <tr><td>Julie Szyman (Designer Brand)</td><td>Collaborated on brand positioning, market analysis, and high-end custom wear product imagery</td></tr>
              <tr><td>Monash Open Day Exhibition</td><td>Original photography selected in top 2 of 300 participants and exhibited publicly</td></tr>
              <tr><td>C31 Melbourne Television</td><td>Selected among final collaborators for Season 14 of <em>The Struggle</em> (research, planning, camera operation)</td></tr>
              <tr><td>Web Design Projects</td><td>Led UX research and Wix builds for <em>Window to Reality Film Festival</em> and <em>TUBU</em> outdoor community</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  };

  function openModal(caseKey) {
    const data = caseDetails[caseKey];
    if (!data || !modal) return;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-case')));
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  // One-Click Copy Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied: ' + email;
      } catch (err) {
        copyBtn.textContent = email;
      }
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 2400);
    });
  }

  // Active Navigation Scroll Spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
