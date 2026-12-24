(() => {
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobil menü */
  const ac = document.querySelector('.menu-ac'), nav = document.querySelector('.ust nav');
  const menu = (d) => { nav.classList.toggle('acik', d); ac.setAttribute('aria-expanded', d); ac.setAttribute('aria-label', d ? 'Menüyü kapat' : 'Menüyü aç'); };
  ac.addEventListener('click', (e) => { menu(!nav.classList.contains('acik')); if (!e.detail && nav.classList.contains('acik')) nav.querySelector('a').focus(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('acik')) { menu(false); ac.focus(); } });

  /* Hizmetler açılır menüsü */
  const acilir = document.querySelector('.acilir'), acBtn = acilir.querySelector('button');
  const altMenu = (d) => { acilir.classList.toggle('acik', d); acBtn.setAttribute('aria-expanded', d); };
  acBtn.addEventListener('click', () => altMenu(!acilir.classList.contains('acik')));
  if (matchMedia('(hover: hover)').matches) { acilir.addEventListener('mouseenter', () => innerWidth > 860 && altMenu(true)); acilir.addEventListener('mouseleave', () => innerWidth > 860 && altMenu(false)); }
  acilir.addEventListener('focusout', (e) => { if (innerWidth > 860 && !acilir.contains(e.relatedTarget)) altMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && acilir.classList.contains('acik')) { altMenu(false); if (acilir.contains(document.activeElement)) acBtn.focus(); } });

  /* Üst menü galeride ve sayfa başında şeffaf, içerik üstünde cam */
  const ust = document.querySelector('.ust'), gal = document.querySelector('.galeri');
  const cam = () => ust.classList.toggle('cam', scrollY > (gal ? gal.offsetHeight - ust.offsetHeight - 10 : 8));
  addEventListener('scroll', cam, { passive: true }); addEventListener('resize', cam); setTimeout(cam);

  /* Ortam müziği: tarayıcılar ilk dokunuştan önce sese izin vermez, bu yüzden ilk tıklamada başlar */
  const sesD = document.querySelector('.ses'), ses = new Audio();
  const oku1 = (d, k) => { try { return d.getItem(k); } catch { return null; } }, yaz1 = (d, k, v) => { try { d.setItem(k, v); } catch {} };
  let istek = oku1(localStorage, 'ses') !== 'kapali', gecis = 0;
  ses.loop = true; ses.preload = 'none'; ses.src = '/assets/ses/belleva-ortam.m4a';
  const goster = (a) => { sesD.setAttribute('aria-pressed', a); sesD.setAttribute('aria-label', a ? 'Müziği kapat' : 'Müziği aç'); };
  const kis = (hedefSes, bitti) => { clearInterval(gecis); gecis = setInterval(() => { const f = hedefSes - ses.volume; if (Math.abs(f) < 0.04) { ses.volume = hedefSes; clearInterval(gecis); bitti && bitti(); } else ses.volume += Math.sign(f) * 0.035; }, 40); };
  const cal = () => { clearInterval(gecis); if (ses.paused) { ses.volume = 0; const t = +oku1(sessionStorage, 'sesAn') || 0; if (t && !ses.currentTime) ses.currentTime = t; } return ses.play().then(() => { goster(true); kis(0.8); temizle(); }).catch(() => goster(false)); };
  const ilk = (e) => { if (!istek || (e.target.closest && e.target.closest('.ses'))) return; cal(); };
  const OLAY = ['pointerup', 'keydown'], temizle = () => OLAY.forEach((o) => removeEventListener(o, ilk));
  if (istek) OLAY.forEach((o) => addEventListener(o, ilk));
  sesD.addEventListener('click', () => { istek = sesD.getAttribute('aria-pressed') !== 'true'; yaz1(localStorage, 'ses', istek ? 'acik' : 'kapali'); if (istek) cal(); else { goster(false); temizle(); kis(0, () => ses.pause()); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearInterval(gecis); ses.pause(); } else if (istek && sesD.getAttribute('aria-pressed') === 'true') cal(); });
  addEventListener('pagehide', () => yaz1(sessionStorage, 'sesAn', ses.currentTime));
  if (istek && +oku1(sessionStorage, 'sesAn')) cal();

  /* Hizmet sayfası videoları: görünürken oynar, düğmeyle durur */
  const IKON = { dur: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2h3.5v14H4zM10.5 2H14v14h-3.5z"/></svg>', oyna: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 1.5 16 9 4 16.5z"/></svg>' };
  document.querySelectorAll('.duvar video').forEach((v) => {
    let istenen = !azHareket;
    const b = document.createElement('button');
    b.className = 'durdur'; b.type = 'button';
    const ciz = () => { b.innerHTML = istenen ? IKON.dur : IKON.oyna; b.setAttribute('aria-label', istenen ? 'Videoyu durdur' : 'Videoyu oynat'); };
    let gorunur = false;
    const uygula = () => { if (istenen && gorunur) v.play().catch(() => {}); else v.pause(); };
    b.addEventListener('click', () => { istenen = !istenen; ciz(); uygula(); });
    new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; uygula(); }).observe(v);
    ciz(); v.after(b);
  });

  /* Diğer hizmetler: kartlar soldan girer, sağdan çıkar. Sürükleme, yana kaydırma, sayfa kaydırması ve oklar da şeridi yürütür. */
  const serit = document.querySelector('.serit');
  if (serit && !azHareket) {
    const ray = serit.firstElementChild, asil = [...ray.children];
    let takim, x = 0, hiz = 0, son = 0, tut = false, uzerinde = false, gorunur = false, px = 0, basX = 0, yol = 0, kareS = 0, itme = 0, odakta = false;
    const HIZ = 42, YAVAS = 14;
    const doldur = () => {
      takim = asil.reduce((t, l) => t + l.offsetWidth, 0);
      const gerek = asil.length * (Math.ceil(innerWidth / takim) + 1);
      while (ray.children.length < gerek) asil.forEach((l) => { const k = l.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.querySelector('a').tabIndex = -1; k.querySelector('img').loading = 'eager'; ray.append(k); });
    };
    const koy = () => { x = ((x % takim) + takim) % takim; ray.style.transform = `translate3d(${x - takim}px,0,0)`; };
    const akis = (t) => {
      const dt = Math.min(0.05, (t - son) / 1000 || 0); son = t;
      if (!tut) { hiz += ((odakta ? 0 : uzerinde ? YAVAS : HIZ) - hiz) * Math.min(1, dt * 3.2); const p = itme * Math.min(1, dt * 9); itme -= p; x += hiz * dt + p; koy(); }
      kareS = gorunur ? requestAnimationFrame(akis) : 0;
    };
    serit.classList.add('akan'); doldur(); koy();
    addEventListener('resize', () => { doldur(); koy(); });
    new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur && !kareS) { son = 0; kareS = requestAnimationFrame(akis); } }).observe(serit);
    serit.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') uzerinde = true; });
    serit.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') uzerinde = false; });
    serit.addEventListener('pointerdown', (e) => { if (e.button) return; tut = true; px = basX = e.clientX; yol = 0; hiz = 0; itme = 0; son = performance.now(); });
    let sonP = 0;
    addEventListener('pointermove', (e) => {
      if (!tut) return;
      const d = e.clientX - px, t = performance.now(); px = e.clientX; yol = Math.max(yol, Math.abs(px - basX));
      if (yol > 6) serit.classList.add('suruklu');
      hiz = Math.max(-1600, Math.min(1600, (d / Math.max(8, t - sonP)) * 1000)); sonP = t; x += d; koy();
    });
    const seritBirak = () => { if (!tut) return; tut = false; if (performance.now() - sonP > 90) hiz = 0; serit.classList.remove('suruklu'); };
    addEventListener('pointerup', seritBirak); addEventListener('pointercancel', seritBirak);
    serit.addEventListener('click', (e) => { if (yol > 6) { e.preventDefault(); yol = 0; } }, true);
    /* Dokunmatik yüzeyde ya da Shift + tekerlekle yana kaydırma */
    serit.addEventListener('wheel', (e) => { const d = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX; if (!d || (!e.shiftKey && Math.abs(d) <= Math.abs(e.deltaY))) return; e.preventDefault(); itme -= d * (e.deltaMode ? 30 : 1); }, { passive: false });
    /* Sayfa kaydırıldıkça şerit de yürür: aşağı inince ileri, yukarı çıkınca geri. Sayfa kilitlenmez. */
    let sonY = scrollY;
    addEventListener('scroll', () => { const d = scrollY - sonY; sonY = scrollY; if (gorunur && !odakta && !tut) itme += Math.max(-160, Math.min(160, d)) * 0.8; }, { passive: true });
    /* Klavyeyle gelinen kart ortaya alınır ve akış bekler */
    serit.addEventListener('focusin', (e) => { const l = e.target.closest('li'); if (!l || !e.target.matches(':focus-visible')) return; odakta = true; hiz = 0; itme = 0; serit.scrollLeft = 0; x = takim - l.offsetLeft + (innerWidth - l.offsetWidth) / 2; koy(); });
    serit.addEventListener('focusout', () => { odakta = false; });
    const okS = (ad, yon, d) => { const o = document.createElement('button'); o.type = 'button'; o.className = 'serit-ok'; o.setAttribute('aria-label', ad); o.innerHTML = `<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`; o.addEventListener('click', () => { hiz = 0; itme += yon * asil[0].offsetWidth; }); return o; };
    const kumanda = document.createElement('div'); kumanda.className = 'kumanda';
    kumanda.append(okS('Önceki hizmet', 1, 'M18 11H4m6-6-6 6 6 6'), okS('Sonraki hizmet', -1, 'M4 11h14m-6-6 6 6-6 6'));
    serit.after(kumanda);
  }

  /* ---------- 3B galeri ----------
     HTML'deki liste kaynaktır; kavisli duvar ondan üretilir. */
  const galeri = document.querySelector('.galeri');
  if (!galeri) return;
  const sahne = galeri.querySelector('.sahne'), kamera = sahne.querySelector('.kamera'), halka = kamera.firstElementChild;
  const kaynak = [...galeri.querySelectorAll('.liste [data-eser]')];
  const N = kaynak.length, ADIM = 360 / N;
  const R = (590 * N) / (2 * Math.PI), D = 980, DUVAR = 865, UST = -400, RAD = Math.PI / 180;
  const DILIM = 3;
  let W, H, P, PSI, odak, hedef = 0, simdi = azHareket ? 0 : -2.6, aktif = -1, kare = 0, surukluyor = false;

  const dilimler = [];
  for (let a = 0; a < 360; a += DILIM) {
    const el = document.createElement('div'), g = 2 * R * Math.tan((DILIM / 2) * RAD) + 2;
    el.className = 'dilim';
    el.style.cssText = `width:${g}px;height:${DUVAR}px;left:${-g / 2}px;top:${UST}px;transform-origin:50% ${-UST}px;transform:rotateY(${-a}deg) translateZ(${-R}px)`;
    halka.append(el); dilimler.push({ el, a: -a, acik: true });
  }
  const eserler = kaynak.map((k, i) => {
    const el = document.createElement('div'), a = document.createElement('a');
    el.className = 'eser';
    el.style.transform = `rotateY(${-i * ADIM}deg) translateZ(${-R + 34}px)`;
    a.href = k.dataset.href; a.draggable = false;
    a.innerHTML = '<span class="cerceve"><img alt="" draggable="false"></span><span class="kunye"><b></b><span></span></span>';
    const img = a.querySelector('img');
    img.src = k.dataset.gorsel; img.alt = k.dataset.alt; img.decoding = 'async';
    a.querySelector('.kunye b').textContent = k.dataset.ad;
    a.querySelector('.kunye span').textContent = k.dataset.not;
    el.append(a); halka.append(el);
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) git(i); });
    return { el, a, k, v: null, acik: true };
  });

  /* Halkadaki bir açının ekrandaki yeri */
  const yer = (t) => {
    const x = -R * Math.sin(t * RAD), z = -R * Math.cos(t * RAD) + R - D;
    const xx = x * Math.cos(PSI) + z * Math.sin(PSI), zz = -x * Math.sin(PSI) + z * Math.cos(PSI);
    return { z: zz, x: zz < -60 ? (xx / -zz) * P : NaN };
  };

  const olc = () => {
    W = sahne.clientWidth; H = sahne.clientHeight;
    const dar = W < 861;
    P = H * (dar ? 0.62 : 0.64); PSI = (dar ? 28 : 47) * RAD;
    kamera.style.perspective = P + 'px';
    const istek = dar ? 0 : -W * 0.1;
    let en = 1e9;
    for (let t = 75; t > -60; t -= 0.25) { const f = Math.abs(yer(t).x - istek); if (f < en) { en = f; odak = t; } }
    galeri.style.setProperty('--yol', Math.round((N - 1) * innerHeight * 0.27) + 'px');
    oku(); iste();
  };
    const bas = () => galeri.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(sahne).top);
  const uzun = () => galeri.offsetHeight - sahne.offsetHeight;
  const oku = () => { hedef = Math.max(0, Math.min(1, (scrollY - bas()) / uzun())) * (N - 1); };
  const git = (i) => scrollTo({ top: bas() + (Math.max(0, Math.min(N - 1, i)) / (N - 1)) * uzun(), behavior: 'auto' });

  const [geri, ileri] = sahne.querySelectorAll('.yurut button');

  const ciz = () => {
    kare = 0;
    simdi += (hedef - simdi) * (azHareket ? 1 : 0.09);
    if (Math.abs(hedef - simdi) < 0.0008) simdi = hedef;
    const donus = odak + simdi * ADIM;
    halka.style.transform = `translateZ(${P}px) rotateY(${PSI / RAD}deg) translateZ(${R - D}px) rotateY(${donus}deg)`;
    for (const d of dilimler) {
      const p = yer(d.a + donus), g = p.z < -90 && Math.abs(p.x) < W / 2 + 260;
      if (g !== d.acik) { d.acik = g; d.el.style.display = g ? '' : 'none'; }
    }
    const adaylar = [];
    eserler.forEach((e, i) => {
      const p = yer(-i * ADIM + donus), g = p.z < -260 && Math.abs(p.x) < W / 2 + 420;
      if (g !== e.acik) { e.acik = g; e.el.style.visibility = g ? '' : 'hidden'; }
      if (g && e.k.dataset.video) adaylar.push([Math.abs(i - simdi), e]);
    });
    /* Yalnızca en yakın üç video oynar */
    adaylar.sort((x, y) => x[0] - y[0]);
    const oynayan = new Set(azHareket || document.hidden || scrollY > bas() + uzun() + H ? [] : adaylar.slice(0, 3).filter((x) => x[0] < 3).map((x) => x[1]));
    for (const e of eserler) {
      if (oynayan.has(e)) {
        if (!e.v) {
          e.v = document.createElement('video');
          Object.assign(e.v, { muted: true, loop: true, playsInline: true, src: e.k.dataset.video });
          e.v.setAttribute('playsinline', ''); e.v.setAttribute('aria-hidden', 'true');
          const ac = () => e.v.classList.add('oynuyor');
          /* İlk kare gerçekten çizilmeden posteri kapatma */
          if (e.v.requestVideoFrameCallback) e.v.requestVideoFrameCallback(() => e.v.requestVideoFrameCallback(ac));
          else e.v.addEventListener('timeupdate', () => { if (e.v.currentTime > 0.1) ac(); });
          e.a.querySelector('.cerceve').append(e.v);
        }
        if (e.v.paused && !e.bekle) { e.bekle = true; e.v.play().catch(() => {}).finally(() => { e.bekle = false; }); }
      } else if (e.v && !e.v.paused) e.v.pause();
    }
    const y = Math.max(0, Math.min(N - 1, Math.round(simdi)));
    if (y !== aktif) {
      aktif = y;
      geri.disabled = y === 0; ileri.disabled = y === N - 1;
    }
    if (simdi !== hedef) iste();
  };
  const iste = () => { if (!kare) kare = requestAnimationFrame(ciz); };

  addEventListener('scroll', () => { oku(); iste(); }, { passive: true });
  document.addEventListener('visibilitychange', iste);
  let sonW = 0;
  addEventListener('resize', () => { if (innerWidth !== sonW || matchMedia('(pointer:fine)').matches) { sonW = innerWidth; olc(); } });
  geri.addEventListener('click', () => git(Math.round(hedef) - 1));
  ileri.addEventListener('click', () => git(Math.round(hedef) + 1));

  /* Sürükleme, sayfa kaydırmasını yönetir; böylece tek bir konum kaynağı kalır */
  let sx = 0, top0 = 0, yolu = 0;
  sahne.addEventListener('pointerdown', (e) => { if (e.button || e.target.closest('button,.karsilama')) return; surukluyor = true; sx = e.clientX; top0 = scrollY; yolu = 0; });
  addEventListener('pointermove', (e) => {
    if (!surukluyor) return;
    const dx = e.clientX - sx; yolu = Math.max(yolu, Math.abs(dx));
    if (yolu > 6) { sahne.classList.add('suruklu'); scrollTo(0, Math.max(bas(), Math.min(bas() + uzun(), top0 - (dx / (P * 0.55)) * (uzun() / (N - 1))))); }
  });
  const birak = () => { surukluyor = false; sahne.classList.remove('suruklu'); };
  addEventListener('pointerup', birak); addEventListener('pointercancel', birak);
  sahne.addEventListener('click', (e) => { if (yolu > 6 && e.target.closest('.eser')) { e.preventDefault(); yolu = 0; } }, true);

  sonW = innerWidth; olc();
})();
