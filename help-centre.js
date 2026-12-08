(() => {
  if (document.getElementById('hc-widget')) return;

  const scriptBase = document.currentScript ? new URL('.', document.currentScript.src) : new URL('/', window.location.href);
  const servicePrefix = new URL('services/', scriptBase).href;
  const homePrefix = new URL('index.html', scriptBase).href;
  const questions = [
    { category: 'Getting started', q: 'Which marketplaces can you help me sell on?', a: 'Our current service pages cover seller setup and support for Amazon and Flipkart, with onboarding guidance also describing Meesho and Myntra. Tell us which platform you are considering so we can discuss the right scope for your products.', keywords: 'amazon flipkart meesho myntra platform channel sell register', link: 'seller-account-setup.html' },
    { category: 'Getting started', q: 'What do I need to open a seller account?', a: 'Requirements vary by marketplace and category. You will generally need business and contact details, tax information where applicable, bank details, and product information. We can help you prepare a platform-specific checklist before registration.', keywords: 'documents gst pan bank registration verification setup account', link: 'seller-account-setup.html' },
    { category: 'Getting started', q: 'Can you guarantee seller account approval?', a: 'No. The marketplace makes the final decision on verification, category approval and account activation. We help you prepare accurate information, follow the steps and respond to open requirements.', keywords: 'guarantee approval verification rejected suspended', link: 'seller-account-setup.html' },
    { category: 'Getting started', q: 'How long does seller registration take?', a: 'There is no universal timeline. It depends on your documents, chosen marketplace, product category and the platform’s review process. We can identify the steps that are within your control and keep track of what is pending.', keywords: 'time days duration launch registration verification', link: 'seller-account-setup.html' },
    { category: 'Getting started', q: 'Can I start with only one marketplace?', a: 'Yes. A focused launch on one marketplace can be a sensible starting point. We can plan the next channels after your catalogue and operations are ready.', keywords: 'one single platform marketplace start small', link: 'seller-account-setup.html' },
    { category: 'Product listings', q: 'What is included in Amazon product listing support?', a: 'Depending on the agreed scope, support can include titles, bullets, descriptions, category and attribute mapping, variants, image guidance, uploads and listing-error fixes. We confirm the work against your catalogue before starting.', keywords: 'amazon listing catalogue upload titles description images a plus', link: 'amazon-product-listing.html' },
    { category: 'Product listings', q: 'Do you also create Flipkart product listings?', a: 'Yes. Flipkart listing support focuses on clear copy, correct categories and attributes, product images, specifications and variants, so the product page is accurate and easier for customers to understand.', keywords: 'flipkart listing catalogue upload images variants', link: 'flipkart-product-listing.html' },
    { category: 'Product listings', q: 'Can you upload a large product catalogue?', a: 'We can discuss single or bulk product uploads. The right method depends on catalogue size, the quality of your source data and the marketplace’s current requirements. We will first clarify what information and assets you can provide.', keywords: 'bulk many products sku spreadsheet catalogue upload', link: 'amazon-product-listing.html' },
    { category: 'Product listings', q: 'Will better listings guarantee more sales?', a: 'No listing can guarantee sales or search placement. Clear, accurate content helps shoppers understand your products and gives your catalogue a stronger foundation, but results also depend on pricing, competition, availability, reviews and other factors.', keywords: 'sales ranking seo guarantee conversion listing', link: 'amazon-product-listing.html' },
    { category: 'Product listings', q: 'What product information should I prepare?', a: 'Useful starting material includes product names, dimensions and specifications, variants, prices, stock details, images and any approved claims or certifications. Missing information can be identified during the catalogue review.', keywords: 'images photos specifications details data sku catalogue preparation', link: 'flipkart-product-listing.html' },
    { category: 'Account management', q: 'What does Amazon account management cover?', a: 'The scope can include catalogue upkeep, stock and order signals, account-health notices, campaign review and reporting. We agree responsibilities with your team first so there is a clear boundary between your decisions and our support.', keywords: 'amazon management ongoing health inventory orders returns ads', link: 'amazon-account-management.html' },
    { category: 'Account management', q: 'What does Flipkart account management cover?', a: 'Flipkart support can cover product pages, inventory and fulfilment visibility, order or return issues, account notices, and promotion planning where included in the agreed scope.', keywords: 'flipkart management ongoing health inventory orders returns promotions', link: 'flipkart-account-management.html' },
    { category: 'Account management', q: 'Can you manage orders and returns?', a: 'We can discuss monitoring order and return issues and coordinating actions with the people who own fulfilment. The exact tasks depend on your systems and the service scope we agree with you.', keywords: 'orders returns refund fulfillment shipping delivery', link: 'flipkart-account-management.html' },
    { category: 'Account management', q: 'Will I keep control of my seller account?', a: 'Yes. Your business keeps ownership of its account and decisions. We define access, responsibilities and review points with you before any ongoing management work begins.', keywords: 'access password ownership control seller central', link: 'amazon-account-management.html' },
    { category: 'Marketing', q: 'Do you manage Facebook and Instagram ads?', a: 'Our Meta Ads service covers planning, creative direction, campaign setup, monitoring and improvement for Facebook and Instagram, subject to the agreed scope. We begin with your audience, goal and available budget.', keywords: 'meta facebook instagram advertising paid ads campaigns', link: 'meta-ads-management.html' },
    { category: 'Marketing', q: 'How is the Meta Ads work scoped?', a: 'We begin with your campaign goal, audience, creative needs and available ad budget. The team then agrees the work and review rhythm with you before launch.', keywords: 'ads budget scope campaign planning process', link: 'meta-ads-management.html' },
    { category: 'Marketing', q: 'Can you help with organic social media?', a: 'Yes. Social media management can include content planning, posts and reels, publishing and review of what resonates. We tailor the plan to the channels and voice that suit your brand.', keywords: 'social media organic instagram facebook linkedin posts reels content', link: 'social-media-management.html' },
    { category: 'Marketing', q: 'Do you guarantee leads or sales from ads?', a: 'No. Ad outcomes depend on the offer, audience, creative, landing experience, budget and market conditions. We can set a clear goal and review campaign signals with you, without promising a specific result.', keywords: 'guarantee leads sales roas results performance ads', link: 'meta-ads-management.html' },
    { category: 'Web development', q: 'Can you build an ecommerce website?', a: 'Yes. Our web-development service covers responsive design and development with a clear visitor journey. The platform, pages, integrations and launch scope are discussed for each project.', keywords: 'website ecommerce web development shopify wordpress store online', link: 'web-development.html' },
    { category: 'Web development', q: 'Will the website work on mobile?', a: 'Responsive layout is part of the web-development approach. We plan and review the experience across desktop, tablet and phone screens before launch.', keywords: 'mobile responsive tablet devices screen website', link: 'web-development.html' },
    { category: 'Web development', q: 'Can I see examples of websites you have worked on?', a: 'Yes. The portfolio on this site includes website walkthroughs from the parent company, Arvian Business Solutions. You can explore those projects in the Web development section of the portfolio.', keywords: 'examples portfolio previous work projects websites videos', page: `${homePrefix}#portfolio` },
    { category: 'Working together', q: 'How do we start working together?', a: 'Tell us what you sell, the channels you use and the challenge you want to solve. We can then discuss priorities and agree a scope before any work begins.', keywords: 'start consultation call contact process onboarding', page: `${homePrefix}#contact` },
    { category: 'Working together', q: 'Can I request a tailored service scope?', a: 'Yes. Tell us your platform, product range and current challenge. We can discuss which tasks are most useful now and define a clear scope before work begins.', keywords: 'custom scope proposal service work consultation', page: `${homePrefix}#contact` },
    { category: 'Working together', q: 'Do you offer one-time and ongoing support?', a: 'Both kinds of work are represented on the site: launch or listing projects, and ongoing account or marketing support. We can help you decide what fits your current stage.', keywords: 'monthly one time ongoing retainer project support', page: `${homePrefix}#contact` },
    { category: 'Working together', q: 'Who is behind the portfolio shown here?', a: 'The featured portfolio belongs to Arvian Business Solutions, the parent company. It is labelled as parent-company work so you can view the examples with the right context.', keywords: 'portfolio parent arvian clients case studies proof', page: `${homePrefix}#portfolio` }
  ];

  const categories = ['Getting started', 'Product listings', 'Account management', 'Marketing', 'Web development', 'Working together'];
  const synonyms = {
    register: 'registration setup onboarding account', registration: 'register setup onboarding account',
    list: 'listing catalogue upload products', listing: 'list catalogue upload products',
    support: 'help manage management service', manage: 'management support account',
    advert: 'ads advertising meta facebook instagram', ads: 'advertising campaigns meta',
    site: 'website web development', website: 'site web development',
    phone: 'mobile responsive contact call', mobile: 'phone responsive website',
    proof: 'portfolio examples projects', results: 'sales leads performance guarantee'
  };
  const normal = value => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const stopWords = new Set(['the', 'and', 'are', 'can', 'you', 'your', 'how', 'what', 'does', 'for', 'with', 'this', 'that', 'from', 'our', 'have', 'want', 'need', 'about', 'please', 'tell', 'more', 'there', 'any', 'will', 'much', 'many']);
  const tokens = value => normal(value).split(' ').filter(word => word.length > 2 && !stopWords.has(word));
  const score = (item, query) => {
    const phrase = normal(query);
    if (!phrase) return 0;
    const title = normal(item.q);
    const body = normal(`${item.category} ${item.a} ${item.keywords}`);
    let value = title.includes(phrase) ? 14 : 0;
    for (const word of tokens(query)) {
      const relatives = [word, ...tokens(synonyms[word] || '')];
      const best = relatives.reduce((max, term) => Math.max(max,
        title.split(' ').some(part => part === term || part.startsWith(term)) ? 5 : 0,
        body.split(' ').some(part => part === term || part.startsWith(term)) ? 2 : 0
      ), 0);
      value += best;
    }
    return value;
  };
  const resultsFor = query => questions.map((item, index) => ({ item, index, score: score(item, query) })).filter(result => result.score > 0).sort((a, b) => b.score - a.score).slice(0, 7);
  const popular = [1, 5, 10, 14, 18, 22];
  const icon = {
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17h.01M9.1 9a3 3 0 0 1 5.8 1.1c0 2-2.9 2.1-2.9 4"/><circle cx="12" cy="12" r="9"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.5-.7L4 20l1.2-4.5a8 8 0 1 1 14.8-4Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="m3 20 18-8L3 4l2.4 7.9L21 12 5.4 12.1 3 20Z"/></svg>'
  };

  const widget = document.createElement('div');
  widget.id = 'hc-widget';
  widget.innerHTML = `
    <a class="hc-whatsapp" href="https://wa.me/919209248049" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp at +91 92092 48049" title="Chat on WhatsApp"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M27 15.5a11 11 0 0 1-16.5 9.5L4 27l2-6.4A11 11 0 1 1 27 15.5Z"/><path d="M11.1 10.4c-.5.5-.8 1.3-.7 2 .3 3.1 4.5 7.5 7.6 8.1.8.1 1.6-.1 2.1-.7l1-1.3-3.4-1.8-1.2 1.3a9.7 9.7 0 0 1-3.4-3.4l1.3-1.1-1.8-3.3-1.5.2Z"/></svg></a>
    <button class="hc-launcher" type="button" aria-label="Open help centre" aria-expanded="false" aria-controls="hc-panel"><span class="hc-launcher-icon">${icon.chat}</span><span class="hc-launcher-label">Need help?</span><span class="hc-launcher-spark" aria-hidden="true">✦</span></button>
    <section class="hc-panel" id="hc-panel" aria-label="Help centre and automated support" hidden>
      <div class="hc-top"><div class="hc-top-row"><button class="hc-back" type="button" aria-label="Back to help centre" hidden>${icon.back}</button><span class="hc-top-brand"><span class="hc-brand-mark">✳</span><span><strong>Help Centre</strong><small>Answers for your next move</small></span></span><button class="hc-close" type="button" aria-label="Close help centre">${icon.close}</button></div><div class="hc-top-intro"><span>HERE TO HELP</span><h2>Hi there <span aria-hidden="true">✳</span></h2><p>Find a clear answer, or ask our automated support guide.</p></div></div>
      <div class="hc-body" tabindex="-1"></div>
      <div class="hc-bottom"><span>Answers are automated, not a live chat.</span><a href="${homePrefix}#contact">Contact the team</a></div>
    </section>`;
  document.body.append(widget);
  const launcher = widget.querySelector('.hc-launcher');
  const panel = widget.querySelector('.hc-panel');
  const body = widget.querySelector('.hc-body');
  const back = widget.querySelector('.hc-back');
  const topIntro = widget.querySelector('.hc-top-intro');
  const heading = widget.querySelector('.hc-top-brand strong');
  let view = 'home';
  let answerOrigin = 'search';
  let previousFocus = null;
  let chatHistory = [];

  function button(label, className, onClick) {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = className;
    node.textContent = label;
    node.addEventListener('click', onClick);
    return node;
  }
  function setView(next) {
    view = next;
    panel.dataset.view = next;
    back.hidden = next === 'home';
    topIntro.hidden = next !== 'home';
    heading.textContent = next === 'home' ? 'Help Centre' : next === 'search' ? 'Search answers' : 'Support guide';
    body.replaceChildren();
    body.scrollTop = 0;
    if (next === 'home') renderHome();
    if (next === 'search') renderSearch();
    if (next === 'chat') renderChat();
  }
  function questionRow(item, index, destination = 'search') {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'hc-question';
    row.innerHTML = `<span class="hc-question-icon">${icon.help}</span><span class="hc-question-text"></span><span class="hc-question-chevron" aria-hidden="true">›</span>`;
    row.querySelector('.hc-question-text').textContent = item.q;
    row.addEventListener('click', () => {
      if (destination === 'chat') ask(item.q);
      else {
        if (view !== 'answer') answerOrigin = view;
        showAnswer(index);
      }
    });
    return row;
  }
  function renderHome() {
    const searchCard = document.createElement('button');
    searchCard.type = 'button';
    searchCard.className = 'hc-home-card hc-search-card';
    searchCard.innerHTML = `<span class="hc-home-icon">${icon.search}</span><span><strong>Search for answers</strong><small>Browse practical guides and common questions</small></span><b aria-hidden="true">›</b>`;
    searchCard.addEventListener('click', () => setView('search'));
    const chatCard = document.createElement('button');
    chatCard.type = 'button';
    chatCard.className = 'hc-home-card hc-chat-card';
    chatCard.innerHTML = `<span class="hc-home-icon">${icon.chat}</span><span><strong>Ask the support guide</strong><small>Friendly, automated answers from our help library</small></span><b aria-hidden="true">›</b>`;
    chatCard.addEventListener('click', () => setView('chat'));
    const label = document.createElement('div');
    label.className = 'hc-list-label';
    label.textContent = 'Popular questions';
    const list = document.createElement('div');
    list.className = 'hc-question-list';
    popular.slice(0, 3).forEach(index => list.append(questionRow(questions[index], index)));
    body.append(searchCard, chatCard, label, list);
  }
  function renderSearch(initial = '') {
    const field = document.createElement('label');
    field.className = 'hc-search-field';
    field.innerHTML = `${icon.search}<span class="hc-sr-only">Search help articles</span><input type="search" placeholder="Search for answers" autocomplete="off" />`;
    const input = field.querySelector('input');
    input.value = initial;
    const status = document.createElement('p');
    status.className = 'hc-search-status';
    status.setAttribute('aria-live', 'polite');
    const resultList = document.createElement('div');
    resultList.className = 'hc-question-list';
    const renderResults = () => {
      resultList.replaceChildren();
      const query = input.value.trim();
      if (!query) {
        status.textContent = 'Browse by topic or try a question';
        const chips = document.createElement('div');
        chips.className = 'hc-topic-chips';
        categories.forEach(category => chips.append(button(category, 'hc-topic-chip', () => { input.value = category; renderResults(); input.focus(); })));
        resultList.append(chips);
        popular.forEach(index => resultList.append(questionRow(questions[index], index)));
        return;
      }
      const matches = resultsFor(query);
      if (matches.length) {
        status.textContent = `${matches.length} related ${matches.length === 1 ? 'answer' : 'answers'} for “${query}”`;
        matches.forEach(({ item, index }) => resultList.append(questionRow(item, index)));
      } else {
        status.textContent = `No exact answer for “${query}”. Try a nearby topic:`;
        const terms = tokens(query);
        const nearby = questions.map((item, index) => ({ item, index, overlap: terms.filter(term => normal(`${item.q} ${item.keywords}`).includes(term.slice(0, 4))).length })).sort((a, b) => b.overlap - a.overlap).slice(0, 4);
        nearby.forEach(({ item, index }) => resultList.append(questionRow(item, index)));
        resultList.append(button('Ask the support guide', 'hc-inline-action', () => { setView('chat'); const chatInput = body.querySelector('.hc-chat-input'); if (chatInput) { chatInput.value = query; chatInput.focus(); } }));
      }
    };
    input.addEventListener('input', renderResults);
    body.append(field, status, resultList);
    renderResults();
    input.focus();
  }
  function showAnswer(index) {
    const item = questions[index];
    back.hidden = false;
    topIntro.hidden = true;
    heading.textContent = 'Help article';
    view = 'answer';
    panel.dataset.view = 'answer';
    body.replaceChildren();
    const article = document.createElement('article');
    article.className = 'hc-answer';
    const tag = document.createElement('span'); tag.className = 'hc-answer-tag'; tag.textContent = item.category;
    const title = document.createElement('h3'); title.textContent = item.q;
    const copy = document.createElement('p'); copy.textContent = item.a;
    const link = document.createElement('a'); link.href = item.page || `${servicePrefix}${item.link}`; link.textContent = item.page ? 'Explore this section' : 'Explore this service'; link.className = 'hc-article-link';
    article.append(tag, title, copy, link);
    const relatedTitle = document.createElement('div'); relatedTitle.className = 'hc-list-label'; relatedTitle.textContent = 'Related questions';
    const related = document.createElement('div'); related.className = 'hc-question-list';
    const sameCategory = questions.map((candidate, candidateIndex) => ({ candidate, candidateIndex })).filter(({ candidate, candidateIndex }) => candidateIndex !== index && candidate.category === item.category).slice(0, 3);
    sameCategory.forEach(({ candidate, candidateIndex }) => related.append(questionRow(candidate, candidateIndex)));
    body.append(article, relatedTitle, related);
  }
  function addMessage(role, message) {
    const thread = body.querySelector('.hc-chat-thread');
    if (!thread) return;
    const bubble = document.createElement('div');
    bubble.className = `hc-message hc-message-${role}`;
    const avatar = document.createElement('span');
    avatar.className = 'hc-message-avatar';
    avatar.textContent = role === 'guide' ? '✳' : 'You';
    const text = document.createElement('p');
    text.textContent = message;
    bubble.append(avatar, text);
    thread.append(bubble);
    thread.scrollTop = thread.scrollHeight;
  }
  function suggestionsFor(query, matchedIndex) {
    const related = matchedIndex == null ? popular.slice(0, 3) : questions.map((item, index) => ({ item, index })).filter(({ item, index }) => index !== matchedIndex && item.category === questions[matchedIndex].category).slice(0, 3).map(({ index }) => index);
    const container = body.querySelector('.hc-chat-suggestions');
    if (!container) return;
    container.replaceChildren();
    const caption = document.createElement('small'); caption.textContent = 'You could also ask';
    container.append(caption);
    related.forEach(index => container.append(button(questions[index].q, 'hc-suggestion', () => ask(questions[index].q))));
  }
  function ask(message) {
    const clean = message.trim().slice(0, 300);
    if (!clean) return;
    if (view !== 'chat') setView('chat');
    const formInput = body.querySelector('.hc-chat-input');
    if (formInput) formInput.value = '';
    chatHistory.push({ role: 'user', text: clean });
    addMessage('user', clean);
    const matches = resultsFor(clean);
    const match = matches[0] && matches[0].score >= 4 ? matches[0] : null;
    const response = match ? match.item.a : 'I do not have a reliable answer for that yet. I can help with seller setup, listings, account management, ads, social media and websites. For a question specific to your business, please contact the team.';
    const suggestions = body.querySelector('.hc-chat-suggestions');
    if (suggestions) suggestions.replaceChildren();
    const typing = document.createElement('div');
    typing.className = 'hc-typing';
    typing.textContent = 'Preparing an answer…';
    body.querySelector('.hc-chat-thread')?.append(typing);
    setTimeout(() => {
      typing.remove();
      chatHistory.push({ role: 'guide', text: response });
      if (view !== 'chat') return;
      addMessage('guide', response);
      suggestionsFor(clean, match ? match.index : null);
    }, 420);
  }
  function renderChat() {
    if (!chatHistory.length) chatHistory = [{ role: 'guide', text: 'Hi! I’m the automated support guide. Ask me about marketplace setup, listings, ongoing management, marketing or websites.' }];
    const note = document.createElement('div');
    note.className = 'hc-chat-note';
    note.innerHTML = '<span class="hc-guide-avatar">✳</span><span><strong>Support guide</strong><small>Automated answers · Not monitored live</small></span>';
    const thread = document.createElement('div');
    thread.className = 'hc-chat-thread';
    thread.setAttribute('role', 'log');
    thread.setAttribute('aria-live', 'polite');
    const suggestions = document.createElement('div');
    suggestions.className = 'hc-chat-suggestions';
    const form = document.createElement('form');
    form.className = 'hc-chat-form';
    form.innerHTML = `<label class="hc-sr-only" for="hc-chat-input">Your question</label><input class="hc-chat-input" id="hc-chat-input" placeholder="Ask your question…" maxlength="300" autocomplete="off" /><button type="submit" aria-label="Send question">${icon.send}</button>`;
    form.addEventListener('submit', event => { event.preventDefault(); ask(form.querySelector('input').value); });
    body.append(note, thread, suggestions, form);
    chatHistory.forEach(({ role, text }) => addMessage(role, text));
    if (chatHistory.length === 1) suggestionsFor('', null);
    body.querySelector('.hc-chat-input').focus();
  }
  function openPanel() {
    previousFocus = document.activeElement;
    panel.hidden = false;
    widget.classList.add('hc-open');
    launcher.setAttribute('aria-expanded', 'true');
    launcher.setAttribute('aria-label', 'Close help centre');
    setView('home');
    widget.querySelector('.hc-close').focus();
  }
  function closePanel() {
    panel.hidden = true;
    widget.classList.remove('hc-open');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-label', 'Open help centre');
    (previousFocus instanceof HTMLElement ? previousFocus : launcher).focus();
  }
  launcher.addEventListener('click', () => panel.hidden ? openPanel() : closePanel());
  widget.querySelector('.hc-close').addEventListener('click', closePanel);
  back.addEventListener('click', () => setView(view === 'answer' ? answerOrigin : 'home'));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) closePanel(); });
})();
