const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
const header = document.querySelector('.header.container');
const headerSection = document.getElementById('header');

hamburger.addEventListener('click', () => {
	hamburger.classList.toggle('active');
	mobile_menu.classList.toggle('active');
});

// ===== SCROLL =====
let lastScrollY = window.scrollY;
const SCROLL_THRESHOLD = 80;

document.addEventListener('scroll', () => {
	const currentScrollY = window.scrollY;

	if (currentScrollY > 250) {
		header.style.backgroundColor = '#0a0a0a';
	} else {
		header.style.backgroundColor = 'transparent';
	}

	if (currentScrollY > SCROLL_THRESHOLD && currentScrollY > lastScrollY) {
		headerSection.classList.add('header-hidden');
	} else if (currentScrollY < lastScrollY) {
		headerSection.classList.remove('header-hidden');
	}

	lastScrollY = currentScrollY;
});

// ===== PROJECT FILTER =====
const filterBtns = document.querySelectorAll('button.filter-btn');
const projectItems = document.querySelectorAll('.project-item');
const comingSoon = document.querySelector('.coming-soon');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter') || 'all';

    // Show/hide coming soon placeholder
    if (comingSoon) {
      comingSoon.classList.toggle('hidden', filter !== 'fullstack');
    }

    // Show/hide project items
    projectItems.forEach((item) => {
      const category = item.getAttribute('data-category');
      const show = (filter === 'python' || filter === 'cms')
        ? category === filter
        : (category !== 'python' && category !== 'cms');
      item.classList.toggle('hidden', !show);
    });
  });
});

menu_item.forEach((item) => {
	item.addEventListener('click', () => {
		hamburger.classList.remove('active');
		mobile_menu.classList.remove('active');
	});
});

// ===== AUTO-COPY BUTTONS =====
document.querySelectorAll('.copy-btn').forEach((btn) => {
	btn.addEventListener('click', async () => {
		const codeId = btn.getAttribute('data-copy');
		const codeEl = document.getElementById(codeId);
		if (!codeEl) return;

		const text = codeEl.textContent;

		try {
			await navigator.clipboard.writeText(text);
			btn.classList.add('copied');
			const tooltip = btn.querySelector('.copy-tooltip');
			const originalText = tooltip ? tooltip.textContent : 'Copiar';
			if (tooltip) tooltip.textContent = '✓ Copiado';

			setTimeout(() => {
				btn.classList.remove('copied');
				if (tooltip) tooltip.textContent = originalText;
			}, 2000);
		} catch (err) {
			const textarea = document.createElement('textarea');
			textarea.value = text;
			textarea.style.position = 'fixed';
			textarea.style.opacity = '0';
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand('copy');
			document.body.removeChild(textarea);
			btn.classList.add('copied');
			const tooltip = btn.querySelector('.copy-tooltip');
			if (tooltip) tooltip.textContent = '✓ Copiado';
			setTimeout(() => {
				btn.classList.remove('copied');
				if (tooltip) tooltip.textContent = 'Copiar';
			}, 2000);
		}
	});
});
