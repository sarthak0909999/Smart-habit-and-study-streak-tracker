import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Scroll-triggered reveals. Reduced motion is handled in CSS: the elements are
// already visible there, so nothing stays hidden for motion-sensitive users.
const initReveals = () => {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-revealed'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
  );
  nodes.forEach((n) => io.observe(n));
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

requestAnimationFrame(() => {
  initReveals();
  // Re-scan for nodes React mounts after first paint.
  const mo = new MutationObserver(() => initReveals());
  mo.observe(document.getElementById('root'), { childList: true, subtree: true });
});