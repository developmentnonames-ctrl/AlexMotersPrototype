/** Site-wide UI behaviour: header state, dialogs, scroll reveal. */

// ── header: solid background once the page is scrolled ────────────────
const header = document.getElementById('site-header');
const onScroll = () => header?.setAttribute('data-scrolled', String(window.scrollY > 24));
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ── dialogs (search, mobile menu, cart drawer) ─────────────────────────
export function openDialog(id: string) {
  const dialog = document.getElementById(id);
  if (dialog instanceof HTMLDialogElement && !dialog.open) {
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
  }
}

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;

  const opener = target.closest<HTMLElement>('[data-open-dialog]');
  if (opener?.dataset.openDialog) {
    openDialog(opener.dataset.openDialog);
    return;
  }

  if (target.closest('[data-close-dialog]')) {
    target.closest('dialog')?.close();
    return;
  }

  // click on the backdrop closes the dialog
  if (target instanceof HTMLDialogElement) target.close();
});

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.documentElement.style.overflow = '';
  });
}

// ── reveal on scroll ───────────────────────────────────────────────────
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  for (const el of revealables) io.observe(el);
} else {
  for (const el of revealables) el.classList.add('is-visible');
}
