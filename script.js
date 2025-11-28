// script.js — nav toggle, scroll spy, contact form (mailto fallback) and Product Explorer for A3 Mobility

document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', function () {
    if (!nav) return;
    nav.classList.toggle('open');
    navToggle.classList.toggle('open');
  });

  // Close mobile nav after clicking a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 980 && nav) {
        nav.classList.remove('open');
        navToggle.classList.remove('open');
      }
    });
  });

  // Scroll spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector('.nav-link[href="#' + id + '"]');
      if (!link) return;
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Contact form handling
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const clearBtn = document.getElementById('clearBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = (document.getElementById('name') || {}).value || '';
      const email = (document.getElementById('email') || {}).value || '';
      const company = (document.getElementById('company') || {}).value || '';
      const message = (document.getElementById('message') || {}).value || '';

      if (!name.trim() || !email.trim() || !message.trim()) {
        if (formStatus) {
          formStatus.textContent = 'Please complete name, email and message.';
          formStatus.style.color = '#d9534f';
        }
        return;
      }

      const subject = encodeURIComponent('Import Enquiry — A3 Mobility: ' + (company || name));
      const body = encodeURIComponent(
        'Name: ' + name + '\n' +
        (company ? ('Company: ' + company + '\n') : '') +
        'Email: ' + email + '\n\n' +
        'Message:\n' + message
      );

      if (formStatus) {
        formStatus.textContent = 'Opening your email client to send enquiry...';
        formStatus.style.color = '#007b7b';
      }

      setTimeout(function () {
        window.location.href = 'mailto:sales@a3mobility.com?subject=' + subject + '&body=' + body;
      }, 450);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      ['name', 'email', 'company', 'message'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      if (formStatus) formStatus.textContent = '';
    });
  }

  /* ---------------------------
     Product Explorer data + functions
     --------------------------- */
  const productData = {
    mobiles: {
      title: 'Mobiles',
      note: 'Imported mobile devices curated for retail and reseller channels.',
      subcategories: [
        { brand: 'iPhone', desc: 'Premium smartphones from Apple. Reliable performance, ecosystem-ready.', types: ['iPhone 17 Pro', 'iPhone 16 plus'] },
        { brand: 'Samsung', desc: 'Flagship and mid-range Galaxy devices with powerful displays.', types: ['Galaxy S25 ultra', 'Galaxy A54'] },
        { brand: 'Redmi', desc: 'Value-focused phones with strong battery life and affordability.', types: ['Redmi Note 12', 'Redmi 11'] },
        { brand: 'OnePlus', desc: 'Performance-oriented Android phones with clean software.', types: ['OnePlus 11', 'OnePlus Nord 3'] }
      ]
    },
    laptops: {
      title: 'Laptops & Tablets',
      note: 'Imported computing devices for productivity, creative and enterprise use.',
      subcategories: [
        { brand: 'iPad', desc: 'Apple tablets for mobility, creative work and education.', types: ['iPad Pro 11"', 'iPad Air'] },
        { brand: 'iMac', desc: 'All-in-one desktop solutions from Apple ideal for design and professional workflows.', types: ['iMac 24"', 'iMac (previous-gen)'] },
        { brand: 'Samsung Galaxy Book', desc: 'Windows laptops blending portability and performance.', types: ['Galaxy Book3 Pro', 'Galaxy Book2'] },
        { brand: 'Lenovo', desc: 'Business and consumer laptops with durability and service options.', types: ['ThinkPad T14', 'IdeaPad 3'] },
        { brand: 'HP', desc: 'Wide range of laptops from enterprise to consumer segments.', types: ['HP EliteBook', 'HP Pavilion'] }
      ]
    },
    printers: {
      title: 'Printers (brand-wise)',
      note: 'We import a broad range of printers: home, office multifunction and industrial models.',
      subcategories: [
        { brand: 'Kyocera', desc: 'Robust, cost-efficient printers for office environments.', types: ['Kyocera ECOSYS P', 'Kyocera MFP X'] },
        { brand: 'HP', desc: 'Popular laser and inkjet printers with extensive service support.', types: ['HP LaserJet Pro', 'HP OfficeJet Pro'] },
        { brand: 'Canon', desc: 'Known for photo-quality output and versatile multifunction devices.', types: ['Canon PIXMA', 'Canon imageRUNNER'] },
        { brand: 'Epson', desc: 'Inkjet and industrial printing solutions for diverse applications.', types: ['Epson EcoTank', 'Epson WorkForce'] }
      ]
    },
    ecommerce: {
      title: 'E-commerce Services',
      note: 'Seller account support on major marketplaces (we provide inventory ready for seller onboarding).',
      subcategories: [
        { brand: 'Amazon', desc: 'Support for Amazon seller account setup, product listing and FBA readiness.', types: ['Seller Account Setup', 'FBA/Logistics Support'] },
        { brand: 'Flipkart', desc: 'Flipkart marketplace onboarding and seller operations assistance in India.', types: ['Seller Account Setup', 'Logistics & Returns'] }
      ]
    }
  };

  // Render creative category (cards + modal wiring)
  function renderCategoryCreative(key) {
    const container = document.getElementById('productContent');
    if (!container) return;
    container.innerHTML = '';

    const data = productData[key];
    if (!data) return;

    // Note
    const note = document.createElement('div');
    note.className = 'product-note';
    note.textContent = data.note;
    container.appendChild(note);

    // Grid
    const grid = document.createElement('div');
    grid.className = 'subcategory-grid';

    data.subcategories.forEach(sub => {
      const card = document.createElement('article');
      card.className = 'subcard';
      card.setAttribute('tabindex', '0');

      const title = document.createElement('h4');
      title.textContent = sub.brand;

      const desc = document.createElement('p');
      desc.textContent = sub.desc;

      const typesWrapper = document.createElement('div');
      typesWrapper.className = 'types';

      sub.types.forEach(type => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = type;
        typesWrapper.appendChild(chip);
      });

      const view = document.createElement('div');
      view.style.marginTop = '8px';
      const detailBtn = document.createElement('button');
      detailBtn.className = 'btn btn-outline';
      detailBtn.style.fontWeight = 700;
      detailBtn.textContent = 'View Details';
      detailBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openProductModal(sub);
      });
      view.appendChild(detailBtn);

      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(typesWrapper);
      card.appendChild(view);

      // click opens modal too
      card.addEventListener('click', () => openProductModal(sub));
      card.addEventListener('keypress', (e) => { if (e.key === 'Enter' || e.key === ' ') openProductModal(sub); });

      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  /* modal helpers */
  function openProductModal(sub) {
    const modal = document.getElementById('productModal');
    const title = document.getElementById('modalTitle');
    const desc = document.getElementById('modalDesc');
    const typesContainer = document.getElementById('modalTypes');

    if (!modal || !title || !desc || !typesContainer) return;

    title.textContent = sub.brand;
    desc.textContent = sub.desc;
    typesContainer.innerHTML = '';
    sub.types.forEach(t => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = t;
      typesContainer.appendChild(chip);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');

    // focus close button for accessibility
    const close = document.getElementById('modalClose');
    if (close) close.focus();
  }

  function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // Modal event wiring & tab wiring
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProductModal);
  if (modalClose) modalClose.addEventListener('click', closeProductModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeProductModal(); });

  // Tabs wiring (use creative renderer)
  const tabs = document.querySelectorAll('.product-tabs .tab');
  if (tabs && tabs.length) {
    tabs.forEach(t => {
      t.addEventListener('click', () => {
        tabs.forEach(x => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
        t.classList.add('active'); t.setAttribute('aria-selected', 'true');
        renderCategoryCreative(t.dataset.category);
      });
    });

    // initial render using active tab or default
    const activeTab = document.querySelector('.product-tabs .tab.active');
    const def = activeTab ? activeTab.dataset.category : 'mobiles';
    renderCategoryCreative(def);
  }
});
