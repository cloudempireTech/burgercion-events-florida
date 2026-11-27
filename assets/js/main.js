document.addEventListener('DOMContentLoaded', () => {
  const glideEls = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    glideEls.forEach((el) => obs.observe(el));
  } else {
    glideEls.forEach((el) => el.classList.add('in-view'));
  }

  document.querySelectorAll('.stat-counter').forEach((el) => {
    const target = parseFloat(el.dataset.target || '0');
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let cur = 0;
    const inc = target / 26;
    const timer = setInterval(() => {
      cur += inc;
      if (cur >= target) {
        el.textContent = Math.round(target).toLocaleString() + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(cur).toLocaleString() + suffix;
      }
    }, 34);
  });

  const tw = document.querySelector('.dynamic-typewriter');
  if (tw) {
    const words = (tw.dataset.words || 'Food Carts,Burger Catering,Party Rentals').split(',');
    let wi = 0, ci = words[0].length, del = false;
    setInterval(() => {
      const w = words[wi];
      if (!del) {
        if (ci < w.length) { ci++; tw.textContent = w.slice(0, ci); }
        else del = true;
      } else {
        if (ci > 0) { ci--; tw.textContent = w.slice(0, ci); }
        else { del = false; wi = (wi + 1) % words.length; }
      }
    }, 130);
  }

  const hb = document.getElementById('hamburgerBtn');
  const dr = document.getElementById('mobileDrawer');
  if (hb && dr) {
    hb.addEventListener('click', () => {
      const open = dr.classList.toggle('open');
      hb.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  const video = document.getElementById('heroVideo');
  const vBtn = document.getElementById('videoToggle');
  if (video && vBtn) {
    vBtn.addEventListener('click', () => {
      if (video.paused) { video.play(); vBtn.textContent = '❚❚'; }
      else { video.pause(); vBtn.textContent = '▶'; }
    });
  }

  const filterBtns = document.querySelectorAll('.filter-pill');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      galleryItems.forEach((item) => {
        item.style.display = (cat === 'all' || item.dataset.category === cat) ? 'block' : 'none';
      });
    });
  });

  const modal = document.getElementById('lightboxModal');
  const mImg = document.getElementById('lightboxImg');
  const mCap = document.getElementById('lightboxCap');
  if (modal && mImg && mCap) {
    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const cap = item.querySelector('.gallery-caption');
        if (!img) return;
        mImg.src = img.src;
        mCap.textContent = cap ? cap.textContent : img.alt;
        modal.classList.add('open');
      });
    });
    document.getElementById('lightboxClose')?.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
  }

  const quoteForm = document.getElementById('eventQuoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('evName')?.value || '').trim();
      const guests = (document.getElementById('evGuests')?.value || '').trim();
      const loc = (document.getElementById('evLocation')?.value || '').trim();
      const date = (document.getElementById('evDate')?.value || '').trim();
      const cart = document.getElementById('evCart')?.value || 'Full Mobile Food Cart + Attendant';
      const menuFocus = document.getElementById('evMenu')?.value || 'Hamburguesas, Choripanes & Fries';
      const rentals = Array.from(document.querySelectorAll('input[name="rental"]:checked')).map(el => el.value).join(', ') || 'None specified';

      const msg = [
        'Hi Burgercion Events! I would like a catering & event quote:',
        name ? `• Organizer: ${name}` : null,
        guests ? `• Estimated Headcount: ${guests}` : null,
        loc ? `• Event Location / City: ${loc}` : null,
        date ? `• Event Date & Window: ${date}` : null,
        `• Food Cart Setup: ${cart}`,
        `• Menu Selection: ${menuFocus}`,
        `• Party Rentals Needed: ${rentals}`
      ].filter(Boolean).join('\n');

      window.open(`https://wa.me/14073642464?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }
});
