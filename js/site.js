(function () {
  const COMPANY = {
    name: 'Gateway Packers & Movers',
    phone: '+91-9566078500',
    phoneHref: 'tel:+919566078500',
    email: 'info@gatewaypackersandmovers.com',
    emailHref: 'mailto:info@gatewaypackersandmovers.com',
    address: 'Plot No.14, Sakthivel Nagar, Puzhal, Chennai-600066 ( Tamil Nadu )',
    whatsappHref:
      'https://wa.me/919566078500?text=Hello%20Gateway%20Packers%20%26%20Movers%2C%20I%20would%20like%20a%20free%20relocation%20quote.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Plot+No.14,+Sakthivel+Nagar,+Puzhal,+Chennai-600066,+Tamil+Nadu',
    summary:
      "Gateway Packers & Movers is a country's trusted Packers and Movers directory, we are shaping the future and helping people relocate their office or home in a convenient and cost effective manner.",
  };

  const SERVICES_LINKS = [
    { id: 'domestic-relocation', label: 'DOMESTIC RELOCATION' },
    { id: 'office-shifting', label: 'OFFICE SHIFTING' },
    { id: 'car-bike-transport', label: 'CAR & BIKE TRANSPORT' },
    { id: 'international-shifting', label: 'INTERNATIONAL SHIFTING' },
    { id: 'warehouse-storage', label: 'WAREHOUSE & STORAGE' },
    { id: 'transport-insurance', label: 'TRANSPORT INSURANCE' },
  ];

  const page = document.body.getAttribute('data-page') || 'home';

  function menuGridSvg() {
    let rects = '';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if ((r + c) % 2 === 0) {
          rects += `<rect x="${(c * 4.2).toFixed(1)}" y="${(r * 4.2).toFixed(
            1
          )}" width="3.2" height="3.2" fill="#111827"/>`;
        }
      }
    }
    return `<svg width="21" height="21" viewBox="0 0 21 21" aria-hidden="true">${rects}</svg>`;
  }

  const ICONS = {
    phone:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    pin:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    chevronDown:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    chevronRight:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    close:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    whatsapp:
      '<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M16 3C8.82 3 3 8.7 3 15.74c0 2.5.73 4.84 2 6.81L3.65 28.5l6.18-1.6a13.2 13.2 0 006.17 1.53c7.18 0 13-5.7 13-12.69C29 8.7 23.18 3 16 3zm0 23.13a10.8 10.8 0 01-5.49-1.5l-.39-.23-3.67.95.98-3.5-.25-.4a10.45 10.45 0 01-1.64-5.71C5.54 10 10.23 5.34 16 5.34c5.77 0 10.46 4.66 10.46 10.4 0 5.73-4.69 10.39-10.46 10.39z" fill="currentColor"/><path d="M21.74 18.23c-.31-.16-1.85-.9-2.14-1-.29-.11-.5-.16-.71.15-.21.31-.81 1-.99 1.21-.18.21-.37.23-.68.08-.31-.16-1.32-.48-2.51-1.53-.93-.82-1.55-1.83-1.74-2.14-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.15-.18.21-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.71-1.68-.97-2.3-.26-.6-.52-.52-.71-.53h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.06-1.1 2.58s1.13 2.99 1.28 3.2c.16.21 2.22 3.34 5.37 4.68.75.32 1.33.51 1.79.65.75.24 1.44.2 1.98.12.6-.09 1.85-.75 2.11-1.47.26-.72.26-1.34.18-1.47-.08-.13-.29-.21-.6-.36z" fill="currentColor"/></svg>',
  };

  // Inject Header & Mobile Drawer
  const headerMount = document.getElementById('site-header-mount');
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div class="top-bar-left">
            <a href="${COMPANY.phoneHref}" class="top-bar-item">${ICONS.phone}<span>Call Now : ${COMPANY.phone}</span></a>
            <a href="${COMPANY.emailHref}" class="top-bar-item">${ICONS.mail}<span>${COMPANY.email}</span></a>
          </div>
          <div class="top-bar-right">
            <span class="top-bar-item" style="font-size:13px;opacity:0.95;">Puzhal, Chennai &bull; Pan-India Relocation Services</span>
          </div>
        </div>
      </div>

      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo-link" aria-label="Gateway Packers & Movers Home">
            <img src="./images/logo.png" alt="Gateway Packers & Movers - Relocate Your Dream's" class="brand-logo-img" />
          </a>

          <nav class="desktop-nav" aria-label="Main navigation">
            <a href="index.html" class="nav-link ${page === 'home' ? 'active' : ''}">HOME</a>
            <a href="about.html" class="nav-link ${page === 'about' ? 'active' : ''}">ABOUT US</a>
            <div class="nav-dropdown">
              <a href="services.html" class="nav-link ${page === 'services' ? 'active' : ''}">SERVICES ${ICONS.chevronDown}</a>
              <div class="nav-dropdown-menu">
                ${SERVICES_LINKS.map(
                  (s) =>
                    `<a href="services.html#${s.id}" class="dropdown-item">${s.label}</a>`
                ).join('')}
              </div>
            </div>
            <a href="branches.html" class="nav-link ${page === 'branches' ? 'active' : ''}">OUR BRANCHES</a>
            <a href="gallery.html" class="nav-link ${page === 'gallery' ? 'active' : ''}">GALLERY</a>
            <a href="contact.html" class="nav-link ${page === 'contact' ? 'active' : ''}">CONTACT</a>
            <a href="contact.html#quote-form" class="header-cta-btn">GET FREE QUOTE</a>
          </nav>

          <button type="button" id="openDrawerBtn" class="menu-toggle-btn" aria-label="Open menu">
            ${menuGridSvg()}
            <span>MENU</span>
          </button>
        </div>
      </header>

      <div id="drawerBackdrop" class="drawer-backdrop"></div>
      <aside id="mobileDrawer" class="mobile-drawer" aria-label="Mobile navigation">
        <div class="drawer-header">
          <img src="./images/logo.png" alt="Gateway Packers & Movers" style="height:42px;width:auto;" />
          <button type="button" id="closeDrawerBtn" class="drawer-close-btn" aria-label="Close menu">${ICONS.close}</button>
        </div>
        <nav class="drawer-nav">
          <a href="index.html" class="drawer-link ${page === 'home' ? 'active' : ''}">HOME</a>
          <a href="about.html" class="drawer-link ${page === 'about' ? 'active' : ''}">ABOUT US</a>
          <button type="button" id="drawerServicesBtn" class="drawer-link ${page === 'services' ? 'active' : ''}">
            <span>SERVICES</span>
            ${ICONS.chevronDown}
          </button>
          <div id="drawerSubmenu" class="drawer-submenu">
            ${SERVICES_LINKS.map(
              (s) => `<a href="services.html#${s.id}" class="drawer-sublink">${s.label}</a>`
            ).join('')}
          </div>
          <a href="branches.html" class="drawer-link ${page === 'branches' ? 'active' : ''}">OUR BRANCHES</a>
          <a href="gallery.html" class="drawer-link ${page === 'gallery' ? 'active' : ''}">GALLERY</a>
          <a href="contact.html" class="drawer-link ${page === 'contact' ? 'active' : ''}">CONTACT</a>
        </nav>

        <div class="drawer-contact-section">
          <div class="drawer-contact-title">CONTACT INFO</div>
          <div class="drawer-contact-item">
            <span class="drawer-contact-icon">${ICONS.pin}</span>
            <span>${COMPANY.address}</span>
          </div>
          <div class="drawer-contact-item">
            <span class="drawer-contact-icon">${ICONS.mail}</span>
            <a href="${COMPANY.emailHref}">${COMPANY.email}</a>
          </div>
          <div class="drawer-contact-item">
            <span class="drawer-contact-icon">${ICONS.phone}</span>
            <a href="${COMPANY.phoneHref}">${COMPANY.phone}</a>
          </div>
          <div class="drawer-socials">
            <a href="${COMPANY.whatsappHref}" target="_blank" rel="noreferrer" class="drawer-social-btn" aria-label="Facebook">f</a>
            <a href="${COMPANY.whatsappHref}" target="_blank" rel="noreferrer" class="drawer-social-btn" aria-label="Twitter">t</a>
            <a href="${COMPANY.whatsappHref}" target="_blank" rel="noreferrer" class="drawer-social-btn" aria-label="Instagram">ig</a>
            <a href="${COMPANY.mapsUrl}" target="_blank" rel="noreferrer" class="drawer-social-btn" aria-label="Google">G</a>
          </div>
        </div>
      </aside>
    `;

    const openBtn = document.getElementById('openDrawerBtn');
    const closeBtn = document.getElementById('closeDrawerBtn');
    const backdrop = document.getElementById('drawerBackdrop');
    const drawer = document.getElementById('mobileDrawer');
    const svcBtn = document.getElementById('drawerServicesBtn');
    const submenu = document.getElementById('drawerSubmenu');

    function toggleDrawer(open) {
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
    }

    openBtn.addEventListener('click', () => toggleDrawer(true));
    closeBtn.addEventListener('click', () => toggleDrawer(false));
    backdrop.addEventListener('click', () => toggleDrawer(false));
    svcBtn.addEventListener('click', () => submenu.classList.toggle('collapsed'));
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }

  // Inject Floating Right-Edge Sticky Buttons
  const floatMount = document.getElementById('floating-actions-mount');
  if (floatMount) {
    floatMount.innerHTML = `
      <div class="floating-actions" aria-label="Quick contact actions">
        <a href="${COMPANY.phoneHref}" class="float-btn float-call" title="Call ${COMPANY.phone}" aria-label="Call Gateway Packers & Movers">${ICONS.phone}</a>
        <a href="${COMPANY.emailHref}" class="float-btn float-mail" title="Email ${COMPANY.email}" aria-label="Email Gateway Packers & Movers">${ICONS.mail}</a>
        <a href="${COMPANY.whatsappHref}" target="_blank" rel="noreferrer" class="float-btn float-whatsapp" title="Chat on WhatsApp" aria-label="WhatsApp">${ICONS.whatsapp}</a>
      </div>
    `;
  }

  // Inject Footer
  const footerMount = document.getElementById('site-footer-mount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div>
            <div class="footer-logo-card">
              <img src="./images/logo-card.png" alt="Gateway Packers & Movers - Relocate Your Dream's" />
            </div>
            <p class="footer-about-text">${COMPANY.summary}</p>
            <div class="footer-socials">
              <a href="${COMPANY.whatsappHref}" target="_blank" rel="noreferrer" class="footer-social-box" aria-label="Facebook">f</a>
              <a href="${COMPANY.whatsappHref}" target="_blank" rel="noreferrer" class="footer-social-box" aria-label="Twitter">X</a>
              <a href="${COMPANY.whatsappHref}" target="_blank" rel="noreferrer" class="footer-social-box" aria-label="LinkedIn">in</a>
              <a href="${COMPANY.mapsUrl}" target="_blank" rel="noreferrer" class="footer-social-box" aria-label="Google+">G+</a>
            </div>
          </div>

          <div>
            <h3 class="footer-col-title">CONTACT INFO</h3>
            <div class="footer-contact-row">
              <div class="footer-contact-icon-box">${ICONS.pin}</div>
              <div class="footer-contact-val">${COMPANY.address}</div>
            </div>
            <div class="footer-contact-row">
              <div class="footer-contact-icon-box">${ICONS.mail}</div>
              <div>
                <div class="footer-contact-label">Email:</div>
                <a href="${COMPANY.emailHref}" class="footer-contact-val">${COMPANY.email}</a>
              </div>
            </div>
            <div class="footer-contact-row">
              <div class="footer-contact-icon-box">${ICONS.phone}</div>
              <div>
                <div class="footer-contact-label">Phone:</div>
                <a href="${COMPANY.phoneHref}" class="footer-contact-val">${COMPANY.phone}</a>
              </div>
            </div>
          </div>

          <div>
            <h3 class="footer-col-title">USEFUL LINKS</h3>
            <ul class="footer-links-list">
              <li><a href="index.html" class="footer-link-btn">${ICONS.chevronRight}<span>Home</span></a></li>
              <li><a href="about.html" class="footer-link-btn">${ICONS.chevronRight}<span>About Us</span></a></li>
              <li><a href="services.html" class="footer-link-btn">${ICONS.chevronRight}<span>Services</span></a></li>
              <li><a href="branches.html" class="footer-link-btn">${ICONS.chevronRight}<span>Our Branches</span></a></li>
              <li><a href="gallery.html" class="footer-link-btn">${ICONS.chevronRight}<span>Gallery</span></a></li>
              <li><a href="contact.html" class="footer-link-btn">${ICONS.chevronRight}<span>Contact</span></a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container">
            &copy; ${new Date().getFullYear()} Gateway Packers &amp; Movers. All Rights Reserved. | Relocate Your Dream's
          </div>
        </div>
      </footer>
    `;
  }

  // Handle Quote Forms cleanly across all pages
  document.querySelectorAll('.js-quote-form').forEach((form) => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const data = new FormData(form);
      const fullName = (data.get('fullName') || 'Customer').toString();
      const phone = (data.get('phone') || '').toString();
      const fromCity = (data.get('fromCity') || '').toString();
      const toCity = (data.get('toCity') || '').toString();
      const service = (data.get('service') || 'Relocation').toString();
      const refId = 'GPM-' + Math.floor(100000 + Math.random() * 900000);
      const waText = encodeURIComponent(
        `Hello Gateway Packers & Movers, I need a free quote (${refId}):\nName: ${fullName}\nPhone: ${phone}\nFrom: ${fromCity}\nTo: ${toCity}\nService: ${service}`
      );

      const container = form.parentElement;
      form.style.display = 'none';
      const box = document.createElement('div');
      box.className = 'quote-success-box';
      box.innerHTML = `
        <div style="font-weight:700;margin-bottom:8px;">Quote Request Received! (Ref: ${refId})</div>
        <p style="margin:0 0 14px;font-size:14.5px;">
          Thank you, <strong>${fullName}</strong>. Our Puzhal, Chennai relocation team will reach out on <strong>${phone}</strong> for your move from <strong>${fromCity}</strong> to <strong>${toCity}</strong>.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <a href="https://wa.me/919566078500?text=${waText}" target="_blank" rel="noreferrer" class="btn-primary-red" style="background:#25d366;padding:10px 18px;font-size:14px;">Send on WhatsApp</a>
          <button type="button" class="service-tab-btn js-reset-quote">Submit Another Quote</button>
        </div>
      `;
      container.appendChild(box);
      box.querySelector('.js-reset-quote').addEventListener('click', () => {
        box.remove();
        form.reset();
        form.style.display = '';
      });
    });
  });

  // Service tabs on services.html
  const tabBtns = document.querySelectorAll('.js-service-tab');
  const servicePanels = document.querySelectorAll('.js-service-panel');
  if (tabBtns.length && servicePanels.length) {
    function activateService(id) {
      const targetId = document.getElementById(id) ? id : 'domestic-relocation';
      tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.service === targetId));
      servicePanels.forEach((p) => {
        p.style.display = p.id === targetId ? 'block' : 'none';
      });
      const bannerTitle = document.getElementById('serviceBannerTitle');
      const bannerCrumb = document.getElementById('serviceBannerCrumb');
      const activeBtn = document.querySelector(`.js-service-tab[data-service="${targetId}"]`);
      if (bannerTitle && activeBtn) bannerTitle.textContent = activeBtn.textContent;
      if (bannerCrumb && activeBtn) bannerCrumb.textContent = 'SERVICES >> ' + activeBtn.textContent;
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.location.hash = btn.dataset.service;
        activateService(btn.dataset.service);
      });
    });

    window.addEventListener('hashchange', () => {
      const hashId = window.location.hash.replace('#', '');
      if (hashId) activateService(hashId);
    });

    const initialHash = window.location.hash.replace('#', '');
    activateService(initialHash || 'domestic-relocation');
  }

  // Lightbox on gallery.html
  const galleryCards = document.querySelectorAll('.js-gallery-card');
  const modal = document.getElementById('galleryModal');
  if (galleryCards.length && modal) {
    const mTitle = document.getElementById('modalTitle');
    const mCat = document.getElementById('modalCategory');
    const mCaption = document.getElementById('modalCaption');
    const mVisual = document.getElementById('modalVisual');
    const mClose = document.getElementById('modalCloseBtn');

    galleryCards.forEach((card) => {
      card.addEventListener('click', () => {
        mTitle.textContent = card.dataset.title || '';
        mCat.textContent = card.dataset.category || '';
        mCaption.textContent = card.dataset.caption || '';
        mVisual.innerHTML = card.querySelector('.gallery-visual').innerHTML;
        modal.classList.add('open');
      });
    });

    mClose.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }
})();
