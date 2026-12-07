(() => {
  const onServicePage = window.location.pathname.includes('/services/');
  const prefix = onServicePage ? '' : 'services/';
  const aboutHref = onServicePage ? '../about.html' : 'about.html';
  const consultationTopics = {
    'seller-account-setup.html': 'seller account setup',
    'amazon-product-listing.html': 'Amazon product listing',
    'flipkart-product-listing.html': 'Flipkart product listing',
    'amazon-account-management.html': 'Amazon account management',
    'flipkart-account-management.html': 'Flipkart account management',
    'meta-ads-management.html': 'Meta Ads management',
    'social-media-management.html': 'social media management',
    'web-development.html': 'website development'
  };
  const currentPage = window.location.pathname.split('/').pop();
  const consultationTopic = consultationTopics[currentPage] || 'ecommerce growth';
  const consultationMessage = `Hi Scalvora, I'd like to discuss ${consultationTopic}.`;
  const consultationHref = `https://wa.me/919209248049?text=${encodeURIComponent(consultationMessage)}`;
  document.querySelectorAll('.nav-cta, .mobile-menu-cta, .hero .primary, .contact-button, a[href="#contact"]').forEach(link => {
    link.href = consultationHref;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${link.textContent.trim()} on WhatsApp`);
  });
  const groups = [
    {
      title: 'Marketplace services',
      links: [
        ['Seller account setup', 'seller-account-setup.html', '✳'],
        ['Amazon product listing', 'amazon-product-listing.html', '◈'],
        ['Flipkart product listing', 'flipkart-product-listing.html', '▧'],
        ['Amazon account management', 'amazon-account-management.html', '⌁'],
        ['Flipkart account management', 'flipkart-account-management.html', '↗']
      ]
    },
    {
      title: 'Marketing & growth',
      links: [
        ['Meta Ads management', 'meta-ads-management.html', '✺'],
        ['Social media management', 'social-media-management.html', '✦']
      ]
    },
    {
      title: 'Digital experiences',
      links: [
        ['Web development', 'web-development.html', '⌘']
      ]
    }
  ];
  const makeLink = ([label, file, icon]) => `<a class="mega-link" href="${prefix}${file}"><span class="mega-icon" aria-hidden="true">${icon}</span><span>${label}</span></a>`;
  const desktopLink = [...document.querySelectorAll('header nav a')].find(a => a.textContent.trim() === 'Services');
  if (desktopLink) {
    const dropdown = document.createElement('details');
    dropdown.className = 'services-dropdown';
    dropdown.innerHTML = `<summary>Services<span class="services-chevron" aria-hidden="true"></span></summary><div class="services-mega" aria-label="Service pages"><div class="mega-heading"><div><span>Explore what we do</span><strong>One partner. The right expertise for each stage.</strong></div><a href="${onServicePage ? '../index.html#services' : '#services'}">View all services</a></div><div class="mega-columns">${groups.map(group => `<div class="mega-column"><h2>${group.title}</h2>${group.links.map(makeLink).join('')}</div>`).join('')}</div></div>`;
    desktopLink.replaceWith(dropdown);
    let closeTimer;
    dropdown.addEventListener('mouseenter', () => { clearTimeout(closeTimer); if (matchMedia('(hover: hover)').matches) dropdown.open = true; });
    dropdown.addEventListener('mouseleave', () => { if (matchMedia('(hover: hover)').matches) closeTimer = setTimeout(() => { dropdown.open = false; }, 160); });
    document.addEventListener('pointerdown', event => { if (!dropdown.contains(event.target)) dropdown.open = false; });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') dropdown.open = false; });
  }
  const mobileLink = [...document.querySelectorAll('.mobile-menu-panel > a')].find(a => a.textContent.trim() === 'Services');
  if (mobileLink) {
    const mobileServices = document.createElement('details');
    mobileServices.className = 'mobile-services';
    mobileServices.innerHTML = `<summary>Services<span aria-hidden="true">+</span></summary><div class="mobile-services-list">${groups.map(group => `<div><strong>${group.title}</strong>${group.links.map(([label, file]) => `<a href="${prefix}${file}">${label}</a>`).join('')}</div>`).join('')}</div>`;
    mobileLink.replaceWith(mobileServices);
  }
  const addAboutLink = (container, beforeLabel) => {
    if (!container || [...container.querySelectorAll('a')].some(a => a.textContent.trim().toLowerCase() === 'about us')) return;
    const before = [...container.querySelectorAll('a')].find(a => a.textContent.trim() === beforeLabel);
    if (!before) return;
    const link = document.createElement('a');
    link.href = aboutHref;
    link.textContent = 'About us';
    if (window.location.pathname.endsWith('/about.html')) link.setAttribute('aria-current', 'page');
    before.before(link);
  };
  addAboutLink(document.querySelector('header nav'), 'Portfolio');
  addAboutLink(document.querySelector('.mobile-menu-panel'), 'Portfolio');
  addAboutLink(document.querySelector('.footer-links'), 'Portfolio');
  if (!document.querySelector('[data-help-centre-styles]')) {
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = onServicePage ? '../help-centre.css' : 'help-centre.css';
    style.dataset.helpCentreStyles = '';
    document.head.append(style);
  }
  if (!document.querySelector('[data-help-centre-script]')) {
    const script = document.createElement('script');
    script.src = onServicePage ? '../help-centre.js' : 'help-centre.js';
    script.defer = true;
    script.dataset.helpCentreScript = '';
    document.body.append(script);
  }
})();
