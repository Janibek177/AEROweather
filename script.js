(function () {
  const introScreen = document.getElementById('intro-screen');
  const skipIntroBtn = document.getElementById('skip-intro-btn');
  const replayIntroBtn = document.getElementById('replay-intro-btn');
  const footerReplayBtn = document.getElementById('footer-replay-btn');
  let introTimer = null;

  function startIntroSequence() {
    clearTimeout(introTimer);
    document.body.classList.remove('site-revealed');
    introScreen.classList.remove('intro-finished');
    introScreen.classList.remove('play-intro');
    void introScreen.offsetWidth;
    introScreen.classList.add('play-intro');

    introTimer = setTimeout(() => {
      finishIntroSequence();
    }, 21400);
  }

  function finishIntroSequence() {
    clearTimeout(introTimer);
    introScreen.classList.add('intro-finished');
    document.body.classList.add('site-revealed');
  }

  skipIntroBtn.addEventListener('click', finishIntroSequence);
  replayIntroBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    startIntroSequence();
  });
  footerReplayBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    startIntroSequence();
  });

  window.addEventListener('DOMContentLoaded', startIntroSequence);

  const weatherModes = {
    night: {
      temp: '+14°C',
      cond: 'Crisp Starlight',
      wind: '11',
      dir: 'NE Valley Breeze',
      hum: '46%',
      aqi: 'AQI 24 • Clean',
      glow: 'radial-gradient(circle at 18% 22%, rgba(56, 189, 248, 0.16) 0%, transparent 45%), radial-gradient(circle at 82% 72%, rgba(16, 185, 129, 0.12) 0%, transparent 50%), linear-gradient(180deg, #02050c 0%, #050b18 55%, #02040a 100%)',
      pins: { center: '+14°C', kosonsoy: '+9°C', chust: '+12°C', pop: '+15°C', uchqorgon: '+13°C', chortoq: '+13°C' }
    },
    sunny: {
      temp: '+24°C',
      cond: 'Golden Valley Sun',
      wind: '14',
      dir: 'E Thermal Flow',
      hum: '32%',
      aqi: 'AQI 29 • Clear',
      glow: 'radial-gradient(circle at 22% 20%, rgba(245, 158, 11, 0.22) 0%, transparent 48%), radial-gradient(circle at 80% 70%, rgba(56, 189, 248, 0.14) 0%, transparent 50%), linear-gradient(180deg, #090704 0%, #110d07 55%, #03050a 100%)',
      pins: { center: '+24°C', kosonsoy: '+19°C', chust: '+22°C', pop: '+26°C', uchqorgon: '+23°C', chortoq: '+22°C' }
    },
    rain: {
      temp: '+11°C',
      cond: 'Fergana Rainband',
      wind: '23',
      dir: 'W Storm Gusts',
      hum: '84%',
      aqi: 'AQI 14 • Fresh',
      glow: 'radial-gradient(circle at 20% 25%, rgba(14, 165, 233, 0.24) 0%, transparent 50%), radial-gradient(circle at 80% 75%, rgba(30, 58, 138, 0.25) 0%, transparent 55%), linear-gradient(180deg, #02060f 0%, #061224 55%, #020409 100%)',
      pins: { center: '+11°C', kosonsoy: '+6°C', chust: '+9°C', pop: '+12°C', uchqorgon: '+10°C', chortoq: '+10°C' }
    },
    snow: {
      temp: '-2°C',
      cond: 'Kamchik Snowfall',
      wind: '19',
      dir: 'N Alpine Drift',
      hum: '78%',
      aqi: 'AQI 18 • Pure',
      glow: 'radial-gradient(circle at 20% 20%, rgba(186, 230, 253, 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 75%, rgba(56, 189, 248, 0.16) 0%, transparent 52%), linear-gradient(180deg, #040812 0%, #091324 55%, #03060c 100%)',
      pins: { center: '-2°C', kosonsoy: '-7°C', chust: '-4°C', pop: '0°C', uchqorgon: '-3°C', chortoq: '-3°C' }
    }
  };

  const districtMeta = {
    center:    { name: 'Namangan City Center', desc: 'Elevation 476m • Clear visibility 18 km', press: '1018 hPa' },
    kosonsoy:  { name: 'Kosonsoy Mountain Pass', desc: 'Elevation 880m • Alpine valley breeze', press: '1012 hPa' },
    chust:     { name: 'Chust Foothill Terraces', desc: 'Elevation 620m • High-visibility ridge', press: '1015 hPa' },
    pop:       { name: 'Pop & Syr Darya Steppe', desc: 'Elevation 410m • Open western corridor', press: '1019 hPa' },
    uchqorgon: { name: "Uchqo'rg'on River Basin", desc: 'Elevation 515m • Naryn river humidity flow', press: '1017 hPa' },
    chortoq:   { name: 'Chortoq Mineral Hills', desc: 'Elevation 590m • Thermal spring microclimate', press: '1016 hPa' }
  };

  let currentMode = 'night';
  let activeDistrict = 'center';

  function updateDistrictCard() {
    const meta = districtMeta[activeDistrict];
    const tempVal = weatherModes[currentMode].pins[activeDistrict];
    document.getElementById('radar-sector-name').textContent = meta.name;
    document.getElementById('radar-sector-desc').textContent = meta.desc;
    document.getElementById('radar-sector-press').textContent = meta.press;
    document.getElementById('radar-sector-temp').textContent = tempVal;
  }

  document.querySelectorAll('#weather-mode-buttons .mode-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#weather-mode-buttons .mode-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;
      const data = weatherModes[currentMode];

      document.getElementById('atmos-temp').textContent = data.temp;
      document.getElementById('atmos-cond').textContent = data.cond;
      document.getElementById('atmos-wind').innerHTML = `${data.wind} <span class="text-xs font-normal text-slate-400">km/h</span>`;
      document.getElementById('atmos-dir').textContent = data.dir;
      document.getElementById('atmos-hum').textContent = data.hum;
      document.getElementById('atmos-aqi').textContent = data.aqi;
      document.getElementById('ambient-glow').style.background = data.glow;

      Object.keys(data.pins).forEach(key => {
        const el = document.querySelector(`[data-pin-temp="${key}"]`);
        if (el) el.textContent = data.pins[key];
      });

      updateDistrictCard();
      setParticleMode(currentMode);
    });
  });

  document.querySelectorAll('.holo-district-pin').forEach(pin => {
    pin.addEventListener('click', () => {
      document.querySelectorAll('.holo-district-pin').forEach(p => p.classList.remove('active'));
      pin.classList.add('active');
      activeDistrict = pin.dataset.district;
      updateDistrictCard();
    });
  });

  document.querySelectorAll('[data-footer-district]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.footerDistrict;
      const pin = document.querySelector(`.holo-district-pin[data-district="${target}"]`);
      if (pin) pin.click();
      document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    });
  });

  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let particleMode = 'night';

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function setParticleMode(mode) {
    particleMode = mode;
    particles = [];
    const count = mode === 'rain' ? 110 : mode === 'snow' ? 85 : 55;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: mode === 'rain' ? Math.random() * 1.4 + 0.8 : Math.random() * 2.4 + 0.8,
        vx: mode === 'rain' ? -2.2 : (Math.random() - 0.5) * 0.6,
        vy: mode === 'rain' ? Math.random() * 9 + 9 : mode === 'snow' ? Math.random() * 1.6 + 0.7 : (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.65 + 0.2
      });
    }
  }
  setParticleMode('night');

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
      if (p.y < -10) { p.y = canvas.height + 10; }
      if (p.x < 0) { p.x = canvas.width; }
      if (p.x > canvas.width) { p.x = 0; }

      ctx.beginPath();
      if (particleMode === 'rain') {
        ctx.strokeStyle = `rgba(56, 189, 248, ${p.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 4, p.y + 14);
        ctx.stroke();
      } else if (particleMode === 'sunny') {
        ctx.fillStyle = `rgba(251, 191, 36, ${p.alpha * 0.75})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(224, 242, 254, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  const forecastDays = [
    { day: 'MON', date: 'DEC 01', temp: '+14°', low: '+4°', sky: 'Clear Starlight', wind: '11 km/h', hum: '46%', accent: 'text-sky-300' },
    { day: 'TUE', date: 'DEC 02', temp: '+16°', low: '+5°', sky: 'Golden Sun', wind: '9 km/h', hum: '40%', accent: 'text-amber-300' },
    { day: 'WED', date: 'DEC 03', temp: '+15°', low: '+5°', sky: 'Scattered Cirrus', wind: '13 km/h', hum: '44%', accent: 'text-sky-300' },
    { day: 'THU', date: 'DEC 04', temp: '+11°', low: '+3°', sky: 'Valley Rainband', wind: '22 km/h', hum: '81%', accent: 'text-cyan-300' },
    { day: 'FRI', date: 'DEC 05', temp: '+12°', low: '+2°', sky: 'Post-Rain Crisp', wind: '15 km/h', hum: '58%', accent: 'text-emerald-300' },
    { day: 'SAT', date: 'DEC 06', temp: '+15°', low: '+4°', sky: 'Bright & Calm', wind: '8 km/h', hum: '42%', accent: 'text-amber-300' },
    { day: 'SUN', date: 'DEC 07', temp: '+17°', low: '+6°', sky: 'Clear Valley', wind: '10 km/h', hum: '39%', accent: 'text-sky-300' }
  ];

  const cfStage = document.getElementById('coverflow-stage');
  let cfIndex = 0;

  forecastDays.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'cf-card';
    card.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold tracking-widest uppercase text-slate-400">${item.date}</span>
        <span class="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-sky-300">${item.wind}</span>
      </div>
      <div class="my-auto text-center">
        <div class="font-tall text-4xl text-white tracking-wider">${item.day}</div>
        <div class="text-6xl font-extrabold ${item.accent} my-2">${item.temp}</div>
        <div class="text-sm font-medium text-slate-200">${item.sky}</div>
      </div>
      <div class="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
        <span>Night Low: <strong class="text-white">${item.low}</strong></span>
        <span>Humidity: <strong class="text-white">${item.hum}</strong></span>
      </div>
    `;
    card.addEventListener('click', () => {
      cfIndex = idx;
      renderCoverflow();
    });
    cfStage.appendChild(card);
  });

  function renderCoverflow() {
    const cards = cfStage.querySelectorAll('.cf-card');
    const total = cards.length;
    cards.forEach((card, i) => {
      let offset = i - cfIndex;
      if (offset > Math.floor(total / 2)) offset -= total;
      if (offset < -Math.floor(total / 2)) offset += total;

      const abs = Math.abs(offset);
      const translateX = offset * 225;
      const translateZ = -abs * 140;
      const rotateY = offset * -22;
      const scale = offset === 0 ? 1.04 : Math.max(0.74, 1 - abs * 0.12);
      const opacity = abs > 2 ? 0 : 1 - abs * 0.25;

      card.style.transform = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = 20 - abs;
      card.style.filter = offset === 0 ? 'blur(0px)' : `blur(${abs * 1.2}px)`;
      card.classList.toggle('is-center', offset === 0);
    });
  }
  renderCoverflow();

  document.getElementById('cf-prev').addEventListener('click', () => {
    cfIndex = (cfIndex - 1 + forecastDays.length) % forecastDays.length;
    renderCoverflow();
  });

  document.getElementById('cf-next').addEventListener('click', () => {
    cfIndex = (cfIndex + 1) % forecastDays.length;
    renderCoverflow();
  });

  let dragStartX = 0;
  cfStage.addEventListener('pointerdown', e => { dragStartX = e.clientX; });
  cfStage.addEventListener('pointerup', e => {
    const diff = e.clientX - dragStartX;
    if (Math.abs(diff) > 40) {
      cfIndex = diff < 0
        ? (cfIndex + 1) % forecastDays.length
        : (cfIndex - 1 + forecastDays.length) % forecastDays.length;
      renderCoverflow();
    }
  });

  const hourlySlots = [
    { time: '00:00 AM', label: 'Midnight Starlight', temp: '+6°C' },
    { time: '03:00 AM', label: 'Deep Valley Chill', temp: '+4°C' },
    { time: '06:00 AM', label: 'Dawn Ridge Glow', temp: '+5°C' },
    { time: '09:00 AM', label: 'Morning Solar Rise', temp: '+12°C' },
    { time: '12:00 PM', label: 'Peak Solar Warmth', temp: '+18°C' },
    { time: '03:00 PM', label: 'Afternoon Thermal Breeze', temp: '+19°C' },
    { time: '06:00 PM', label: 'Dusk Horizon', temp: '+14°C' },
    { time: '09:00 PM', label: 'Evening Calm', temp: '+10°C' }
  ];

  const hourlyRange = document.getElementById('hourly-range');
  hourlyRange.addEventListener('input', () => {
    const slot = hourlySlots[Number(hourlyRange.value)];
    document.getElementById('hourly-title').textContent = `${slot.time} — ${slot.label}`;
    document.getElementById('hourly-temp-badge').textContent = slot.temp;
  });

  const zones = [
    {
      badge: 'ELEVATION 476M • 41.00°N',
      title: 'Namangan Urban Core',
      temp: '+14°C',
      summary: 'Protected by surrounding mountain ridges, central Namangan experiences gentle nocturnal cooling, low particulate dispersion, and crisp starlight visibility across the city skyline.',
      hum: '46%', humW: '46%',
      wind: '11 km/h', windW: '28%',
      vis: '18 km', visW: '90%'
    },
    {
      badge: 'ELEVATION 880M • 41.25°N',
      title: 'Kosonsoy Mountain Pass',
      temp: '+9°C',
      summary: 'Located along the northern Chatkal foothills, Kosonsoy channels fresh alpine katabatic breezes down into the upper valley with crystal-clear mountain air.',
      hum: '54%', humW: '54%',
      wind: '19 km/h', windW: '52%',
      vis: '22 km', visW: '98%'
    },
    {
      badge: 'ELEVATION 410M • 40.87°N',
      title: 'Pop & Syr Darya Steppe',
      temp: '+15°C',
      summary: 'Broad western plains bordering the Syr Darya river generate stronger afternoon thermal currents and slightly warmer daytime temperatures than the northern foothills.',
      hum: '38%', humW: '38%',
      wind: '21 km/h', windW: '60%',
      vis: '16 km', visW: '80%'
    },
    {
      badge: 'ELEVATION 620M • 41.01°N',
      title: 'Chust Foothill Terraces',
      temp: '+12°C',
      summary: 'Elevated agricultural terraces enjoying balanced diurnal temperatures, steady northeast airflow, and panoramic visibility over the central Fergana Basin.',
      hum: '44%', humW: '44%',
      wind: '14 km/h', windW: '36%',
      vis: '20 km', visW: '94%'
    }
  ];

  let zoneIndex = 0;
  const zoneTabs = document.querySelectorAll('#zone-selector-list .zone-tab');

  function selectZone(idx) {
    zoneIndex = (idx + zones.length) % zones.length;
    const z = zones[zoneIndex];
    zoneTabs.forEach((t, i) => {
      t.classList.toggle('active', i === zoneIndex);
      t.style.borderColor = i === zoneIndex ? 'rgba(56, 189, 248, 0.65)' : 'rgba(255, 255, 255, 0.1)';
    });
    document.getElementById('zone-detail-badge').textContent = z.badge;
    document.getElementById('zone-detail-title').textContent = z.title;
    document.getElementById('zone-detail-temp').textContent = z.temp;
    document.getElementById('zone-detail-summary').textContent = z.summary;
    document.getElementById('zone-bar-hum-val').textContent = z.hum;
    document.getElementById('zone-bar-hum').style.width = z.humW;
    document.getElementById('zone-bar-wind-val').textContent = z.wind;
    document.getElementById('zone-bar-wind').style.width = z.windW;
    document.getElementById('zone-bar-vis-val').textContent = z.vis;
    document.getElementById('zone-bar-vis').style.width = z.visW;
  }

  zoneTabs.forEach(tab => {
    tab.addEventListener('click', () => selectZone(Number(tab.dataset.zone)));
  });

  document.getElementById('zone-prev').addEventListener('click', () => selectZone(zoneIndex - 1));
  document.getElementById('zone-next').addEventListener('click', () => selectZone(zoneIndex + 1));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

  function updateNamanganClock() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const uzt = new Date(utcMs + 5 * 3600000);
    const hh = String(uzt.getHours()).padStart(2, '0');
    const mm = String(uzt.getMinutes()).padStart(2, '0');
    const ss = String(uzt.getSeconds()).padStart(2, '0');
    const clockEl = document.getElementById('namangan-live-clock');
    if (clockEl) clockEl.textContent = `${hh}:${mm}:${ss}`;
  }
  updateNamanganClock();
  setInterval(updateNamanganClock, 1000);
})();