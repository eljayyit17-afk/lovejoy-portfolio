'use strict';

const root = document.documentElement;
root.classList.add('js');

// Keep the reading order aligned with the visual prototype after progressive enhancement.
const mainContent = document.querySelector('main');
['projects', 'creative', 'about', 'skills', 'experience', 'certifications', 'contact'].forEach(id => {
  const section = document.getElementById(id);
  if (mainContent && section) mainContent.append(section);
});
const sectionLabels = { projects: '01 / SELECTED WORK', creative: '02 / CREATIVE PORTFOLIO', about: '03 / GET TO KNOW ME', skills: '04 / MY TOOLKIT', experience: '05 — PROFESSIONAL JOURNEY', certifications: '06 / CONTINUOUS LEARNING', contact: '07 / SAY HELLO' };
Object.entries(sectionLabels).forEach(([id, label]) => {
  const labelNode = document.querySelector(`#${id} .eyebrow`);
  if (labelNode) labelNode.textContent = label;
});
document.querySelectorAll('.site-footer .navbar-brand').forEach(brand => { brand.innerHTML = 'lj<span>.</span>'; });

// Keep the hero copy aligned with the current portfolio direction.
const heroEyebrow = document.querySelector('.intro-section .eyebrow');
const heroActions = document.querySelector('.intro-actions');
if (heroEyebrow) heroEyebrow.textContent = 'HELLO, NICE TO MEET YOU.';
if (heroActions) heroActions.innerHTML = '<div class="intro-primary-actions" aria-label="Primary actions"><a class="button button-primary" href="#projects">Explore my work</a><a class="button button-secondary" href="#contact">Get in touch</a></div><div class="intro-secondary-actions" aria-label="Secondary links"><a class="text-link intro-resume" href="./CV-ITABLE,LOVE%20JOY%202.pdf" target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span></a><a class="text-link intro-github" href="https://github.com/eljayyit17-afk" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span></a></div><div class="intro-supporting-actions"><p class="intro-availability"><span class="opportunity-dot" aria-hidden="true"></span> Open to opportunities</p></div>';

const experienceSection = document.querySelector('#experience');
if (experienceSection) {
  const experiences = [
    ['Magellan Solutions', 'Web Development Intern (OJT)', 'Web Development', ['Supported the development and maintenance of Laravel-based web applications.', 'Assisted with frontend and backend development tasks.', 'Worked with PHP, Tailwind CSS, JavaScript, and PostgreSQL.', 'Assisted in debugging and improving existing system functionality.']],
    ['Dynamic Summit Life Insurance Agency', 'On-the-Job Training (OJT)', 'Administration & Digital Operations', ['Assisted with administrative tasks and document organization.', 'Supported email communication and daily office operations.', 'Gained experience using Meta Business Suite.', 'Assisted with digital content and promotional activities.']],
    ['Freelance Virtual Assistant', 'Virtual Assistant', 'Freelancing & Digital Support', ['Provided administrative and digital support.', 'Created promotional posters and visual materials.', 'Prepared and published social media promotional content.', 'Gained experience with Slack, Meta Ads, and digital collaboration tools.']]
  ];
  const list = experiences.map(([organization, role, category, responsibilities], index) => `<article class="experience-entry"><div class="experience-summary"><span class="experience-icon" aria-hidden="true">${['✦', '✿', '◇'][index]}</span><div class="experience-heading"><p class="experience-organization">${organization}</p><h3>${role}</h3><p class="experience-category">${category}</p></div><button class="experience-toggle" type="button" aria-expanded="false" aria-controls="experience-details-${index + 1}"><span aria-hidden="true">+</span><span class="visually-hidden">Show responsibilities</span></button></div><div class="experience-details" id="experience-details-${index + 1}" hidden><ul>${responsibilities.map(item => `<li>${item}</li>`).join('')}</ul></div></article>`).join('');
  experienceSection.innerHTML = `<div class="container"><div class="row g-5"><div class="col-lg-4"><p class="eyebrow">05 — PROFESSIONAL JOURNEY</p><h2 id="experience-heading">What I've done.</h2></div><div class="col-lg-7 offset-lg-1 experience-list">${list}</div></div></div>`;
  experienceSection.querySelectorAll('.experience-toggle').forEach(toggle => toggle.addEventListener('click', () => {
    const details = document.getElementById(toggle.getAttribute('aria-controls'));
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    toggle.querySelector('[aria-hidden="true"]').textContent = expanded ? '+' : '−';
    toggle.querySelector('.visually-hidden').textContent = expanded ? 'Show responsibilities' : 'Hide responsibilities';
    if (details) details.hidden = expanded;
  }));
}

const creativeWorks = [
  { title: 'Family Bundle', category: 'Insurance Promotions', image: 'assets/creative/family-bundle.webp' },
  { title: 'The Truth Is', category: 'Insurance Awareness', image: 'assets/creative/critical-illness-reminder.webp' },
  { title: 'Insurance Is for Everyone', category: 'Insurance Awareness', image: 'assets/creative/insurance-reminder.webp' },
  { title: 'Real Talk Lang', category: 'Social Media Engagement', image: 'assets/creative/real-talk.webp' },
  { title: 'Health and Financial Preparedness', category: 'Insurance Awareness', image: 'assets/creative/health-awareness.webp' },
  { title: 'Free Licensure Exam', category: 'Recruitment', image: 'assets/creative/licensure-exam.webp' }
];
const creativeHighlights = creativeWorks.slice(0, 5);
const creativeCategories = ['All works', 'Insurance Awareness', 'Insurance Promotions', 'Business & SaaS Promotional Graphics', 'Financial Awareness', 'Recruitment', 'Team Campaigns', 'Event Announcements', 'Social Media Engagement'];
const creativeGallery = document.querySelector('.creative-gallery');
const creativeFilters = document.querySelector('.creative-filters');
const creativeViewAll = document.querySelector('.creative-view-all');
const creativeHighlightStack = document.querySelector('.creative-highlight-stack');
let creativeFilter = 'All works';
let creativeShowAll = false;
let creativeLightbox;
let creativeLightboxIndex = 0;

function creativeCardMarkup(work, index, modifier = '') {
  return `<button class="creative-card${modifier ? ` ${modifier}` : ''}" type="button" data-creative-index="${index}" aria-label="View ${work.title} full size"><span class="creative-image-frame"><img src="${work.image}" alt="${work.title} — ${work.category}" loading="lazy"></span><span class="creative-card-caption"><strong>${work.title}</strong><span>${work.category}</span></span></button>`;
}

function bindCreativeCards(scope) {
  scope?.querySelectorAll('[data-creative-index]').forEach(card => card.addEventListener('click', () => openCreativeLightbox(Number(card.dataset.creativeIndex))));
}

function renderCreativeHighlights() {
  if (!creativeHighlightStack) return;
  creativeHighlightStack.innerHTML = creativeHighlights.map((work, index) => `<article class="creative-highlight creative-highlight-${index + 1}">${creativeCardMarkup(work, creativeWorks.indexOf(work), 'creative-highlight-card')}</article>`).join('');
  bindCreativeCards(creativeHighlightStack);
}

function renderCreativeGallery() {
  if (!creativeGallery) return;
  const filtered = creativeWorks.filter(work => creativeFilter === 'All works' || work.category === creativeFilter);
  const visible = creativeShowAll ? filtered : filtered.slice(0, 6);
  creativeGallery.innerHTML = visible.length ? visible.map(work => `<article class="creative-item">${creativeCardMarkup(work, creativeWorks.indexOf(work))}</article>`).join('') : '<p class="creative-empty">Additional samples are being held for review before publication.</p>';
  if (creativeViewAll) {
    creativeViewAll.textContent = creativeShowAll ? (filtered.length <= 6 ? 'All Approved Works Shown' : 'Show Featured Works') : 'View All Creative Works';
    creativeViewAll.setAttribute('aria-expanded', String(creativeShowAll));
  }
  bindCreativeCards(creativeGallery);
}

function renderCreativeFilters() {
  if (!creativeFilters) return;
  creativeFilters.innerHTML = creativeCategories.map(category => {
    const count = category === 'All works' ? creativeWorks.length : creativeWorks.filter(work => work.category === category).length;
    return `<button class="creative-filter${category === creativeFilter ? ' is-active' : ''}" type="button" data-creative-filter="${category}" aria-pressed="${category === creativeFilter}"${count ? '' : ' disabled'}>${category}${count ? ` <span aria-hidden="true">${count}</span>` : ''}</button>`;
  }).join('');
  creativeFilters.querySelectorAll('[data-creative-filter]').forEach(button => button.addEventListener('click', () => { creativeFilter = button.dataset.creativeFilter; creativeShowAll = false; renderCreativeFilters(); renderCreativeGallery(); }));
}

function ensureCreativeLightbox() {
  if (creativeLightbox) return creativeLightbox;
  creativeLightbox = document.createElement('dialog');
  creativeLightbox.className = 'creative-lightbox';
  creativeLightbox.setAttribute('aria-labelledby', 'creative-lightbox-title');
  creativeLightbox.innerHTML = '<div class="creative-lightbox-inner"><button class="creative-lightbox-close" type="button" aria-label="Close image viewer">×</button><p class="creative-lightbox-meta"><span id="creative-lightbox-counter"></span></p><h2 id="creative-lightbox-title"></h2><button class="creative-lightbox-prev" type="button" aria-label="Previous creative work">←</button><img class="creative-lightbox-image" alt=""><button class="creative-lightbox-next" type="button" aria-label="Next creative work">→</button></div>';
  document.body.append(creativeLightbox);
  creativeLightbox.querySelector('.creative-lightbox-close').addEventListener('click', () => creativeLightbox.close());
  creativeLightbox.querySelector('.creative-lightbox-prev').addEventListener('click', () => updateCreativeLightbox(-1));
  creativeLightbox.querySelector('.creative-lightbox-next').addEventListener('click', () => updateCreativeLightbox(1));
  creativeLightbox.addEventListener('keydown', event => {
    if (event.key === 'Escape') creativeLightbox.close();
    if (event.key === 'ArrowLeft') updateCreativeLightbox(-1);
    if (event.key === 'ArrowRight') updateCreativeLightbox(1);
  });
  let touchStartX = 0;
  creativeLightbox.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
  creativeLightbox.addEventListener('touchend', event => { const distance = event.changedTouches[0].screenX - touchStartX; if (Math.abs(distance) > 45) updateCreativeLightbox(distance < 0 ? 1 : -1); }, { passive: true });
  creativeLightbox.addEventListener('click', event => { if (event.target === creativeLightbox) creativeLightbox.close(); });
  return creativeLightbox;
}

function updateCreativeLightbox(direction = 0) {
  creativeLightboxIndex = (creativeLightboxIndex + direction + creativeWorks.length) % creativeWorks.length;
  const work = creativeWorks[creativeLightboxIndex];
  const dialog = ensureCreativeLightbox();
  dialog.querySelector('#creative-lightbox-title').textContent = work.title;
  dialog.querySelector('#creative-lightbox-counter').textContent = `${creativeLightboxIndex + 1} / ${creativeWorks.length} · ${work.category}`;
  const image = dialog.querySelector('.creative-lightbox-image');
  image.src = work.image;
  image.alt = `${work.title} — ${work.category}`;
}

function openCreativeLightbox(index) {
  creativeLightboxIndex = index;
  const dialog = ensureCreativeLightbox();
  updateCreativeLightbox();
  dialog.showModal();
}

creativeViewAll?.addEventListener('click', () => { creativeShowAll = !creativeShowAll; renderCreativeGallery(); });
renderCreativeFilters();
renderCreativeGallery();
renderCreativeHighlights();

const menuButton = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#primary-nav');
const mobileQuery = window.matchMedia('(max-width: 991.98px)');

function closeMenu() {
  if (!navigation || !menuButton) return;
  navigation.classList.remove('show');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation menu');
}

function toggleMenu() {
  if (!navigation || !menuButton) return;
  const isOpen = navigation.classList.toggle('show');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

menuButton?.addEventListener('click', toggleMenu);
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeMenu(); closeCertificateDialog(); } });
document.addEventListener('click', event => {
  if (mobileQuery.matches && navigation?.classList.contains('show') &&
      !navigation.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
});
mobileQuery.addEventListener?.('change', event => { if (!event.matches) closeMenu(); });

// Scroll-triggered section and component reveals. Content remains visible when JS is unavailable.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealItems = [...document.querySelectorAll('.content-section, .project-entry, .skill-group, .certificate-entry')];
revealItems.forEach((item, index) => {
  item.classList.add('reveal');
  item.style.setProperty('--reveal-delay', `${Math.min((index % 4) * 45, 135)}ms`);
});

function showAllReveals() {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

if (reducedMotion.matches || !('IntersectionObserver' in window)) {
  showAllReveals();
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px' });
  revealItems.forEach(item => revealObserver.observe(item));
}

// Keep the navigation aligned with the section currently in view.
const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    const current = entries.filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!current) return;
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${current.target.id}`;
      link.classList.toggle('is-current', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { threshold: [0.1, 0.4], rootMargin: '-20% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
}

// Project filters are additive enhancement; without JS all projects remain visible.
const projectCards = [...document.querySelectorAll('#projects article')];
const projectCategories = ['community', 'management', 'management', 'assessment'];
projectCards.forEach((card, index) => { card.dataset.category = projectCategories[index] || 'other'; });

const attendifyScreenshot = document.querySelector('[data-screenshot-slot="attendify"]');
if (attendifyScreenshot) {
  const attendifyImageLink = document.createElement('a');
  attendifyImageLink.className = 'project-media project-media-image';
  attendifyImageLink.href = 'assets/projects/attendify.png';
  attendifyImageLink.target = '_blank';
  attendifyImageLink.rel = 'noopener noreferrer';
  attendifyImageLink.innerHTML = '<img src="assets/projects/attendify.png" alt="Attendify attendance monitoring system interface" loading="lazy"><span class="visually-hidden">Open the full-size Attendify project image</span>';
  attendifyScreenshot.replaceWith(attendifyImageLink);
}

const visitflowScreenshot = document.querySelector('[data-screenshot-slot="visitflow"]');
if (visitflowScreenshot) {
  const visitflowImageLink = document.createElement('a');
  visitflowImageLink.className = 'project-media project-media-image';
  visitflowImageLink.href = 'assets/projects/VisitFlow.png';
  visitflowImageLink.target = '_blank';
  visitflowImageLink.rel = 'noopener noreferrer';
  visitflowImageLink.innerHTML = '<img src="assets/projects/VisitFlow.png" alt="VisitFlow visitor management system interface" loading="lazy"><span class="visually-hidden">Open the full-size VisitFlow project image</span>';
  visitflowScreenshot.replaceWith(visitflowImageLink);
}

const bigFiveScreenshot = document.querySelector('[data-screenshot-slot="big-five"]');
if (bigFiveScreenshot) {
  const bigFiveImageLink = document.createElement('a');
  bigFiveImageLink.className = 'project-media project-media-image';
  bigFiveImageLink.href = 'assets/projects/BigFivePT.png';
  bigFiveImageLink.target = '_blank';
  bigFiveImageLink.rel = 'noopener noreferrer';
  bigFiveImageLink.innerHTML = '<img src="assets/projects/BigFivePT.png" alt="Big Five Personality Test interface" loading="lazy"><span class="visually-hidden">Open the full-size Big Five Personality Test project image</span>';
  bigFiveScreenshot.replaceWith(bigFiveImageLink);
}

const isLocalPortfolio = window.location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
const attendifyCard = projectCards.find(card => card.querySelector('h3')?.textContent.trim() === 'Attendify');
const attendifyDetails = attendifyCard?.querySelector('.project-details');
if (attendifyDetails && !attendifyCard.querySelector('[data-project-live-demo="attendify"]')) {
  const actions = document.createElement('div');
  actions.className = 'project-actions';
  attendifyDetails.replaceWith(actions);
  actions.append(attendifyDetails);
  actions.insertAdjacentHTML('beforeend', '<button class="button button-secondary project-live-demo" type="button" data-project-live-demo="attendify" data-local-url="http://127.0.0.1:8002/login" data-public-url="" aria-describedby="attendify-demo-status" disabled>Live Demo <span aria-hidden="true">↗</span></button><span class="project-live-demo-note" id="attendify-demo-status">Public demo URL pending verification.</span>');
}

const attendifyDemoButton = attendifyCard?.querySelector('[data-project-live-demo="attendify"]');
if (attendifyDemoButton) {
  attendifyDemoButton.dataset.localUrl = 'https://attendify-psi-two.vercel.app';
  attendifyDemoButton.dataset.publicUrl = 'https://attendify-psi-two.vercel.app';
}

const visitflowCard = projectCards.find(card => card.querySelector('h3')?.textContent.trim() === 'VisitFlow');
const visitflowDetails = visitflowCard?.querySelector('.project-details');
if (visitflowDetails && !visitflowCard.querySelector('[data-project-live-demo="visitflow"]')) {
  const actions = document.createElement('div');
  actions.className = 'project-actions';
  visitflowDetails.replaceWith(actions);
  actions.append(visitflowDetails);
  actions.insertAdjacentHTML('beforeend', '<button class="button button-secondary project-live-demo" type="button" data-project-live-demo="visitflow" data-local-url="http://127.0.0.1:8003" data-public-url="" aria-describedby="visitflow-demo-status" disabled>Live Demo <span aria-hidden="true">â†—</span></button><span class="project-live-demo-note" id="visitflow-demo-status">Public demo URL pending verification.</span>');
}

const visitflowProductionUrl = 'https://visitflow-nine.vercel.app/';
const visitflowDemoButton = visitflowCard?.querySelector('[data-project-live-demo="visitflow"]');
if (visitflowDemoButton) {
  visitflowDemoButton.dataset.localUrl = visitflowProductionUrl;
  visitflowDemoButton.dataset.publicUrl = visitflowProductionUrl;
}

const bigFiveCard = projectCards.find(card => card.querySelector('h3')?.textContent.trim() === 'Big Five Personality Test');
const bigFiveDetails = bigFiveCard?.querySelector('.project-details');
if (bigFiveDetails && !bigFiveCard.querySelector('[data-project-live-demo="big-five"]')) {
  const actions = document.createElement('div');
  actions.className = 'project-actions';
  bigFiveDetails.replaceWith(actions);
  actions.append(bigFiveDetails);
  actions.insertAdjacentHTML('beforeend', '<button class="button button-secondary project-live-demo" type="button" data-project-live-demo="big-five" data-local-url="https://big-five-personality-test-phi.vercel.app" data-public-url="https://big-five-personality-test-phi.vercel.app" aria-describedby="big-five-demo-status" disabled>Live Demo <span aria-hidden="true">&#8599;</span></button><span class="project-live-demo-note" id="big-five-demo-status">Verified production demo · opens in a new tab.</span>');
}

document.querySelectorAll('[data-project-live-demo]').forEach(demoButton => {
  const arrow = demoButton.querySelector('span[aria-hidden="true"]');
  if (arrow) arrow.innerHTML = '&#8599;';
  const status = document.querySelector(`#${demoButton.getAttribute('aria-describedby')}`);
  const destination = isLocalPortfolio ? demoButton.dataset.localUrl : demoButton.dataset.publicUrl?.trim();
  if (destination) {
    const demoLink = document.createElement('a');
    demoLink.className = demoButton.className;
    demoLink.href = destination;
    demoLink.target = '_blank';
    demoLink.rel = 'noopener noreferrer';
    demoLink.innerHTML = demoButton.innerHTML;
    const demoLinkArrow = demoLink.querySelector('span[aria-hidden="true"]');
    if (demoLinkArrow) demoLinkArrow.innerHTML = '&#8599;';
    demoButton.replaceWith(demoLink);
    if (status && demoButton.dataset.publicUrl === destination) status.textContent = 'Verified production demo - opens in a new tab.';
    if (status) status.textContent = 'Local demo · opens in a new tab.';
  } else if (status) {
    status.textContent = 'Public demo URL pending verification.';
  }
});

const bigFiveDemoStatus = document.querySelector('#big-five-demo-status');
if (bigFiveDemoStatus) bigFiveDemoStatus.textContent = 'Verified production demo - opens in a new tab.';
const visitflowDemoStatus = document.querySelector('#visitflow-demo-status');
if (visitflowDemoStatus) visitflowDemoStatus.textContent = 'Verified production demo - opens in a new tab.';
const attendifyDemoStatus = document.querySelector('#attendify-demo-status');
if (attendifyDemoStatus) attendifyDemoStatus.textContent = 'Public read-only demo - opens in a new tab.';

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  window.clearTimeout(window.projectFilterTimer);
  document.querySelectorAll('[data-filter]').forEach(item => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  const cardsToHide = [];
  projectCards.forEach(card => {
    const show = filter === 'all' || card.dataset.category === filter;
    if (show) {
      card.hidden = false;
      requestAnimationFrame(() => card.classList.remove('is-filtered'));
    } else {
      card.classList.add('is-filtered');
      cardsToHide.push(card);
    }
  });
  window.projectFilterTimer = window.setTimeout(() => cardsToHide.forEach(card => { card.hidden = true; }), 220);
}));

// Add keyboard-friendly labels/tooltips to technology marks without duplicating visible copy.
document.querySelectorAll('#skills .skill-tile').forEach(item => {
  const label = item.querySelector('.skill-label')?.textContent.trim() || item.textContent.trim();
  item.dataset.tooltip = label;
  item.title = label;
  item.setAttribute('aria-label', label);
  item.tabIndex = 0;
});

// Copy contact email with a small, non-blocking confirmation.
const emailLink = document.querySelector('.contact-email');
if (emailLink) {
  const copyButton = document.createElement('button');
  copyButton.className = 'copy-email';
  copyButton.type = 'button';
  copyButton.textContent = 'Copy email';
  copyButton.setAttribute('aria-describedby', 'copy-email-status');
  const status = document.createElement('span');
  status.className = 'copy-email-status';
  status.id = 'copy-email-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  emailLink.insertAdjacentElement('afterend', copyButton);
  copyButton.insertAdjacentElement('afterend', status);
  copyButton.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(emailLink.textContent.trim());
      else {
        const helper = document.createElement('textarea');
        helper.value = emailLink.textContent.trim();
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
        helper.remove();
      }
      status.textContent = 'Email copied.';
      window.setTimeout(() => { status.textContent = ''; }, 2500);
    } catch { status.textContent = 'Copy unavailable — use the email link above.'; }
  });
}

// Certificate previews use the supplied PDFs and retain the original links as a fallback.
let certificateDialog;
let certificateFrame;
let certificateTitle;
function closeCertificateDialog() { if (certificateDialog?.open) certificateDialog.close(); }
function openCertificateDialog(title, source) {
  if (!certificateDialog) return;
  certificateTitle.textContent = title;
  certificateFrame.src = `${source}#page=1&view=FitH`;
  certificateDialog.showModal();
}

const certificateEntries = [...document.querySelectorAll('.certificate-entry')];
if (certificateEntries.length) {
  certificateDialog = document.createElement('dialog');
  certificateDialog.className = 'certificate-dialog';
  certificateDialog.setAttribute('aria-labelledby', 'certificate-dialog-title');
  const inner = document.createElement('div');
  inner.className = 'certificate-dialog-inner';
  const closeButton = document.createElement('button');
  closeButton.className = 'dialog-close';
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', 'Close certificate preview');
  closeButton.textContent = '×';
  certificateTitle = document.createElement('h2');
  certificateTitle.id = 'certificate-dialog-title';
  certificateFrame = document.createElement('iframe');
  certificateFrame.title = 'Certificate preview';
  const originalLink = document.createElement('a');
  originalLink.className = 'text-link';
  originalLink.target = '_blank';
  originalLink.rel = 'noopener noreferrer';
  originalLink.textContent = 'Open original PDF ↗';
  inner.append(closeButton, certificateTitle, certificateFrame, originalLink);
  certificateDialog.append(inner);
  document.body.append(certificateDialog);
  closeButton.addEventListener('click', closeCertificateDialog);
  certificateDialog.addEventListener('click', event => { if (event.target === certificateDialog) closeCertificateDialog(); });
  certificateEntries.forEach(entry => {
    const link = entry.querySelector('a[href$=".pdf"]');
    if (!link) return;
    const source = link.getAttribute('href');
    const title = entry.querySelector('h3')?.textContent.trim() || 'Certificate';
    const preview = document.createElement('div');
    preview.className = 'certificate-preview';
    const frame = document.createElement('iframe');
    frame.src = `${source}#page=1&view=FitH`;
    frame.title = `${title} preview`;
    frame.loading = 'lazy';
    preview.append(frame);
    entry.prepend(preview);
    const previewButton = document.createElement('button');
    previewButton.className = 'certificate-preview-button';
    previewButton.type = 'button';
    previewButton.textContent = 'View larger preview';
    previewButton.addEventListener('click', () => {
      originalLink.href = source;
      openCertificateDialog(title, source);
    });
    link.insertAdjacentElement('beforebegin', previewButton);
  });
}

// The existing footer link becomes a subtle back-to-top control after scrolling.
const backToTop = document.querySelector('.site-footer .text-link');
backToTop?.classList.add('back-to-top');
window.addEventListener('scroll', () => backToTop?.classList.toggle('is-visible', window.scrollY > 600), { passive: true });

// Featured project rail: manual, keyboard-friendly, and paused outside the viewport.
const carousel = document.querySelector('.project-carousel');
const carouselTrack = document.querySelector('.project-track');
const carouselCards = [...document.querySelectorAll('.project-track > article')];
const carouselStatus = document.querySelector('.carousel-status');
const carouselDots = document.querySelector('.carousel-dots');
let carouselIndex = 0;
if (carouselDots) {
  carouselCards.forEach((card, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot';
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Show project ${index + 1}`);
    dot.addEventListener('click', () => updateCarousel(index));
    carouselDots.append(dot);
  });
}
function updateCarousel(nextIndex) {
  if (!carouselCards.length) return;
  carouselIndex = (nextIndex + carouselCards.length) % carouselCards.length;
  carouselCards.forEach((card, index) => {
    const active = index === carouselIndex;
    card.classList.toggle('is-active', active);
  });
  if (carouselTrack && carouselCards[carouselIndex]) {
    const gap = parseFloat(getComputedStyle(carouselTrack).gap) || 0;
    const step = carouselCards[carouselIndex].getBoundingClientRect().width + gap;
    const maxTranslate = Math.max(0, carouselTrack.scrollWidth - carouselTrack.parentElement.clientWidth);
    carouselTrack.style.transform = `translateX(-${Math.min(carouselIndex * step, maxTranslate)}px)`;
  }
  if (carouselStatus) carouselStatus.textContent = `${String(carouselIndex + 1).padStart(2, '0')} / ${String(carouselCards.length).padStart(2, '0')}`;
  carouselDots?.querySelectorAll('.carousel-dot').forEach((dot, index) => dot.setAttribute('aria-selected', String(index === carouselIndex)));
}

// Accessible category tabs are progressive enhancement over the full skill list.
const skillGroups = [...document.querySelectorAll('.skill-group')];
const skillTabs = document.querySelector('.skill-tabs');
const skillContainer = document.querySelector('.skills-groups');
if (skillTabs && skillContainer) {
  const categories = [
    ['development', 'Development'],
    ['automation', 'Automation'],
    ['digital', 'Digital & VA'],
    ['tools', 'Tools']
  ];
  skillGroups.forEach((group, index) => group.dataset.skillCategory = index < 3 ? 'development' : index === 3 ? 'automation' : 'tools');
  const digitalGroup = document.createElement('section');
  digitalGroup.className = 'skill-group';
  digitalGroup.dataset.skillCategory = 'digital';
  digitalGroup.innerHTML = '<h3>Digital &amp; VA</h3><div class="skill-list"><span class="skill-tile"><span class="skill-mark" aria-hidden="true">S</span><span class="skill-label">Slack</span></span><span class="skill-tile"><span class="skill-mark" aria-hidden="true">M</span><span class="skill-label">Meta Business Suite</span></span><span class="skill-tile"><span class="skill-mark" aria-hidden="true">✦</span><span class="skill-label">Email Management</span></span><span class="skill-tile"><span class="skill-mark" aria-hidden="true">D</span><span class="skill-label">Document Organization</span></span><span class="skill-tile"><span class="skill-mark" aria-hidden="true">C</span><span class="skill-label">Digital Content Support</span></span></div>';
  skillContainer.append(digitalGroup);
  categories.forEach(([value, label], index) => {
    const tab = document.createElement('button');
    tab.className = 'skill-tab';
    tab.type = 'button';
    tab.id = `skill-tab-${value}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'skills-panel');
    tab.textContent = label;
    tab.addEventListener('click', () => {
      skillContainer.dataset.activeCategory = value;
      skillTabs.querySelectorAll('.skill-tab').forEach(item => item.setAttribute('aria-selected', String(item === tab)));
    });
    tab.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
      event.preventDefault();
      const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + categories.length) % categories.length;
      const nextTab = skillTabs.querySelectorAll('.skill-tab')[next];
      nextTab.focus();
      nextTab.click();
    });
    skillTabs.append(tab);
    if (index === 0) tab.click();
  });
  skillContainer.id = 'skills-panel';
}

const motionToggle = document.createElement('button');
motionToggle.className = 'motion-toggle';
motionToggle.type = 'button';
motionToggle.textContent = 'Pause motion';
motionToggle.setAttribute('aria-pressed', 'false');
document.querySelector('.intro-supporting-actions')?.append(motionToggle);
motionToggle.addEventListener('click', () => {
  const paused = document.documentElement.classList.toggle('motion-paused');
  motionToggle.textContent = paused ? 'Play motion' : 'Pause motion';
  motionToggle.setAttribute('aria-pressed', String(paused));
});
if (carouselCards.length) {
  updateCarousel(0);
  carousel?.querySelectorAll('[data-carousel-direction]').forEach(button => button.addEventListener('click', () => {
    updateCarousel(carouselIndex + (button.dataset.carouselDirection === 'next' ? 1 : -1));
  }));
  carousel?.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') updateCarousel(carouselIndex + 1);
    if (event.key === 'ArrowLeft') updateCarousel(carouselIndex - 1);
  });
  let touchStartX = 0;
  carousel?.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  carousel?.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 45) updateCarousel(carouselIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });
  window.addEventListener('resize', () => updateCarousel(carouselIndex));
}

// Create only a handful of petals, then pause them when the hero is not visible.
const sakuraField = document.querySelector('.sakura-field');
const shouldAnimatePetals = !reducedMotion.matches && sakuraField;
if (shouldAnimatePetals) {
  for (let index = 0; index < 7; index += 1) {
    const petal = document.createElement('span');
    petal.className = 'sakura-petal';
    petal.style.left = `${8 + (index * 13) % 88}%`;
    petal.style.setProperty('--petal-duration', `${11 + (index % 4) * 2}s`);
    petal.style.setProperty('--petal-delay', `${index * -1.8}s`);
    petal.style.setProperty('--petal-drift', `${index % 2 ? 4 : -3}rem`);
    petal.style.background = index % 2 ? 'var(--color-accent-soft)' : 'var(--color-accent)';
    sakuraField.append(petal);
  }
  const petalObserver = new IntersectionObserver(([entry]) => {
    sakuraField.toggleAttribute('data-paused', !entry.isIntersecting);
    sakuraField.querySelectorAll('.sakura-petal').forEach(petal => { petal.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused'; });
  }, { threshold: 0.05 });
  petalObserver.observe(document.querySelector('.intro-section'));
  document.addEventListener('visibilitychange', () => {
    sakuraField.querySelectorAll('.sakura-petal').forEach(petal => { petal.style.animationPlayState = document.hidden ? 'paused' : 'running'; });
  });
}
