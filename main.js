/**
 * Format a number to Japanese Yen with thousands separator,
 * flooring values under one thousand to comply with spec.
 * @param {number|string} value
 * @returns {string}
 */
function formatYenFloorThousand(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return '';
  }
  const floored = Math.floor(numeric / 1000) * 1000;
  return `${floored.toLocaleString('ja-JP')}円`;
}

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('[data-header]');
  const scrollLinks = document.querySelectorAll('[data-scroll]');
  const trackableButtons = document.querySelectorAll('[data-track]');
  const salaryTargets = document.querySelectorAll('[data-salary]');
  const yearTarget = document.querySelector('[data-year]');

  const getHeaderOffset = () => (header ? header.offsetHeight + 12 : 0);

  const handleSmoothScroll = (event) => {
    const targetHash = event.currentTarget.getAttribute('href');
    if (!targetHash || !targetHash.startsWith('#')) {
      return;
    }
    const targetId = targetHash.slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) {
      return;
    }
    event.preventDefault();
    const offset = getHeaderOffset();
    const position = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
      top: position,
      behavior: 'smooth',
    });
  };

  scrollLinks.forEach((link) => {
    link.addEventListener('click', handleSmoothScroll);
  });

  const toggleHeaderState = () => {
    if (!header) return;
    const threshold = 32;
    if (window.pageYOffset > threshold) {
      header.classList.add('is-solid');
    } else {
      header.classList.remove('is-solid');
    }
  };

  window.addEventListener('scroll', toggleHeaderState, { passive: true });
  toggleHeaderState();

  salaryTargets.forEach((node) => {
    const { salary } = node.dataset;
    const formatted = formatYenFloorThousand(salary);
    if (formatted) {
      node.textContent = formatted;
    }
  });

  if (yearTarget) {
    yearTarget.textContent = new Date().getFullYear();
  }

  trackableButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.track || 'cta';
      const label = button.getAttribute('aria-label') || button.textContent.trim();
      // Placeholder for analytics integration
      // eslint-disable-next-line no-console
      console.log('track:event', { action, label });
    });
  });
});

// Expose utility for potential future reuse
window.formatYenFloorThousand = formatYenFloorThousand;
