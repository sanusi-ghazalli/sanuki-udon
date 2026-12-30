document.documentElement.classList.add('js');
document.getElementById('web-fonts').media = 'all';
    // ==========================================
    // 1. TOAST NOTIFICATION HELPER
    // ==========================================
    let toastTimeout;
    function showToast(message, icon = '🍜') {
      const toast = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = message;
      document.getElementById('toast-icon').textContent = icon;
      toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
      }, 3400);
    }

    // ==========================================
    // 2. MOBILE NAVIGATION & SCROLL REVEAL
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');

    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
      iconOpen.classList.toggle('hidden', !isHidden);
      iconClose.classList.toggle('hidden', isHidden);
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
      });
    });

    // IntersectionObserver for smooth scroll-reveal animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ==========================================
    // 3. INTERACTIVE COOKING GUIDE & TIMER
    // ==========================================
    let currentServings = 1;
    let currentNoodleType = 'frozen';

    const cookingConfigs = {
      frozen: {
        label: 'Frozen Sanuki Udon · Al Dente',
        subtitle: 'Prep: 5 mins · Cook: 2 mins · Closest to restaurant-grade chew',
        seconds: 120,
        noodleDesc: (s) => `${220 * s}g Frozen Sanuki udon (${s} block${s > 1 ? 's' : ''}, do not thaw)`,
        steps: [
          { title: 'Simmer the Dashi Broth', desc: (s) => `Pour ${400 * s} ml water into a saucepan and bring to a rolling boil. Stir in ${2.25 * s} tbsp concentrated bonito (katsuobushi) udon soup base.` },
          { title: 'Drop Frozen Noodles Directly In', desc: () => `Add the frozen Sanuki udon straight into the simmering broth—never thaw beforehand, as thawing breaks down the gluten structure.` },
          { title: 'Gently Loosen & Boil for 2 Minutes', desc: () => `Start the 2:00 timer. After 45 seconds, gently separate the strands with chopsticks. Boil until glossy and springy.` },
          { title: 'Garnish & Serve Piping Hot', desc: (s) => `Transfer noodles and broth into ${s} warmed bowl${s > 1 ? 's' : ''}. Top with sliced kamaboko fish cake, chopped scallions, and optional greens.` }
        ]
      },
      precooked: {
        label: 'Pre-Cooked Packet · Quick Boil',
        subtitle: 'Prep: 3 mins · Cook: 2 mins 30 secs · Fast pantry convenience',
        seconds: 150,
        noodleDesc: (s) => `${180 * s}g Shelf-stable pre-cooked Sanuki udon (${s} packet${s > 1 ? 's' : ''})`,
        steps: [
          { title: 'Prepare the Bonito Broth', desc: (s) => `Bring ${400 * s} ml water to a boil in a pot and whisk in ${2.25 * s} tbsp bonito udon soup base.` },
          { title: 'Add Pre-Cooked Udon Strands', desc: () => `Open the vacuum packet and slide the udon cake directly into the hot broth without breaking the strands manually.` },
          { title: 'Simmer Gently for 2m 30s', desc: () => `Start the 2:30 timer. Allow the heat to naturally unfurl the noodles so they stay intact and chewy.` },
          { title: 'Assemble & Enjoy Immediately', desc: (s) => `Ladle into ${s} bowl${s > 1 ? 's' : ''}, crown with green onions and fish cake, and serve right away while elastic.` }
        ]
      },
      semidried: {
        label: 'Semi-Dried Artisan · Two-Pot Method',
        subtitle: 'Prep: 5 mins · Cook: 10 mins · Deepest wheat aroma',
        seconds: 600,
        noodleDesc: (s) => `${120 * s}g Semi-dried Sanuki udon (${s} portion${s > 1 ? 's' : ''})`,
        steps: [
          { title: 'Boil Plenty of Unsalted Water', desc: (s) => `Bring a large pot of water (${Math.max(1.5, s * 1)}L) to a vigorous boil—semi-dried noodles release surface starch and need room to dance.` },
          { title: 'Boil Noodles for 10 Minutes', desc: () => `Drop the noodles in, stir gently so they don’t stick, and run the 10:00 timer until translucent on the outside with a firm core.` },
          { title: 'Rinse Starch & Warm Dashi Broth', desc: (s) => `Drain noodles in a colander and rinse briefly under cold water to wash off excess starch. Meanwhile, heat ${400 * s} ml water with ${2.25 * s} tbsp soup base.` },
          { title: 'Combine & Garnish', desc: () => `Re-warm the rinsed noodles in the hot dashi for 15 seconds, transfer to bowls, and finish with scallions and kamaboko.` }
        ]
      }
    };

    function renderCookingSection() {
      const cfg = cookingConfigs[currentNoodleType];
      const s = currentServings;

      document.getElementById('serving-label').textContent = `${s} Serving${s > 1 ? 's' : ''}`;
      document.getElementById('method-subtitle').textContent = cfg.subtitle;

      // Render scaled ingredients
      const ingredients = [
        cfg.noodleDesc(s),
        `${400 * s} ml filtered water`,
        `${2.25 * s} tbsp bonito (katsuobushi) udon soup base`,
        `${2 * s}–${3 * s} slices pink-rimmed fish cake (kamaboko), optional`,
        `${s * 2} tbsp finely chopped green onions (negi)`,
        `Fresh shungiku (chrysanthemum greens) or baby spinach, optional`
      ];

      const ingList = document.getElementById('ingredients-list');
      ingList.innerHTML = ingredients.map(item => `
        <li class="flex items-start gap-3 cursor-pointer select-none p-1.5 rounded-xl hover:bg-washi transition" data-check tabindex="0">
          <input type="checkbox" aria-label="${item}" class="mt-1 w-4 h-4 rounded accent-indigoAi cursor-pointer" />
          <span class="step-text text-slate-700">${item}</span>
        </li>
      `).join('');

      // Render steps
      const stepsContainer = document.getElementById('steps-container');
      stepsContainer.innerHTML = cfg.steps.map((step, idx) => `
        <div class="step-card flex gap-4 p-4 rounded-2xl bg-washi/70 hover:bg-washi border border-indigoAi/5 transition cursor-pointer" data-check tabindex="0">
          <div class="w-8 h-8 rounded-full bg-indigoAi text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
            ${idx + 1}
          </div>
          <div class="step-text flex-1">
            <h4 class="font-bold text-indigoAi text-base">${step.title}</h4>
            <p class="text-sm text-slate-600 mt-1 leading-relaxed">${step.desc(s)}</p>
          </div>
        </div>
      `).join('');
    }

    // Serving buttons listener
    document.querySelectorAll('.serving-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentServings = parseInt(btn.dataset.servings, 10);
        document.querySelectorAll('.serving-btn').forEach(b => {
          b.classList.remove('bg-indigoAi', 'text-white');
          b.classList.add('text-slate-600');
        });
        btn.classList.add('bg-indigoAi', 'text-white');
        btn.classList.remove('text-slate-600');
        renderCookingSection();
      });
    });

    // Noodle type tabs listener
    document.querySelectorAll('.noodle-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        currentNoodleType = tab.dataset.type;
        document.querySelectorAll('.noodle-tab').forEach(t => {
          t.classList.remove('bg-dashiGold', 'text-white', 'shadow-sm');
          t.classList.add('text-slate-700');
        });
        tab.classList.add('bg-dashiGold', 'text-white', 'shadow-sm');
        tab.classList.remove('text-slate-700');
        resetTimer();
        renderCookingSection();
      });
    });

    document.getElementById('reset-steps-btn').addEventListener('click', () => {
      document.querySelectorAll('.step-checked').forEach(el => el.classList.remove('step-checked'));
      document.querySelectorAll('#ingredients-list input[type="checkbox"]').forEach(cb => cb.checked = false);
      showToast('Checklist reset!', '✨');
    });

    // Built-in Countdown Timer with Web Audio Chime
    let timerInterval = null;
    let remainingSeconds = cookingConfigs.frozen.seconds;

    function formatTime(sec) {
      const m = Math.floor(sec / 60).toString().padStart(2, '0');
      const s = (sec % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    }

    function playChime() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.18);
          gain.gain.setValueAtTime(0.18, ctx.currentTime + i * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.6);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.18);
          osc.stop(ctx.currentTime + i * 0.18 + 0.65);
        });
      } catch (e) {
        // Ignore if browser blocks audio
      }
    }

    function resetTimer() {
      clearInterval(timerInterval);
      timerInterval = null;
      const cfg = cookingConfigs[currentNoodleType];
      remainingSeconds = cfg.seconds;
      document.getElementById('timer-mode-label').textContent = cfg.label;
      document.getElementById('timer-display').textContent = formatTime(remainingSeconds);
    }

    document.getElementById('timer-start').addEventListener('click', () => {
      if (timerInterval) return;
      if (remainingSeconds <= 0) resetTimer();
      const endsAt = Date.now() + remainingSeconds * 1000;
      timerInterval = setInterval(() => {
        remainingSeconds = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
        document.getElementById('timer-display').textContent = formatTime(remainingSeconds);
        if (remainingSeconds <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          playChime();
          showToast('Time is up! Drain & serve your Sanuki udon immediately!', '🔔');
        }
      }, 250);
    });

    document.getElementById('timer-pause').addEventListener('click', () => {
      clearInterval(timerInterval);
      timerInterval = null;
    });

    document.getElementById('timer-reset').addEventListener('click', resetTimer);

    // Initialize cooking section
    renderCookingSection();

    // ==========================================
    // 4. VIDEO SWITCHER & CUSTOM YOUTUBE LOADER
    // ==========================================
    const iframe = document.getElementById('udon-video-iframe');

    function extractYouTubeId(input) {
      const trimmed = input.trim();
      if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
      const match = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
      return match ? match[1] : null;
    }

    document.querySelectorAll('.vid-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const vidId = btn.dataset.vid;
        iframe.src = `https://www.youtube-nocookie.com/embed/${vidId}?rel=0`;
        document.querySelectorAll('.vid-preset-btn').forEach(b => {
          b.classList.remove('bg-indigoAi', 'text-white');
          b.classList.add('bg-white', 'text-slate-700', 'border', 'border-indigoAi/15');
        });
        btn.classList.add('bg-indigoAi', 'text-white');
        btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-indigoAi/15');
      });
    });

    document.getElementById('load-video-btn').addEventListener('click', () => {
      const raw = document.getElementById('custom-video-input').value;
      const vidId = extractYouTubeId(raw);
      if (!vidId) {
        showToast('Please enter a valid YouTube URL or 11-character Video ID.', '⚠️');
        return;
      }
      iframe.src = `https://www.youtube-nocookie.com/embed/${vidId}?rel=0`;
      showToast('Custom YouTube video loaded!', '🎬');
    });

    // Delegated events: no inline handlers, so the CSP can block inline scripts
function activate(e) {
  const item = e.target.closest('[data-check]');
  if (item) {
    const done = item.classList.toggle('step-checked');
    const box = item.querySelector('input[type="checkbox"]');
    if (box) box.checked = done;
  }
  const card = e.target.closest('[data-loc]');
  if (card) focusLocation(card.dataset.loc);
}
document.addEventListener('click', activate);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) { mobileMenuBtn.click(); mobileMenuBtn.focus(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-check], [data-loc]')) { e.preventDefault(); activate(e); }
});

// Highlight the section being read
const spy = new IntersectionObserver((entries) => {
  entries.filter((en) => en.isIntersecting).forEach((en) => {
    document.querySelectorAll('nav a[href^="#"]:not(.group)').forEach((a) => {
      if (a.hash === '#' + en.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('header[id], section[id]').forEach((el) => spy.observe(el));

    // ==========================================
    // 5. INTERACTIVE LEAFLET MAP & SHOP FINDER
    // ==========================================
    const locationsData = [
      {
        id: 'miyatake-trx',
        name: 'Miyatake Sanuki Udon — SEIBU The Exchange TRX',
        category: 'dine-in',
        badge: 'Dine-In · Open Kitchen',
        address: 'C-14.01, Plaza The Exchange, Persiaran TRX, Imbi, 55100 Kuala Lumpur',
        price: '~RM34 / bowl',
        highlight: 'Fresh noodles made behind the counter; try Kake Udon, Curry Udon with Tonkatsu & Kamatama Udon. Note: parking can be busy.',
        lat: 3.1426,
        lng: 101.7186
      },
      {
        id: 'marugame-mytown',
        name: 'Marugame Udon — MyTOWN Shopping Centre',
        category: 'dine-in',
        badge: 'Dine-In · Self-Serve Sanuki',
        address: 'Lot B1-038, MyTOWN Shopping Centre, Jalan Cochrane, 55100 Kuala Lumpur',
        price: 'RM15 – RM28 / bowl',
        highlight: 'Kagawa-style self-serve udon counter with freshly fried tempura toppings and Bukkake Udon.',
        lat: 3.1348,
        lng: 101.7229
      },
      {
        id: 'marugame-sunway',
        name: 'Marugame Udon — Sunway Velocity Mall',
        category: 'dine-in',
        badge: 'Dine-In · Sanuki Specialty',
        address: 'Lot 3-28, Sunway Velocity Mall, Lingkaran SV, 55100 Kuala Lumpur',
        price: 'RM15 – RM28 / bowl',
        highlight: 'Springy Sanuki udon boiled to order with Niku Udon and Ontama Bukkake options.',
        lat: 3.1281,
        lng: 101.7243
      },
      {
        id: 'qra-arcoris',
        name: 'Qra @ Arcoris Mont Kiara',
        category: 'retail',
        badge: 'Buy Packets · Grocer',
        address: 'LG1-1, Arcoris, Jalan Kiara, Mont Kiara, 50480 Kuala Lumpur',
        price: '~RM4.41 / 100g',
        highlight: 'Stocks N Shokuhin Sanuki Udon (220g packs) alongside Japanese dashi soup bases.',
        lat: 3.1669,
        lng: 101.6531
      },
      {
        id: 'qra-campus',
        name: 'Qra @ The Campus Ampang',
        category: 'retail',
        badge: 'Buy Packets · Grocer',
        address: 'The Campus, Jalan Kolam Air Lama, Ukay Heights, 68000 Ampang, Kuala Lumpur',
        price: '~RM4.41 / 100g',
        highlight: 'Carries chilled and shelf-stable Sanuki udon packets plus kamaboko fish cake toppings.',
        lat: 3.1622,
        lng: 101.7568
      },
      {
        id: 'isetan-klcc',
        name: 'Isetan Foodmarket — Suria KLCC',
        category: 'retail',
        badge: 'Buy Packets · Japanese Mart',
        address: 'Concourse Level, Suria KLCC, Kuala Lumpur City Centre, 50088 Kuala Lumpur',
        price: 'RM12 – RM35 / pack',
        highlight: 'Wide selection of frozen Sanuki udon, semi-dried Kagawa packs, and imported katsuobushi tsuyu.',
        lat: 3.1578,
        lng: 101.7123
      }
    ];

    const defaultCenter = [3.1480, 101.7130];
    const map = L.map('udon-map', { scrollWheelZoom: false }).setView(defaultCenter, 12);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      maxZoom: 19
    }).addTo(map);

    let activeFilter = 'all';
    let userCoords = null;
    let userMarker = null;
    const markersById = {};

    function createCustomIcon(category) {
      const color = category === 'dine-in' ? '#1B365D' : '#B45309';
      const emoji = category === 'dine-in' ? '🍜' : '🛒';
      return L.divIcon({
        className: 'custom-udon-pin',
        html: `<div style="background:${color}; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:16px; border:3px solid white; box-shadow:0 6px 14px rgba(0,0,0,0.25);">${emoji}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -16]
      });
    }

    function haversineKm(lat1, lon1, lat2, lon2) {
      const R = 6371;
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dLat / 2) ** 2 +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLon / 2) ** 2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    function renderLocations() {
      // Clear existing markers
      Object.values(markersById).forEach(m => map.removeLayer(m));

      let filtered = locationsData.filter(loc => activeFilter === 'all' || loc.category === activeFilter);

      // Sort by distance if user location is active
      if (userCoords) {
        filtered = filtered.map(loc => ({
          ...loc,
          distanceKm: haversineKm(userCoords.lat, userCoords.lng, loc.lat, loc.lng)
        })).sort((a, b) => a.distanceKm - b.distanceKm);
      }

      const container = document.getElementById('shop-cards-container');
      container.innerHTML = filtered.map(loc => {
        const isDineIn = loc.category === 'dine-in';
        const distBadge = loc.distanceKm !== undefined
          ? `<span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">${loc.distanceKm.toFixed(1)} km away</span>`
          : '';

        // Add Leaflet Marker
        const marker = L.marker([loc.lat, loc.lng], { icon: createCustomIcon(loc.category) }).addTo(map);
        marker.bindPopup(`
          <div style="min-width:200px;">
            <span style="font-size:11px; font-weight:700; color:${isDineIn ? '#1B365D' : '#B45309'}; text-transform:uppercase;">${loc.badge}</span>
            <h4 style="font-weight:700; font-size:14px; color:#1B365D; margin:2px 0 4px;">${loc.name}</h4>
            <p style="font-size:12px; color:#4B5563; margin:0 0 6px;">${loc.address}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; font-weight:600;">
              <span style="color:#B45309;">${loc.price}</span>
              <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.name + ' ' + loc.address)}" target="_blank" rel="noopener noreferrer" style="color:#1B365D; text-decoration:underline;">Google Maps ↗</a>
            </div>
          </div>
        `);
        markersById[loc.id] = marker;

        return `
          <div data-loc="${loc.id}" role="button" tabindex="0" class="bg-white rounded-2xl p-4 sm:p-5 shadow-soft border border-indigoAi/5 hover:border-dashiGold/50 cursor-pointer transition group">
            <div class="flex items-start justify-between gap-2">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${isDineIn ? 'bg-indigoAi/10 text-indigoAi' : 'bg-dashiLight text-dashiGold'}">
                ${loc.badge}
              </span>
              <div class="flex items-center gap-1.5">
                ${distBadge}
                <span class="text-xs font-bold text-indigoAi bg-washi px-2.5 py-1 rounded-full">${loc.price}</span>
              </div>
            </div>
            <h3 class="font-bold text-base text-indigoAi mt-2.5 group-hover:text-dashiGold transition">${loc.name}</h3>
            <p class="text-xs text-slate-500 mt-1">${loc.address}</p>
            <p class="text-xs text-slate-600 mt-2 leading-relaxed">${loc.highlight}</p>
          </div>
        `;
      }).join('');
    }

    window.focusLocation = function(id) {
      const loc = locationsData.find(l => l.id === id);
      if (!loc || !markersById[id]) return;
      map.flyTo([loc.lat, loc.lng], 15, { duration: 0.9 });
      markersById[id].openPopup();
    };

    // Map filter buttons
    document.querySelectorAll('.map-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('.map-filter-btn').forEach(b => {
          b.classList.remove('bg-indigoAi', 'text-white');
          b.classList.add('bg-white', 'text-slate-700', 'border', 'border-indigoAi/10');
        });
        btn.classList.add('bg-indigoAi', 'text-white');
        btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-indigoAi/10');
        renderLocations();
      });
    });

    // Geolocation "Use My Location"
    document.getElementById('locate-me-btn').addEventListener('click', () => {
      if (!navigator.geolocation) {
        showToast('Geolocation is not supported by your browser.', '⚠️');
        return;
      }
      document.getElementById('location-status').textContent = 'Detecting your GPS location...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          if (userMarker) map.removeLayer(userMarker);

          userMarker = L.marker([userCoords.lat, userCoords.lng], {
            icon: L.divIcon({
              className: 'user-gps-pin',
              html: `<div style="background:#10B981; width:18px; height:18px; border-radius:50%; border:3px solid white; box-shadow:0 0 0 6px rgba(16,185,129,0.25);"></div>`,
              iconSize: [18, 18],
              iconAnchor: [9, 9]
            })
          }).addTo(map).bindPopup('<strong>You are here</strong>').openPopup();

          map.flyTo([userCoords.lat, userCoords.lng], 13, { duration: 1 });
          document.getElementById('location-status').textContent = 'Sorted by distance from your current location';
          renderLocations();
          showToast('Locations sorted by distance from you!', '📍');
        },
        () => {
          document.getElementById('location-status').textContent = 'Location access denied · Showing Kuala Lumpur';
          showToast('Unable to access location. Showing Kuala Lumpur defaults.', 'ℹ️');
        }
      );
    });

    document.getElementById('reset-map-btn').addEventListener('click', () => {
      map.flyTo(defaultCenter, 12, { duration: 0.8 });
      document.getElementById('location-status').textContent = 'Centered on Kuala Lumpur, Malaysia';
    });

    // Initial render
    renderLocations();
  
