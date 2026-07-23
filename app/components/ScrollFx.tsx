'use client';

import { useEffect } from 'react';

// Page-wide motion system, ported from the prototype's initPolish / checkReveal
// / counters. Renders the scroll-progress bar and wires up every scroll-driven
// effect against the server-rendered DOM. All motion is disabled under
// prefers-reduced-motion.
export function ScrollFx() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: Array<() => void> = [];

    // ── Scroll-reveal with a subtle stagger ────────────────────────────────
    let revealN = 0;
    const checkReveal = () => {
      const h = window.innerHeight || 800;
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.dataset.revShown) return;
        if (el.getBoundingClientRect().top < h * 0.92) {
          el.dataset.revShown = '1';
          el.style.transitionDelay = ((revealN++ % 5) * 0.07).toFixed(2) + 's';
          el.classList.add('is-visible');
        }
      });
    };

    // ── Count-up stats ─────────────────────────────────────────────────────
    const runCount = (el: HTMLElement) => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      if (reduce) {
        el.textContent = target + suffix;
        return;
      }
      const t0 = performance.now();
      const dur = 1100;
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        const val = Math.round((1 - Math.pow(1 - p, 3)) * target);
        el.textContent = val + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const checkCounters = () => {
      const h = window.innerHeight || 800;
      document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        if (el.dataset.done) return;
        const r = el.getBoundingClientRect();
        if (r.top < h * 0.85 && r.bottom > 0) runCount(el);
      });
    };

    // ── Scroll-progress bar + sticky bar toggle ────────────────────────────
    const bar = document.getElementById('fww-progress');
    const updateBar = () => {
      if (!bar) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    };
    const onScroll = () => {
      const sticky = document.getElementById('fww-sticky');
      if (sticky) sticky.style.transform = window.scrollY > 760 ? 'translate(-50%,0)' : 'translate(-50%,140%)';
      updateBar();
      checkReveal();
      checkCounters();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));
    onScroll();

    // Safety net: force everything visible shortly after load in case a scroll
    // event never fires (short pages, embeds).
    const safety = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => runCount(el));
    }, 1200);
    cleanups.push(() => window.clearTimeout(safety));

    if (!reduce) {
      // ── Hero card cursor parallax ────────────────────────────────────────
      const hero = document.getElementById('top');
      const card = document.getElementById('fww-card');
      if (hero && card) {
        card.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1)';
        const move = (e: MouseEvent) => {
          const r = hero.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `translate(${(px * 12).toFixed(1)}px,${(py * 9).toFixed(1)}px)`;
        };
        const leave = () => {
          card.style.transform = 'translate(0,0)';
        };
        hero.addEventListener('mousemove', move);
        hero.addEventListener('mouseleave', leave);
        cleanups.push(() => {
          hero.removeEventListener('mousemove', move);
          hero.removeEventListener('mouseleave', leave);
        });
      }

      // ── Magnetic primary buttons ─────────────────────────────────────────
      document.querySelectorAll<HTMLElement>('.btn-primary').forEach((btn) => {
        const move = (e: MouseEvent) => {
          const r = btn.getBoundingClientRect();
          btn.style.transform = `translate(${(((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(1)}px,${(((e.clientY - r.top) / r.height - 0.5) * 6 - 2).toFixed(1)}px)`;
        };
        const leave = () => {
          btn.style.transform = '';
        };
        btn.addEventListener('mousemove', move);
        btn.addEventListener('mouseleave', leave);
        cleanups.push(() => {
          btn.removeEventListener('mousemove', move);
          btn.removeEventListener('mouseleave', leave);
        });
      });

      // ── Live-pulse the rates board ───────────────────────────────────────
      const pulse = window.setInterval(() => {
        const rows = document.querySelectorAll<HTMLElement>('[data-board-row]');
        if (!rows.length) return;
        const el = rows[Math.floor(Math.random() * rows.length)];
        el.style.transition = 'background .15s ease';
        el.style.background = 'var(--color-accent-100)';
        window.setTimeout(() => {
          el.style.background = '';
        }, 420);
      }, 1500);
      cleanups.push(() => window.clearInterval(pulse));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div
      id="fww-progress"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: '3px',
        width: 0,
        background: 'var(--color-accent)',
        zIndex: 100,
        transition: 'width .1s linear',
      }}
    />
  );
}
