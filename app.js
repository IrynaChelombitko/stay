(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + n.toLocaleString('en-US');

  const BREEDS = [
    { id: 'beagle', name: 'Beagle', note: 'Tricolour, floppy ears', img: 'img/companion-cut.webp' },
    { id: 'corgi', name: 'Corgi', note: 'Red and white, upright ears', img: 'img/corgi-cut.webp' },
    { id: 'tabby', name: 'Tabby cat', note: 'Grey tabby, green eyes', img: 'img/tabby-cut.webp' },
    { id: 'dachshund', name: 'Dachshund', note: 'Black and tan, long body', img: '' }
  ];
  const COATS = [
    { id: 'tri', name: 'Tricolour', c: '#B5652E' },
    { id: 'red', name: 'Red and white', c: '#C97A3D' },
    { id: 'bt', name: 'Black and tan', c: '#3A2A22' },
    { id: 'cream', name: 'Cream', c: '#E7D6B8' },
    { id: 'merle', name: 'Blue merle', c: '#8E8E8E' },
    { id: 'tabby', name: 'Grey tabby', c: '#7D7368' }
  ];
  const SIZES = [
    { id: 'S', label: 'S, 20 cm', d: -40 },
    { id: 'M', label: 'M, 28 cm', d: 0 },
    { id: 'L', label: 'L, 36 cm', d: 60 }
  ];
  const EXTRAS = [
    { id: 'dock', name: 'Charging dock', note: 'Felt bed with a light ring', p: 0, fixed: true },
    { id: 'coat', name: 'Spare coat', note: 'Zips on, same markings', p: 39 },
    { id: 'tag', name: 'Engraved tag', note: 'Name and your phone number', p: 19 },
    { id: 'bag', name: 'Travel bag', note: 'Soft carrier with a window', p: 29 }
  ];
  const BASE = 249;

  const st = { step: 0, path: 'photos', name: 'Biscuit', breed: 'beagle', coat: 'tri', size: 'M', ears: 50, energy: 40, chat: 35, cuddle: 70, extras: new Set(['dock']) };
  const cart = [];

  /* menu */
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }));

  /* hero video, if present */
  const v = $('#heroVideo');
  v.src = 'img/hero.mp4';
  v.addEventListener('canplay', () => { v.classList.add('ready'); v.play().catch(() => {}); });
  v.addEventListener('error', () => v.remove());

  /* breed cards and chips */
  const breed = () => BREEDS.find(b => b.id === st.breed);
  $('#breedCards').innerHTML = BREEDS.map(b => `
    <button type="button" class="card" data-breed="${b.id}">
      <div class="ph${b.img ? '' : ' empty'}">${b.img ? `<img src="${b.img}" alt="${b.name} companion" loading="lazy" onerror="this.parentNode.classList.add('empty');this.parentNode.textContent='Made from your photos'">` : 'Made from your photos'}</div>
      <b>${b.name}</b><span>${b.note}</span><span>From ${money(BASE)}</span>
    </button>`).join('');
  $('#breedChips').innerHTML = BREEDS.map(b => `<button type="button" data-chip="${b.id}">${b.name}</button>`).join('');
  $$('[data-breed]').forEach(el => el.addEventListener('click', () => {
    st.breed = el.dataset.breed; setPath('breed'); go(0);
    $('#build').scrollIntoView({ behavior: 'smooth' });
  }));
  $$('[data-chip]').forEach(el => el.addEventListener('click', () => { st.breed = el.dataset.chip; render(); }));

  /* look */
  $('#coats').innerHTML = COATS.map(c => `<button type="button" data-coat="${c.id}" style="background:${c.c}" aria-label="${c.name}" title="${c.name}"></button>`).join('');
  $$('[data-coat]').forEach(el => el.addEventListener('click', () => { st.coat = el.dataset.coat; render(); }));
  $('#sizes').innerHTML = SIZES.map(s => `<button type="button" data-size="${s.id}">${s.label}</button>`).join('');
  $$('[data-size]').forEach(el => el.addEventListener('click', () => { st.size = el.dataset.size; render(); }));

  /* extras */
  $('#extras').innerHTML = EXTRAS.map(x => `
    <label class="extra"><input type="checkbox" data-extra="${x.id}" ${st.extras.has(x.id) ? 'checked' : ''} ${x.fixed ? 'disabled' : ''}>
    <span>${x.name}<small>${x.note}</small></span><b>${x.p ? '+' + money(x.p) : 'Included'}</b></label>`).join('');
  $$('[data-extra]').forEach(el => el.addEventListener('change', () => { el.checked ? st.extras.add(el.dataset.extra) : st.extras.delete(el.dataset.extra); render(); }));

  /* path tabs */
  function setPath(p) {
    st.path = p;
    $$('[data-path]').forEach(b => { const on = b.dataset.path === p; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $$('[data-pathpanel]').forEach(x => x.classList.toggle('on', x.dataset.pathpanel === p));
    render();
  }
  $$('[data-path]').forEach(b => b.addEventListener('click', () => setPath(b.dataset.path)));

  /* name and sliders */
  $('#nameInput').addEventListener('input', e => { st.name = e.target.value.trim() || 'Your pet'; render(); });
  ['ears', 'energy', 'chat', 'cuddle'].forEach(id => $('#' + id).addEventListener('input', e => { st[id] = +e.target.value; render(); }));

  /* the companion's voice */
  function line() {
    const { energy: e, chat: c, cuddle: k } = st;
    if (c < 15) return '(wags once and settles back on the dock)';
    if (e > 70 && c > 60) return 'Ball? Is that the ball? Ball!';
    if (e > 70) return 'Walk? Now is good. Now is great.';
    if (k > 75 && c > 40) return 'Can I sit on your lap while you work?';
    if (k < 30) return "I'll be on the dock if you need me.";
    if (c > 75) return "You're late. I counted. Tell me everything.";
    return "You're home. Walk at 7, like always?";
  }

  /* steps */
  function go(n) {
    st.step = Math.max(0, Math.min(4, n));
    $$('[data-panel]').forEach(p => p.classList.toggle('on', +p.dataset.panel === st.step));
    $$('[data-step]').forEach(b => { const i = +b.dataset.step; b.classList.toggle('on', i === st.step); b.classList.toggle('done', i < st.step); });
    $('#prevStep').style.visibility = st.step ? 'visible' : 'hidden';
    $('#nextStep').style.display = st.step === 4 ? 'none' : '';
    render();
  }
  $$('[data-step]').forEach(b => b.addEventListener('click', () => go(+b.dataset.step)));
  $('#prevStep').addEventListener('click', () => go(st.step - 1));
  $('#nextStep').addEventListener('click', () => go(st.step + 1));

  function price() {
    const s = SIZES.find(x => x.id === st.size).d;
    const ex = EXTRAS.filter(x => st.extras.has(x.id)).reduce((a, x) => a + x.p, 0);
    return BASE + s + ex;
  }

  function render() {
    const b = breed(), coat = COATS.find(c => c.id === st.coat), size = SIZES.find(s => s.id === st.size);
    $$('[data-chip]').forEach(x => x.classList.toggle('on', x.dataset.chip === st.breed));
    $$('[data-coat]').forEach(x => x.classList.toggle('on', x.dataset.coat === st.coat));
    $$('[data-size]').forEach(x => x.classList.toggle('on', x.dataset.size === st.size));
    $('#earsOut').textContent = st.ears < 34 ? 'Folded' : st.ears < 67 ? 'Semi-folded' : 'Upright';
    ['energy', 'chat', 'cuddle'].forEach(k => { $('#' + k + 'Out').textContent = (st[k] / 100).toFixed(2); });
    const img = $('#previewImg');
    const src = b.img || 'img/companion-cut.webp';
    if (img.getAttribute('src') !== src) img.src = src;
    img.style.transform = `scale(${st.size === 'S' ? 0.84 : st.size === 'L' ? 1.08 : 1})`;
    $('#stage').style.background = `color-mix(in srgb, ${coat.c} 14%, #2F3236)`;
    $('#previewLine').textContent = line();
    $('#pName').textContent = st.name;
    $('#pBreed').textContent = st.path === 'photos' ? 'From photos' : b.name;
    $('#pCoat').textContent = coat.name;
    $('#pSize').textContent = size.label;
    const clean = s => s.toUpperCase().replace(/[^A-Z]+/g, '<');
    $('#pMrz').textContent = ('STAY<<' + clean(st.name) + '<<' + clean(st.path === 'photos' ? 'custom' : b.name) + '<<<<<<<<<<<<').slice(0, 38);
    $('#adoptName').textContent = st.name;
    const p = price();
    $('#livePrice').textContent = money(p);
    $('#total').textContent = money(p);
    const rows = [
      ['Starting point', st.path === 'photos' ? 'Your photos' : b.name],
      ['Coat', coat.name], ['Ears', $('#earsOut').textContent], ['Size', size.label],
      ['Character', `energy ${(st.energy / 100).toFixed(2)}, chat ${(st.chat / 100).toFixed(2)}, closeness ${(st.cuddle / 100).toFixed(2)}`],
      ...EXTRAS.filter(x => st.extras.has(x.id)).map(x => [x.name, x.p ? money(x.p) : 'Included'])
    ];
    $('#summary').innerHTML = rows.map(r => `<li><span>${r[0]}</span><span>${r[1]}</span></li>`).join('');
  }

  /* cart */
  const drawer = $('#drawer'), modal = $('#checkout');
  const openCart = () => { renderCart(); drawer.classList.add('open'); drawer.setAttribute('aria-hidden', false); };
  const closeCart = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', true); };
  function renderCart() {
    $('#cartCount').textContent = cart.length;
    $('#cartItems').innerHTML = cart.length ? cart.map((it, i) => `
      <li><img src="${it.img}" alt=""><div><b>${it.name}</b><small>${it.desc}</small><button type="button" class="rm" data-rm="${i}">Remove</button></div><b>${money(it.price)}</b></li>`).join('')
      : '<li class="empty-cart">Your cart is empty. Build a companion first.</li>';
    $$('[data-rm]').forEach(b => b.addEventListener('click', () => { cart.splice(+b.dataset.rm, 1); renderCart(); }));
    const t = cart.reduce((a, x) => a + x.price, 0);
    $('#cartTotal').textContent = money(t);
    $('#payTotal').textContent = money(t);
    $('#toCheckout').disabled = !cart.length;
  }
  $('#addToCart').addEventListener('click', () => {
    const b = breed(), coat = COATS.find(c => c.id === st.coat);
    cart.push({ name: st.name, img: b.img || 'img/companion-cut.webp', desc: `${st.path === 'photos' ? 'From your photos' : b.name}, ${coat.name}, ${st.size}`, price: price() });
    openCart();
  });
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  drawer.addEventListener('click', e => { if (e.target === drawer) closeCart(); });

  /* checkout */
  const co = n => $$('[data-co]').forEach(s => s.classList.toggle('on', +s.dataset.co === n));
  $('#toCheckout').addEventListener('click', () => { if (!cart.length) return; closeCart(); co(0); modal.classList.add('open'); modal.setAttribute('aria-hidden', false); });
  const closeCo = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', true); };
  $('#closeCheckout').addEventListener('click', closeCo);
  $$('form.co-step').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const n = +f.dataset.co + 1;
    if (n === 2) { $('#doneName').textContent = cart[0] ? cart[0].name : st.name; cart.length = 0; renderCart(); }
    co(n);
  }));
  $('#doneBtn').addEventListener('click', closeCo);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeCo(); } });

  setPath('photos'); go(0); renderCart();
})();
