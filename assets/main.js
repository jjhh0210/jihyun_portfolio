const header = document.querySelector('.site-header');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const sections = navLinks.map(link => document.getElementById(link.hash.slice(1)));
let scrollFrame = 0;

function updateCurrentSection() {
  scrollFrame = 0;
  const marker = header.getBoundingClientRect().bottom + 40;
  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let activeIndex = sections.findLastIndex(section => section.getBoundingClientRect().top <= marker);

  if (atPageEnd) {
    activeIndex = sections.length - 1;
  }

  navLinks.forEach((link, index) => {
    if (index === Math.max(0, activeIndex)) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function scheduleCurrentSection() {
  if (!scrollFrame) {
    scrollFrame = requestAnimationFrame(updateCurrentSection);
  }
}

function measureHeader() {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
  scheduleCurrentSection();
}

window.addEventListener('scroll', scheduleCurrentSection, { passive: true });
window.addEventListener('resize', measureHeader);
window.addEventListener('pageshow', measureHeader);
measureHeader();

function openLinkedPublication(hash) {
  const publication = document.getElementById(hash.slice(1));
  if (publication?.matches('.publication-details')) {
    publication.open = true;
  }
}

document.querySelectorAll('a[href^="#paper-"]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    openLinkedPublication(link.hash);
  });
});
window.addEventListener('hashchange', () => openLinkedPublication(window.location.hash));
openLinkedPublication(window.location.hash);

const figureDialog = document.querySelector('.figure-dialog');
const dialogClose = figureDialog.querySelector('.dialog-close');

if (typeof figureDialog.showModal === 'function') {
  const dialogImage = document.createElement('img');
  dialogImage.className = 'dialog-image';
  figureDialog.querySelector('.figure-viewport').append(dialogImage);

  document.querySelectorAll('.figure-link').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      dialogImage.src = link.href;
      dialogImage.alt = link.querySelector('img').alt;
      figureDialog.showModal();
    });
  });

  dialogClose.addEventListener('click', () => figureDialog.close());
  figureDialog.addEventListener('click', event => {
    if (event.target !== figureDialog) return;

    const bounds = figureDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      figureDialog.close();
    }
  });
}
