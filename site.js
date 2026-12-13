(() => {
document.documentElement.classList.add('js');

document.querySelectorAll('.footer-socials').forEach(socials => socials.remove());

if (!document.querySelector('.skip-link')) {
  const skip = document.createElement('a');
  skip.className = 'skip-link';
  skip.href = '#contenu-principal';
  skip.textContent = 'Aller au contenu principal';
  document.body.prepend(skip);

  if (!document.getElementById('contenu-principal')) {
    const target = document.querySelector('main, header, section');
    if (target) {
      target.id = target.id || 'contenu-principal';
    }
  }
}

const navbar = document.getElementById('navbar');
const burger = document.getElementById('burger');

function closeMobileMenu() {
  if (!navbar) return;
  navbar.classList.remove('menu-open');
  if (burger) burger.setAttribute('aria-expanded', 'false');
  document.querySelectorAll('.nav-drop.open').forEach(drop => {
    drop.classList.remove('open');
    const trigger = drop.firstElementChild && drop.firstElementChild.matches('a')
      ? drop.firstElementChild
      : drop.querySelector('a');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  });
}

if (burger && navbar) {
  burger.setAttribute('aria-controls', 'main-navigation');
}

const navigation = document.querySelector('.nav-links');
if (navigation) navigation.id = 'main-navigation';

document.querySelectorAll('.nav-drop').forEach(drop => {
  const trigger = drop.firstElementChild && drop.firstElementChild.matches('a')
    ? drop.firstElementChild
    : drop.querySelector('a');
  if (!trigger) return;

  trigger.setAttribute('aria-haspopup', 'true');
  trigger.setAttribute('aria-expanded', 'false');

  drop.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;

    document.querySelectorAll('.nav-drop.open').forEach(otherDrop => {
      if (otherDrop === drop) return;

      otherDrop.classList.remove('open');
      const otherTrigger = otherDrop.firstElementChild &&
        otherDrop.firstElementChild.matches('a')
        ? otherDrop.firstElementChild
        : otherDrop.querySelector('a');
      if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
    });
  });

  trigger.addEventListener('click', event => {
    event.preventDefault();

    const willOpen = !drop.classList.contains('open');
    document.querySelectorAll('.nav-drop.open').forEach(otherDrop => {
      if (otherDrop !== drop) {
        otherDrop.classList.remove('open');
        const otherTrigger = otherDrop.firstElementChild &&
          otherDrop.firstElementChild.matches('a')
          ? otherDrop.firstElementChild
          : otherDrop.querySelector('a');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    drop.classList.toggle('open', willOpen);
    trigger.setAttribute('aria-expanded', String(willOpen));
  });

  trigger.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      drop.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      const firstLink = drop.querySelector('.nav-drop-menu a');
      if (firstLink) firstLink.focus();
    }
  });
});

document.querySelectorAll('.nav-links a[href]:not([href="#"])').forEach(link => {
  link.addEventListener('click', event => {
    event.stopPropagation();
    if (window.matchMedia('(max-width: 1024px)').matches) {
      closeMobileMenu();
    }
  });
});

document.addEventListener('click', event => {
  if (!event.target.closest('.nav-drop')) {
    document.querySelectorAll('.nav-drop.open').forEach(drop => {
      drop.classList.remove('open');
      const trigger = drop.firstElementChild && drop.firstElementChild.matches('a')
        ? drop.firstElementChild
        : drop.querySelector('a');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMobileMenu();
    if (burger) burger.focus();
  }
});
})();
