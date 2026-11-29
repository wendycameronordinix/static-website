// Cookie Consent (Google Consent Mode v2) & GTM dataLayer Event Tracking
(function () {
  const CONSENT_KEY = 'ordinix_cookie_consent';

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  function applyConsent(choice) {
    const granted = choice === 'granted';
    try {
      localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied');
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }

    gtag('consent', 'update', {
      analytics_storage: granted ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    window.dataLayer.push({
      event: 'cookie_consent_update',
      consent_analytics: granted ? 'granted' : 'denied'
    });
  }

  function getSavedConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (_) {
      return null;
    }
  }

  function createBanner() {
    const existing = document.getElementById('cookie-consent-banner');
    if (existing) {
      existing.hidden = false;
      return existing;
    }

    const banner = document.createElement('aside');
    banner.id = 'cookie-consent-banner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie preferences');
    banner.innerHTML =
      '<div class="cookie-banner-inner">' +
        '<p class="cookie-banner-text">We use analytics cookies via Google Tag Manager to understand how visitors use ordinix.co.uk and improve our content. You can accept or decline analytics cookies at any time.</p>' +
        '<div class="cookie-banner-actions">' +
          '<button type="button" class="cookie-btn cookie-btn-decline" id="cookie-decline-btn">Decline</button>' +
          '<button type="button" class="cookie-btn cookie-btn-accept" id="cookie-accept-btn">Accept Analytics</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(banner);

    document.getElementById('cookie-accept-btn').addEventListener('click', function () {
      applyConsent('granted');
      banner.hidden = true;
    });

    document.getElementById('cookie-decline-btn').addEventListener('click', function () {
      applyConsent('denied');
      banner.hidden = true;
    });

    return banner;
  }

  function classifyLink(href) {
    const lower = href.toLowerCase();
    if (lower.startsWith('mailto:')) return 'email';
    if (lower.includes('substack.com')) return 'substack';
    if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
    if (
      lower.includes('facebook.com') ||
      lower.includes('x.com') ||
      lower.includes('tiktok.com') ||
      lower.includes('instagram.com') ||
      lower.includes('threads.com') ||
      lower.includes('threads.net') ||
      lower.includes('linkedin.com')
    ) {
      return 'social';
    }
    return 'external';
  }

  document.addEventListener('DOMContentLoaded', function () {
    const saved = getSavedConsent();
    if (saved !== 'granted' && saved !== 'denied') {
      createBanner();
    }

    // Wire up footer "Cookie Preferences" links
    document.querySelectorAll('[data-cookie-settings]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        createBanner();
      });
    });

    // Track outbound, social, Substack, YouTube, and email clicks in GTM dataLayer
    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const isMailto = href.startsWith('mailto:');
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      if (!isMailto && !isExternal) return;

      try {
        if (isExternal && new URL(href).hostname === window.location.hostname) return;
      } catch (_) {
        return;
      }

      window.dataLayer.push({
        event: 'outbound_click',
        link_url: href,
        link_text: (link.textContent || '').trim().slice(0, 100),
        link_category: classifyLink(href)
      });
    });
  });
})();
