// Remove overlay after animation completes so it won't block interactions.
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('reveal-overlay');
  if (!overlay) return;

  // Listen for animationend to hide overlay
  overlay.addEventListener('animationend', () => {
    // hide and disable pointer events
    overlay.classList.add('hidden');
    overlay.style.pointerEvents = 'none';
  });

  // Optional: if you want to trigger focus on first input after animation:
  setTimeout(() => {
    const first = document.querySelector('.signup-card .input-box');
    if (first) first.focus();
  }, 900);
});
