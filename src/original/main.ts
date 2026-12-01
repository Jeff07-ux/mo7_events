
import {
  createIcons,
  Menu,
  X,
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Play,
  Video,
  Phone,
  MessageCircle,
  Mail,
  Film,
} from 'lucide';
import {
  ASSET_MANIFEST,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from './config/assets';

const LUCIDE_ICONS = {
  Menu,
  X,
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Play,
  Video,
  Phone,
  MessageCircle,
  Mail,
  Film,
};

function renderIcons(): void {
  createIcons({ icons: LUCIDE_ICONS });
}

function hydrateStaticAssets(): void {
  const images = document.querySelectorAll<HTMLImageElement>('img[data-asset]');
  images.forEach((img) => {
    const key = img.dataset.asset;
    if (!key) return;
    const asset = ASSET_MANIFEST[key];
    if (!asset) return;

    img.src = asset.src;
    img.alt = asset.alt;

    img.addEventListener('error', () => {
      const container = img.closest<HTMLElement>('[data-asset-container]');
      if (container) {
        container.classList.add('is-fallback');
      }
    });
  });
}

function setupMobileMenu(): void {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const panel = document.getElementById('mobile-nav-panel');
  const openIcon = document.getElementById('mobile-menu-icon-open');
  const closeIcon = document.getElementById('mobile-menu-icon-close');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.mobile-nav-link');

  if (!toggleBtn || !panel || !openIcon || !closeIcon) return;

  const setOpen = (isOpen: boolean): void => {
    panel.classList.toggle('hidden', !isOpen);
    openIcon.classList.toggle('hidden', isOpen);
    closeIcon.classList.toggle('hidden', !isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  };

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyHidden = panel.classList.contains('hidden');
    setOpen(isCurrentlyHidden);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

let activeCategory: PortfolioCategory = 'all';
let visibleItems: PortfolioItem[] = [...PORTFOLIO_ITEMS];
let lightboxIndex = 0;

function openLightbox(index: number): void {
  const modal = document.getElementById('portfolio-lightbox');
  const imgEl = document.getElementById('lightbox-image') as HTMLImageElement | null;
  const titleEl = document.getElementById('lightbox-title');
  const catEl = document.getElementById('lightbox-category');
  const locEl = document.getElementById('lightbox-location');
  const fmtEl = document.getElementById('lightbox-format');

  if (!modal || !imgEl || !titleEl || !catEl || !locEl || !fmtEl) return;
  if (visibleItems.length === 0) return;

  lightboxIndex = (index + visibleItems.length) % visibleItems.length;
  const item = visibleItems[lightboxIndex];
  const asset = ASSET_MANIFEST[item.assetKey];

  imgEl.src = asset.src;
  imgEl.alt = asset.alt;
  titleEl.textContent = item.titlePlaceholder;
  catEl.textContent = item.categoryLabel;
  locEl.textContent = item.location;
  fmtEl.textContent = item.formatLabel;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(): void {
  const modal = document.getElementById('portfolio-lightbox');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function renderPortfolioGrid(category: PortfolioCategory): void {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  activeCategory = category;
  visibleItems =
    category === 'all'
      ? [...PORTFOLIO_ITEMS]
      : PORTFOLIO_ITEMS.filter((item) => item.category === category);

  grid.innerHTML = '';

  visibleItems.forEach((item, index) => {
    const asset = ASSET_MANIFEST[item.assetKey];

    const card = document.createElement('article');
    card.className = `${item.colSpanClass} flex flex-col gap-3`;

    const triggerBtn = document.createElement('button');
    triggerBtn.type = 'button';
    triggerBtn.className = `group relative w-full text-left media-frame ${item.aspectClass} border border-border-gray cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson`;
    triggerBtn.setAttribute(
      'aria-label',
      `Inspect ${item.titlePlaceholder} — ${item.categoryLabel}`
    );

    const img = document.createElement('img');
    img.src = asset.src;
    img.alt = asset.alt;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => {
      triggerBtn.classList.add('is-fallback');
    });

    const fallbackLabel = document.createElement('div');
    fallbackLabel.className =
      'media-fallback-label absolute inset-0 items-center justify-center bg-charcoal text-stone font-mono text-xs uppercase tracking-widest';
    fallbackLabel.textContent = `${item.categoryLabel} · ${item.titlePlaceholder}`;

    triggerBtn.appendChild(img);
    triggerBtn.appendChild(fallbackLabel);
    triggerBtn.addEventListener('click', () => openLightbox(index));

    const metaRow = document.createElement('div');
    metaRow.className = 'flex items-baseline justify-between gap-4 pt-1';

    const leftMeta = document.createElement('div');
    const title = document.createElement('h3');
    title.className = 'font-display font-medium text-xl md:text-2xl text-ivory leading-tight';
    const titleLink = document.createElement('a');
    titleLink.href = `/portfolio/${item.id}/`;
    titleLink.className = 'hover:text-crimson';
    titleLink.textContent = item.titlePlaceholder;
    title.appendChild(titleLink);

    const sub = document.createElement('div');
    sub.className = 'flex flex-wrap items-center gap-2 type-label text-stone mt-1';
    sub.innerHTML = `<span class="text-crimson">${item.categoryLabel}</span><span aria-hidden="true">·</span><span>${item.location}</span>`;

    leftMeta.appendChild(title);
    leftMeta.appendChild(sub);

    const rightMeta = document.createElement('span');
    rightMeta.className = 'type-label text-stone shrink-0 hidden sm:inline';
    rightMeta.textContent = item.formatLabel;

    metaRow.appendChild(leftMeta);
    metaRow.appendChild(rightMeta);

    card.appendChild(triggerBtn);
    card.appendChild(metaRow);
    grid.appendChild(card);
  });
}

function setupPortfolioFilters(): void {
  const filterButtons = document.querySelectorAll<HTMLButtonElement>('.portfolio-filter-btn');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = (btn.dataset.filter as PortfolioCategory) || 'all';
      if (filter === activeCategory) return;

      filterButtons.forEach((other) => {
        const isSelected = other === btn;
        other.setAttribute('aria-selected', String(isSelected));
        other.classList.toggle('border-crimson', isSelected);
        other.classList.toggle('text-ivory', isSelected);
        other.classList.toggle('border-transparent', !isSelected);
        other.classList.toggle('text-stone', !isSelected);
      });

      renderPortfolioGrid(filter);
    });
  });
}

function setupLightboxControls(): void {
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const modal = document.getElementById('portfolio-lightbox');

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => openLightbox(lightboxIndex - 1));
  nextBtn?.addEventListener('click', () => openLightbox(lightboxIndex + 1));

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!modal || modal.classList.contains('hidden')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
    if (event.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
  });
}

function setupDemoModal(): void {
  const modal = document.getElementById('demo-modal');
  const closeBtn = document.getElementById('demo-modal-close');
  const bookLink = document.getElementById('demo-modal-book');
  const titleEl = document.getElementById('demo-modal-title');
  const descEl = document.getElementById('demo-modal-desc');
  const kickerEl = document.getElementById('demo-modal-kicker');
  const triggers = document.querySelectorAll<HTMLButtonElement>('.demo-trigger-btn');
  const serviceSelect = document.getElementById('inquiry-service') as HTMLSelectElement | null;

  if (!modal || !titleEl || !descEl || !kickerEl) return;

  let activeDemoService = 'Magic Mirror Photo Booth';

  const close = (): void => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.demoModal;
      if (mode === 'magic-mirror') {
        activeDemoService = 'Magic Mirror Photo Booth';
        kickerEl.textContent = 'Magic Mirror · Reel Placeholder';
        titleEl.textContent = 'Magic Mirror Experience Reel';
        descEl.textContent =
          'Prepared for 9:16 vertical demonstration video showing interactive glass touch animation, studio flash capture, and custom instant prints.';
      } else {
        activeDemoService = '360° Video Booth';
        kickerEl.textContent = '360° Video Booth · Reel Placeholder';
        titleEl.textContent = '360° Orbital Slow-Motion Reel';
        descEl.textContent =
          'Prepared for 16:9 or 9:16 demonstration footage highlighting the motorized 360° camera sweep, perimeter lighting, and instant mobile sharing.';
      }

      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn?.addEventListener('click', close);
  bookLink?.addEventListener('click', () => {
    if (serviceSelect) {
      serviceSelect.value = activeDemoService;
    }
    close();
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      close();
    }
  });
}

function setupBookingButtons(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('.book-service-btn');
  const serviceSelect = document.getElementById('inquiry-service') as HTMLSelectElement | null;
  const contactSection = document.getElementById('contact');
  const nameInput = document.getElementById('inquiry-name') as HTMLInputElement | null;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.dataset.serviceSelect;
      if (serviceSelect && service) {
        serviceSelect.value = service;
      }
      contactSection?.scrollIntoView({ behavior: 'auto' });
      nameInput?.focus();
    });
  });
}

function setupInquiryForm(): void {
  const form = document.getElementById('event-inquiry-form') as HTMLFormElement | null;
  const emailBtn = document.getElementById('inquiry-email-btn');
  const feedback = document.getElementById('inquiry-feedback');
  if (!form || !feedback) return;

  const buildMessage = (): {
    name: string;
    service: string;
    location: string;
    date: string;
    details: string;
    summary: string;
  } => {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim() || 'Prospective Client';
    const service = String(data.get('service') || 'Event Inquiry');
    const location = String(data.get('location') || 'Marrakech');
    const date = String(data.get('date') || 'Flexible');
    const details = String(data.get('details') || '').trim();

    const summary = [
      `Hello MO7Events,`,
      `Name: ${name}`,
      `Service: ${service}`,
      `Location: ${location}`,
      `Target Date: ${date}`,
      details ? `Details: ${details}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return { name, service, location, date, details, summary };
  };

  const triggerExternalLink = (href: string, newTab: boolean): void => {
    const anchor = document.createElement('a');
    anchor.href = href;
    if (newTab) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { summary } = buildMessage();
    const waUrl = `https://wa.me/212672641794?text=${encodeURIComponent(summary)}`;
    triggerExternalLink(waUrl, true);

    feedback.textContent = 'WhatsApp brief prepared for +212 672 641 794.';
    feedback.classList.remove('hidden');
  });

  emailBtn?.addEventListener('click', () => {
    const { service, location, summary } = buildMessage();
    const subject = `MO7Events Event Brief — ${service} (${location})`;
    const mailUrl = `mailto:mo7events@outlook.fr?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(summary)}`;
    triggerExternalLink(mailUrl, false);

    feedback.textContent = 'Email draft prepared for mo7events@outlook.fr.';
    feedback.classList.remove('hidden');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStaticAssets();
  renderPortfolioGrid('all');
  setupMobileMenu();
  setupPortfolioFilters();
  setupLightboxControls();
  setupDemoModal();
  setupBookingButtons();
  setupInquiryForm();
  renderIcons();
});
