(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

  const BREEDS = [
    { id: 'shepherd', pet: 'Rex', ar: 0.713, face: 'L', t: [70, 40, 50, 60], kind: 'dog', name: 'German Shepherd', h: 35, say: 'Ready when you are.', note: 'Black and tan, tall ears', img: 'img/shepherd-cut.webp' },
    { id: 'zhuk', pet: 'Zhuk', ar: 0.713, face: 'L', t: [55, 35, 80, 60], kind: 'dog', name: 'Mixed breed', h: 33, say: 'I heard your steps.', note: 'Black, upright ears, silver muzzle', img: 'img/zhuk-cut.webp' },
    { id: 'labrador', pet: 'Honey', ar: 0.856, face: 'L', t: [80, 60, 85, 95], kind: 'dog', name: 'Labrador', h: 31, say: 'Is that a stick?', note: 'Yellow, otter tail', img: 'img/labrador-cut.webp' },
    { id: 'pitbull', pet: 'Princess', ar: 0.732, face: 'L', t: [60, 40, 90, 100], kind: 'dog', name: 'Pit bull', h: 30, say: 'What are you eating?', note: 'Black, white chest patch', img: 'img/princess-cut.webp' },
    { id: 'beagle', pet: 'Biscuit', ar: 0.709, face: 'L', t: [75, 85, 60, 90], kind: 'dog', name: 'Beagle', h: 27, say: 'I smell toast.', note: 'Tricolour, floppy ears', img: 'img/companion-cut.webp' },
    { id: 'corgi', pet: 'Waffles', ar: 0.666, face: 'L', t: [80, 70, 55, 85], kind: 'dog', name: 'Corgi', h: 25, say: 'Ball? Ball.', note: 'Red and white, upright ears', img: 'img/corgi-cut.webp' },
    { id: 'frenchie', pet: 'Coco', ar: 0.643, face: 'L', t: [35, 50, 90, 80], kind: 'dog', name: 'French bulldog', h: 24, say: 'Sofa. Now.', note: 'Fawn, bat ears', img: 'img/frenchie-cut.webp' },
    { id: 'dachshund', pet: 'Frankie', ar: 0.852, face: 'L', t: [50, 60, 80, 85], kind: 'dog', name: 'Dachshund', h: 21, say: 'Blanket, please.', note: 'Black and tan, long body', img: 'img/dachshund-cut.webp' },
    { id: 'yorkie', pet: 'Bella', ar: 0.762, face: 'R', t: [70, 80, 70, 55], kind: 'dog', name: 'Yorkie', h: 16, say: 'Carry me.', note: 'Steel and tan, silky coat', img: 'img/yorkie-cut.webp' },
    { id: 'mainecoon', pet: 'Leo', ar: 0.768, face: 'R', t: [40, 50, 80, 60], kind: 'cat', name: 'Maine Coon', h: 32, say: 'I am the rug now.', note: 'Brown tabby, ear tufts', img: 'img/mainecoon-cut.webp' },
    { id: 'ginger', pet: 'Yasha', ar: 0.779, face: 'L', t: [30, 30, 70, 75], kind: 'cat', name: 'Ginger cat', h: 26, say: 'Not now.', note: 'Ginger and white, freckled nose', img: 'img/yasha-cut.webp' },
    { id: 'british', pet: 'Olive', ar: 0.759, face: 'R', t: [20, 20, 50, 70], kind: 'cat', name: 'British Shorthair', h: 26, say: 'Dinner was at six.', note: 'Blue grey, copper eyes', img: 'img/british-cut.webp' },
    { id: 'tabby', pet: 'Pepper', ar: 0.719, face: 'L', t: [50, 40, 60, 60], kind: 'cat', name: 'Tabby cat', h: 24, say: 'Window, please.', note: 'Grey tabby, green eyes', img: 'img/tabby-cut.webp' },
    { id: 'siamese', pet: 'Miso', ar: 0.763, face: 'R', t: [60, 95, 70, 50], kind: 'cat', name: 'Siamese', h: 25, say: 'We need to talk.', note: 'Seal point, blue eyes', img: 'img/siamese-cut.webp' },
    { id: 'sphynx', pet: 'Ramses', ar: 0.58, face: 'R', t: [55, 60, 95, 65], kind: 'cat', name: 'Sphynx', h: 23, say: 'Warm lap, please.', note: 'Hairless, wrinkled, big ears', img: 'img/sphynx-cut.webp' }
  ];
  const COATS = [
    { id: 'photo', name: 'As in photos', c: 'conic-gradient(#1E1F21 0 25%, #C97A3D 0 50%, #EDE6DA 0 75%, #8E8E8E 0)' },
    { id: 'black', lt: [16, 9], name: 'Black', c: '#1E1F21', g: ['#060607', '#141518', '#2E2F34', '#5C5E64'] },
    { id: 'chocolate', lt: [28, 10], name: 'Chocolate', c: '#5A3524', g: ['#1C0F0A', '#4A2A1C', '#7A4E36', '#B08568'] },
    { id: 'red', lt: [42, 13], name: 'Red', c: '#B4572A', g: ['#3A1506', '#86401C', '#C36B35', '#E8A574'] },
    { id: 'fawn', lt: [58, 13], name: 'Fawn', c: '#C49A6C', g: ['#4A3220', '#97704A', '#CFA67A', '#F0D8B6'] },
    { id: 'cream', lt: [74, 12], name: 'Cream', c: '#E3D2B4', g: ['#3E3022', '#8C7052', '#CDB28A', '#F3E4C8'] },
    { id: 'blue', lt: [48, 10], name: 'Blue grey', c: '#6F7883', g: ['#22262C', '#4D5560', '#7D8792', '#C3CAD2'] },
    { id: 'ginger', lt: [52, 13], name: 'Ginger', c: '#C97A3E', g: ['#3E1A08', '#8E4A20', '#C77A3E', '#EDB98A'] },
    { id: 'white', lt: [86, 9], name: 'White', c: '#EDE9E2', g: ['#5E5A55', '#A8A39B', '#DCD7CE', '#FBFAF7'] }
  ];
  const EYES = [
    { id: 'photo', name: 'As in photos', c: 'conic-gradient(#6B3A1A 0 50%, #4F9AD8 0)' },
    { id: 'amber', name: 'Amber', c: '#C8781E', g: ['#2A1405', '#7A4210', '#C8781E', '#F2B45A'] },
    { id: 'brown', name: 'Dark brown', c: '#5A3018', g: ['#140904', '#3A1E0E', '#6B3A1A', '#A0663A'] },
    { id: 'hazel', name: 'Hazel', c: '#8A7A2E', g: ['#1E1A08', '#5A4E1C', '#8A7A2E', '#C8B868'] },
    { id: 'green', name: 'Green', c: '#7FA03A', g: ['#16200A', '#46601E', '#7FA03A', '#C4DC7E'] },
    { id: 'blue', name: 'Blue', c: '#4F9AD8', g: ['#0C1C2C', '#24588A', '#4F9AD8', '#A6D4F6'] }
  ];
  const NOSES = [
    { id: 'photo', name: 'As in photos', c: 'conic-gradient(#1A1A1C 0 50%, #D88E8E 0)' },
    { id: 'black', name: 'Black', c: '#1A1A1C', g: ['#050505', '#141416', '#2A2A2E', '#5A5A60'] },
    { id: 'liver', name: 'Liver', c: '#6E3B2A', g: ['#1E0E08', '#4A2418', '#6E3B2A', '#A26A54'] },
    { id: 'pink', name: 'Pink', c: '#D88E8E', g: ['#5A2E2E', '#A65E5E', '#D88E8E', '#F4C6C2'] }
  ];
  /* where eyes, nose and ears sit in each cut-out: [x, y, r] in source pixels */
  const LM = {
    'img/princess-cut.webp': { e: [[145, 186, 24], [328, 206, 24]], n: [193, 289, 45, 36], np: [[159,258],[186,253],[215,256],[233,269],[238,290],[226,308],[202,323],[182,326],[161,314],[149,296],[148,276]], ears: [[90, 90, 85, 175, 75], [470, 120, 95, 395, 80]], white: 1 },
    'img/shepherd-cut.webp': { e: [[113, 228, 13], [207, 238, 15]], n: [106, 307, 30, 24], np: [[86,287],[103,283],[120,285],[132,294],[136,306],[131,319],[117,329],[100,331],[86,325],[78,312],[76,298]], ears: [[125, 100, 60, 125, 160], [300, 110, 70, 290, 180]] },
    'img/labrador-cut.webp': { e: [[127, 135, 16], [278, 143, 17]], n: [162, 222, 39, 33], np: [[136,192],[159,189],[182,191],[199,204],[201,221],[192,236],[171,247],[159,255],[148,247],[129,234],[123,217],[125,202]], ears: [[55, 150, 85, 95, 80], [410, 160, 90, 360, 85]] },
    'img/companion-cut.webp': { e: [[160, 185, 29], [375, 222, 33]], n: [219, 310, 51, 44], np: [[185,272],[220,266],[250,271],[268,288],[271,310],[262,332],[238,350],[218,354],[195,345],[172,328],[168,302],[172,282]], ears: [[65, 240, 130, 110, 110], [535, 260, 160, 450, 100]], white: 1 },
    'img/corgi-cut.webp': { e: [[130, 262, 23], [292, 278, 30]], n: [165, 358, 41, 35], np: [[138,327],[164,323],[190,326],[204,339],[206,357],[200,375],[180,389],[164,394],[148,387],[130,373],[124,353],[127,335]], ears: [[85, 110, 100, 130, 200], [430, 140, 110, 370, 220]], white: [100, 0.42] },
    'img/frenchie-cut.webp': { e: [[88, 252, 16], [235, 268, 20]], n: [127, 292, 27, 20], np: [[110,274],[126,272],[143,275],[154,284],[154,296],[146,306],[130,312],[114,311],[102,302],[100,288],[102,280]], ears: [[110, 120, 95, 130, 200], [370, 160, 110, 300, 230]] },
    'img/dachshund-cut.webp': { e: [[176, 175, 28], [369, 200, 30]], n: [222, 306, 48, 41], np: [[191,271],[220,265],[250,269],[266,284],[271,303],[262,322],[241,339],[216,347],[195,339],[178,320],[174,297],[179,280]], ears: [[85, 210, 150, 140, 80], [540, 240, 170, 460, 90]] },
    'img/yorkie-cut.webp': { e: [[420, 255, 18], [558, 243, 16]], n: [531, 320, 31, 23], np: [[512,300],[533,297],[552,300],[562,310],[560,326],[550,339],[532,344],[515,339],[502,327],[500,314],[504,304]], ears: [[290, 120, 75, 320, 190], [585, 105, 70, 560, 170]] },
    'img/mainecoon-cut.webp': { e: [[461, 212, 17], [554, 210, 17]], n: [519, 264, 15, 11], np: [[504,256],[510,253],[528,253],[535,256],[533,262],[527,266],[524,274],[520,276],[517,274],[513,266],[506,262]], ears: [[400, 110, 75, 420, 170], [600, 100, 70, 585, 165]] },
    'img/yasha-cut.webp': { e: [[122, 225, 23], [253, 231, 25]], n: [171, 304, 23, 18], np: [[149,291],[156,286],[171,287],[186,288],[195,294],[192,301],[184,305],[178,317],[171,323],[165,318],[161,305],[151,300]], ears: [[87, 94, 83, 122, 150], [342, 109, 81, 308, 161]], white: [100, 0.42] },
    'img/zhuk-cut.webp': { e: [[115, 220, 11], [215, 224, 14]], n: [102, 292, 28, 24], np: [[76,279],[86,270],[102,268],[120,273],[130,282],[129,295],[117,304],[109,313],[99,316],[89,310],[78,300],[74,290]], ears: [[131, 92, 89, 154, 157], [303, 113, 99, 277, 188]] },
    'img/british-cut.webp': { e: [[194, 197, 22], [323, 197, 24]], n: [237, 245, 18, 14], np: [[219,234],[225,231],[249,231],[256,235],[254,240],[247,244],[242,255],[236,259],[231,255],[227,245],[220,240]], ears: [[175, 80, 55, 195, 120], [440, 90, 58, 415, 130]] },
    'img/tabby-cut.webp': { e: [[97, 255, 30], [268, 265, 32]], n: [158, 342, 28, 21], np: [[130,326],[137,321],[176,322],[186,329],[184,340],[174,346],[168,359],[158,364],[149,359],[144,346],[132,338]], ears: [[70, 90, 80, 110, 160], [380, 110, 90, 340, 190]] },
    'img/siamese-cut.webp': { e: [[513, 205, 18], [611, 198, 16]], n: [590, 251, 17, 11], np: [[573,243],[578,240],[602,240],[607,243],[605,248],[598,250],[594,259],[589,262],[585,259],[583,250],[574,248]], ears: [[420, 120, 80, 450, 190], [615, 100, 70, 600, 170]] },
    'img/sphynx-cut.webp': { e: [[322, 255, 26], [438, 240, 18]], n: [405, 310, 19, 11], np: [[386,306],[398,300],[421,299],[424,306],[419,316],[410,319],[408,322],[402,317],[392,312]], ears: [[205, 150, 95, 250, 230], [440, 110, 90, 420, 200]] }
  };
  const SIZES = [
    { id: 'S', label: 'S, 20 cm', d: -100 },
    { id: 'M', label: 'M, 28 cm', d: 0 },
    { id: 'L', label: 'L, 36 cm', d: 150 }
  ];
  const EXTRAS = [
    { id: 'dock', name: 'Charging dock', note: 'Felt bed with a light ring', p: 0, fixed: true },
    { id: 'brush', name: 'Grooming brush', note: 'Soft bristles, keeps the coat fluffy', p: 19 },
    { id: 'voice', name: 'Your pet’s voice', note: 'Barks and sighs from your videos', p: 49 },
    { id: 'coat', name: 'Spare coat', note: 'Same markings, fitted by us', p: 89 },
    { id: 'tag', name: 'Engraved tag', note: 'Your pet’s name and your phone number', p: 24 },
    { id: 'bag', name: 'Travel bag', note: 'Soft carrier with a window', p: 59 }
  ];
  const PLANS = { basic: { name: 'Basic', p: 'free for a year', monthly: 0 }, care: { name: 'Care', p: '$9 a month', monthly: 9 }, forever: { name: 'Forever', p: '$19 a month', monthly: 19 } };
  const BASE = 649;

  const st = { step: 0, path: 'photos', name: 'Princess', breed: 'pitbull', coat: 'photo', eye: 'photo', nose: 'photo', size: 'M', ears: 0, energy: 40, chat: 35, cuddle: 70, appetite: 100, plan: 'basic', extras: new Set(['dock']) };
  const cart = [];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = () => reduceMotion.matches ? 'instant' : 'smooth';
  const plain = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const originalLook = () => st.path === 'photos' ? 'As in photos' : 'Breed default';
  const lookLabel = item => item.id === 'photo' ? originalLook() : item.name;

  /* menu */
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  const setMenu = open => {
    for (const el of $$('main, .cta-band, .foot, .skip-link, .top .logo, #cartBtn, #resume')) el.inert = open;
    if (open) requestAnimationFrame(() => { if (nav.classList.contains('open')) $('a', nav).focus({ preventScroll:true }); });
    nav.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('#nav a, #nav button').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  matchMedia('(min-width:961px)').addEventListener('change', e => { if (e.matches && nav.classList.contains('open')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !nav.classList.contains('open')) return;
    const first = $('a', nav), last = $('button', nav);
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); menuBtn.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); menuBtn.focus(); }
    else if (document.activeElement === menuBtn) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
  });

  // Keep the builder one click away once the first call to action leaves view.
  const resume = $('#resume');
  const chapters = $$('#nav > a').map(link => [link, $(link.hash)]);
  const updateResume = () => {
    const hero = $('#home').getBoundingClientRect(), builder = $('.builder').getBoundingClientRect();
    resume.hidden = hero.bottom > 95 || (builder.top < innerHeight && builder.bottom > 80);
    const at = Math.min(230, innerHeight * .32);
    for (const [link, section] of chapters) {
      const {top, bottom} = section.getBoundingClientRect();
      if (top <= at && bottom > at) {
        if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current','location');
      } else link.removeAttribute('aria-current');
    }
  };
  addEventListener('scroll', updateResume, {passive:true});
  addEventListener('resize', updateResume);
  updateResume();

  /* Keep the opening still for reduced motion. Otherwise play a brief moment once. */
  (() => {
    const film = $('#heroVideo');
    let visible = false, finished = false;
    const play = () => {
      if (finished || !visible || reduceMotion.matches || document.hidden) return film.pause();
      if (!film.getAttribute('src')) film.src = 'img/princess-hero.mp4';
      film.play().catch(() => {});
    };
    film.addEventListener('playing', () => film.classList.add('ready'));
    film.addEventListener('error', () => film.classList.remove('ready'));
    film.addEventListener('timeupdate', () => {
      if (film.currentTime >= 4.55) { finished = true; film.pause(); }
    });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; play(); }).observe(film);
    document.addEventListener('visibilitychange', play);
    reduceMotion.addEventListener('change', play);
  })();

  function setupFilm(film, toggle, hero = false) {
    let visible = false, paused = reduceMotion.matches;
    const sync = () => {
      if (hero) $('#home').classList.toggle('paused', paused);
      toggle.setAttribute('aria-label', (paused ? 'Play' : 'Pause') + (hero ? ' film' : ' workshop film'));
      $('path', toggle).setAttribute('d', paused ? 'M5 3l12 7L5 17z' : 'M5 3h3v14H5zm7 0h3v14h-3z');
      if (paused || !visible || document.hidden) return film.pause();
      if (hero && !film.getAttribute('src')) film.src = 'img/princess-hero.mp4';
      film.play().catch(() => { if (visible && !document.hidden && !paused) { paused = true; sync(); } });
    };
    film.addEventListener('playing', () => film.classList.add('ready'));
    film.addEventListener('error', () => { toggle.hidden = true; film.classList.remove('ready'); });
    toggle.hidden = false;
    toggle.addEventListener('click', () => { paused = !paused; sync(); });
    document.addEventListener('visibilitychange', sync);
    reduceMotion.addEventListener('change', () => { paused = reduceMotion.matches; sync(); });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(film);
  }
  setupFilm($('#ctaFilm'), $('#workshopToggle'));

  /* Play the photo match once as the existing comparison enters the viewport. */
  (() => {
    const reads = $('.reads'), replay = $('.replay-match');
    const animate = () => {
      if (reduceMotion.matches) return;
      reads.classList.remove('matching');
      void reads.offsetWidth;
      reads.classList.add('matching');
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      animate();
    }, { threshold: 0.32 });
    observer.observe(reads);
    replay.hidden = reduceMotion.matches;
    replay.addEventListener('click', animate);
    reduceMotion.addEventListener('change', () => { replay.hidden = reduceMotion.matches; });
  })();

  /* breed cards and chips */
  const breed = () => BREEDS.find(b => b.id === st.breed);
  let kind = 'dog', picked = null;
  const lineup = $('.lineup');
  /* the size closest to the real animal; every breed is still made in all three */
  const fit = b => b.h >= 31 ? 'L' : b.h >= 22 ? 'M' : 'S';
  const layoutLineup = () => {
    const pals = $$('#breedCards .pal');
    if (!pals.length) return;
    const ids = pals.map(p => p.dataset.breed);
    const sel = ids.indexOf(picked);
    const items = ids.map(id => BREEDS.find(x => x.id === id));
    const gap = 18, minW = 92, big = 1.45;
    const cs = getComputedStyle(lineup);
    const W = lineup.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 56;
    const units = items.map((b, i) => b.h / 40 / 0.93 * (i === sel ? big : 1));
    const narrow = W < Math.max(700, items.length * (minW + gap) - gap);
    let U = narrow ? 175 : Math.min(330, (W - gap * (items.length - 1)) / units.reduce((t, u, i) => t + u * items[i].ar, 0));
    for (let k = 0; k < 4 && !narrow; k++) {
      const total = units.reduce((t, u, i) => t + Math.max(minW, u * U * items[i].ar), 0) + gap * (items.length - 1);
      if (total <= W) break;
      U *= W / total;
    }
    lineup.classList.toggle('fits', !narrow);
    pals.forEach((el, i) => {
      const b = items[i], hpx = Math.round(units[i] * U), wpx = Math.max(minW, Math.round(hpx * b.ar));
      const img = el.querySelector('img');
      img.style.height = hpx + 'px';
      el.style.flexBasis = wpx + 'px';
      const want = i < sel ? 'R' : i > sel ? 'L' : b.face;
      img.style.transform = want === b.face ? 'none' : 'scaleX(-1)';
      el.classList.toggle('big', i === sel);
    });
  };
  new ResizeObserver(layoutLineup).observe(lineup);
  const showPick = id => {
    picked = id;
    const b = BREEDS.find(x => x.id === id);
    $$('#breedCards .pal').forEach(el => el.setAttribute('aria-pressed', el.dataset.breed === id));
    $('#pkName').textContent = b.pet;
    { const sz = SIZES.find(x => x.id === fit(b)); $('#pkMeta').textContent = `${b.name} · ${b.note}. Suggested size ${sz.label} · ${money(BASE + sz.d)}`; }
    $('#pkSay').textContent = b.say;
    $('#pkTraits').innerHTML = [['Energy', b.t[0]], ['Chattiness', b.t[1]], ['Closeness', b.t[2]], ['Appetite', b.t[3]]].map(([l, v]) => `<div><dt>${l}</dt><dd><i style="width:${v}%"></i></dd></div>`).join('');
    $('#pkBuild').textContent = `Start with ${b.pet}`;
    const ids = $$('#breedCards .pal').map(p => p.dataset.breed);
    $('.side-arrow.prev').disabled = ids.indexOf(id) <= 0; $('.side-arrow.next').disabled = ids.indexOf(id) >= ids.length - 1;
    layoutLineup();
    requestAnimationFrame(() => {
      if (lineup.classList.contains('fits')) return;
      const el = $(`#breedCards .pal[data-breed="${id}"]`);
      if (el) lineup.scrollTo({ left: el.offsetLeft - (lineup.clientWidth - el.offsetWidth) / 2, behavior: smooth() });
    });
  };
  const drawLineup = (selection = null) => {
    const ORDER = { cat: ['mainecoon', 'british', 'ginger', 'siamese', 'tabby', 'sphynx'] };
    const list = BREEDS.filter(b => b.kind === kind && !b.soon).sort((x, y) => ORDER[kind] ? ORDER[kind].indexOf(x.id) - ORDER[kind].indexOf(y.id) : y.h - x.h);
    $('#breedCards').innerHTML = list.map(b => `
    <button type="button" class="pal" data-breed="${b.id}" aria-pressed="false">
      <img src="${b.img}" alt="" loading="lazy">
      <span class="tag"><b class="hand">${b.name}</b><small>Best in ${fit(b)}</small></span>
    </button>`).join('');
    $$('#breedCards .pal').forEach(el => el.addEventListener('click', () => { showPick(el.dataset.breed); usePick(); }));
    $$('[data-kind]').forEach(t => t.setAttribute('aria-pressed', t.dataset.kind === kind));
    const first = selection || { dog: 'pitbull', cat: 'ginger' }[kind];
    showPick(list.some(b => b.id === first) ? first : list[0].id);
  };
  /* a breed chosen here becomes the starting point everywhere: price, builder, summary */
  const usePick = () => {
    const b = BREEDS.find(x => x.id === picked);
    if (st.path === 'breed' && st.breed === b.id) return;
    startFrom(b);
    bkind = b.kind; drawChips(false); setPath('breed', true);
  };
  $('#pkBuild').addEventListener('click', () => {
    usePick(); go(0);
  });
  $$('[data-kind]').forEach(t => t.addEventListener('click', () => {
    if (kind === t.dataset.kind) return;
    kind = t.dataset.kind; drawLineup(); usePick();
  }));
  const stepBreed = d => {
    const ids = $$('#breedCards .pal').map(p => p.dataset.breed);
    const i = Math.max(0, Math.min(ids.length - 1, ids.indexOf(picked) + d));
    showPick(ids[i]); usePick();

  };
  $$('[data-step-breed]').forEach(t => t.addEventListener('click', () => stepBreed(+t.dataset.stepBreed)));
  lineup.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    stepBreed(e.key === 'ArrowRight' ? 1 : -1);
    $('#breedCards [aria-pressed="true"]').focus({ preventScroll: true });
  });
  drawLineup();
  let bkind = 'dog';
  const drawChips = (re = true) => {
    $('#breedChips').innerHTML = BREEDS.filter(b => !b.soon && b.kind === bkind).sort((x, y) => y.h - x.h).map(b => `
      <button type="button" data-chip="${b.id}"><span class="bimg"><img src="${b.img}" alt="" loading="lazy"></span><b>${b.name}</b><small>Best in ${fit(b)} · ${b.note}</small></button>`).join('');
    $$('[data-chip]').forEach(el => el.addEventListener('click', () => { const x = BREEDS.find(q => q.id === el.dataset.chip); if (x.id !== st.breed) startFrom(x); render(); }));
    $$('[data-bkind]').forEach(t => t.setAttribute('aria-pressed', t.dataset.bkind === bkind));
    if (re) render();
  };
  $$('[data-bkind]').forEach(t => t.addEventListener('click', () => { if (bkind === t.dataset.bkind) return;
    bkind = t.dataset.bkind;
    startFrom(BREEDS.find(b => b.id === (bkind === 'cat' ? 'ginger' : 'pitbull')));
    drawChips(); }));
  drawChips(false);

  $$('[data-rev]').forEach(b => b.addEventListener('click', () => { const t = $('.rev-track'); t.scrollBy({ left: Number(b.dataset.rev) * (t.querySelector('.rev').offsetWidth + 16), behavior: smooth() }); }));

  /* talk to Princess */
  const SAY = {
    home: ['I\'m home!', 'You\'re back! Did you bring snacks? I can smell the bag.'],
    rough: ['Rough day', 'Come here. We can just sit for a bit. No talking needed.'],
    food: ['Dinner?', 'Yes. Now. I\'ll be by the bowl, looking tragic.'],
    new: ['What\'s new?', 'I learned a new word today: cheese. Want to hear me say it?']
  };
  const chat = $('#chatLog');
  const add = (cls, html) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; chat.appendChild(d); chat.scrollTo({ top: chat.scrollHeight, behavior: smooth() }); return d; };
  const WAVE = $('#chatLog .wave') ? $('#chatLog .wave').outerHTML : '';
  const REPLIES = [
    [/walk|outside|park|leash|прогул/i, 'Walk? Only if we pass the bakery.', 1],
    [/food|eat|treat|dinner|lunch|hungry|snack|cheese|їсти|корм|їжа/i, 'What are you eating? I need some too. Just one bite.', 1],
    [/love|miss|cute|good girl|люблю|сумую/i, 'I missed you too. I counted: 9 hours and 12 minutes.', 1],
    [/sad|tired|bad|rough|stress|сумно|втом/i, 'Come here. We can just sit for a bit. No talking needed.', 0],
    [/home|back|arriv|вдома/i, 'You\'re back! Did you bring snacks? I can smell the bag.', 0],
    [/name|who are you|хто ти/i, 'I\'m Princess. Well, the Stay one. Same ears, though.', 1],
    [/sleep|night|bed|ніч|спати/i, 'Night. I\'ll be on the dock, warm, if you wake up.', 0],
    [/new|learn|today/i, 'I learned a new word today: cheese. Want to hear me say it?', 1],
    [/^(hi|hello|hey|привіт|хай)\b/i, 'Hi! Your voice sounds happy today.', 0]
  ];
  const ASK = [
    [/weather|rain|umbrella|cold|погод/i, 'Rain from 5. Take the umbrella. I\'ll wait by the door.', 0],
    [/recipe|cook|dinner idea|what.*(make|cook)|рецепт/i, 'Chicken and rice, 25 minutes. You have both. I\'ll supervise the chicken.', 0],
    [/timer|minutes|таймер/i, 'Ten minutes, started. I\'ll bark when it\'s done.', 0],
    [/remind|appointment|calendar|vet|нагад/i, 'Vet, Friday at 4. I\'ll remind you on Thursday. Reluctantly.', 0]
  ];
  const DOG = [
    [/walk|outside|park|leash|прогул/i, 'Short excited barks, spinning on the dock', 1],
    [/food|eat|treat|dinner|lunch|hungry|snack|cheese|їсти|корм|їжа/i, 'One sharp bark. Then a long hopeful stare', 1],
    [/sad|tired|bad|rough|stress|сумно|втом/i, 'Soft whine, then a slow sigh', 1],
    [/home|back|arriv|вдома/i, 'Three happy barks, tail thumping', 1]
  ];
  let mode = 'talk';
  const MODES = {
    talk: { note: 'Weather, recipes, timers, reminders: anything you\'d ask a voice assistant, in her voice.', head: 'Talk mode, on the dock', chips: ['Weather?', 'Dinner idea', 'Timer, 10 min', 'Remind me'] },
    dog: { note: 'No words. She barks, whines and sighs like the real one, and sends you the sound.', head: 'Dog mode, on the dock', chips: ['I\'m home!', 'Rough day', 'Dinner?', 'Walk?'] }
  };
  const reply = text => mode === 'dog'
    ? (DOG.find(r => r[0].test(text)) || [null, 'Head tilt. A quiet huff', 1])
    : (ASK.concat(REPLIES).find(r => r[0].test(text)) || [null, 'I don\'t know that one yet. Ask me again tomorrow and I\'ll have learned it.', 0]);
  function setMode(m) {
    mode = m;
    $$('[data-mode]').forEach(b => b.setAttribute('aria-checked', b.dataset.mode === m));
    $('#modeNote').textContent = MODES[m].note; $('#chatMode').textContent = MODES[m].head;
    $('#quick').innerHTML = MODES[m].chips.map(c => `<button type="button">${c}</button>`).join('');
  }
  $$('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  $('#quick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) talk(b.textContent.trim()); });
  setMode('talk');
  // Voice buttons read the scripted reply only. The text is always available.
  let speaking = null;
  const stopSpeech = () => {
    if (!speaking) return;
    const current = speaking;
    speaking = null;
    current.button.setAttribute('aria-label', 'Play voice message');
    current.button.classList.remove('speaking');
    speechSynthesis.cancel();
  };
  if (!('speechSynthesis' in window)) {
    $('.voice .play').hidden = true;
  } else {
    chat.addEventListener('click', e => {
      const button = e.target.closest('.play');
      if (!button) return;
      const same = speaking?.button === button;
      stopSpeech();
      if (same) return;
      const phrase = new SpeechSynthesisUtterance($('.tr', button.parentElement).textContent);
      phrase.lang = 'en-US';
      const local = speechSynthesis.getVoices().find(v => v.localService && /^en[-_]/i.test(v.lang));
      if (local) phrase.voice = local;
      speaking = { button, phrase };
      button.classList.add('speaking');
      button.setAttribute('aria-label', 'Stop voice message');
      phrase.onend = phrase.onerror = event => {
        if (speaking?.phrase !== phrase) return;
        speaking = null;
        button.classList.remove('speaking');
        button.setAttribute('aria-label', 'Play voice message');
        if (event.type === 'error') {
          button.hidden = true;
          $('small', button.parentElement).textContent = 'Transcript';
        }
      };
      speechSynthesis.speak(phrase);
    });
    addEventListener('pagehide', stopSpeech);
  }
  function talk(me) {
    const [, her, hasSpeech] = reply(me);
    const voice = hasSpeech && mode === 'talk' && 'speechSynthesis' in window;
    $('.day-note') && $('.day-note').remove();
    add('me', plain(me));
    const t = add('her typing', '<i></i><i></i><i></i>');
    setTimeout(() => {
      t.className = 'msg her' + (voice ? ' voice' : '');
      t.innerHTML = voice ? `<button type="button" class="play" aria-label="Play voice message"><svg viewBox="0 0 12 12" width="10" height="10"><path d="M2 1l9 5-9 5z"/></svg></button>${WAVE}<small>0:0${Math.min(9, Math.max(1, Math.round(her.split(/\s+/).length / 2.7)))}</small><span class="tr">${her}</span>` : her;
      chat.scrollTo({ top: chat.scrollHeight, behavior: smooth() });
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900);
  }
  $('#compose').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#composeIn').value.trim();
    if (!v) return;
    $('#composeIn').value = '';
    talk(v);
  });
  /* she grows with you: six stages on a ruler */
  (() => {
    const G = [
      { when: 'Day 1', short: 'D1', title: 'Her name', text: 'Turns when you call her and answers simple questions', quote: "That's me. Princess.", num: '1', unit: 'voice', rows: [['Knows', 'Your voice'], ['Answers', 'Time, weather, timers'], ['Modes', 'Talk or Dog']] },
      { when: 'Week 1', short: 'W1', title: 'Your routine', text: 'Reminds you before you ask', quote: '7:00. Up we get. Your call is at 9.', num: '3', unit: 'reminders a day', rows: [['Morning', 'Wakes you at 7:00'], ['Before you leave', 'Keys, umbrella'], ['Evening', "Tomorrow's plan"]] },
      { when: 'Month 1', short: 'M1', title: 'Your words', text: 'Hears your tone and reads recipes aloud at your pace', quote: "Long day? I'll just sit here.", num: '300', unit: 'words', rows: [['Recipes', 'Step by step'], ['Shopping list', 'Adds what you say'], ['Your tone', 'Knows a long day']] },
      { when: 'Month 3', short: 'M3', title: 'Everyone at home', text: 'Knows who is asking and answers each of you', quote: 'Mira, your bus leaves in ten minutes.', num: '2', unit: 'people', rows: [['You', 'Calendar, reminders'], ['Mira', 'Homework timer, stories'], ['Guests', 'Asks who it is']] },
      { when: 'Month 6', short: 'M6', title: 'Tricks you teach', text: 'Your own commands, learned in about three tries', quote: 'Paw? Paw. Now a treat.', num: '3', unit: 'commands', rows: [['Paw', 'Gives a paw'], ['Movie night', 'Phone on silent'], ['Good night', 'Sets the alarm']] },
      { when: 'Year 1', short: 'Y1', title: 'A year together', text: 'Remembers what you did together and reminds you', quote: 'One year. You said my name 4,000 times.', num: '365', unit: 'days', rows: [['A year ago', 'Tells you the day'], ['Birthdays', 'A week ahead'], ['Walks', 'Every route']] }
    ];
    const ALT = ['sitting quietly on her glowing dock', 'doing a morning stretch on her dock', 'lying down with her chin on her paws', 'standing up, tail raised, greeting someone at the door', 'giving a paw', 'wearing a small gold crown under falling confetti'];
    const ruler = $('#growRuler'), img = $('#growImg');
    if (!ruler) return;
    let cur = -1;
    G.forEach((g, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `<span><span class="long">${g.when}</span><span class="short">${g.short}<span class="screen-only">, ${g.when}</span></span></span>`;
      b.addEventListener('click', () => show(i));
      ruler.appendChild(b);
      if (i !== 3) new Image().src = `img/grow-${i + 1}.webp`;
    });
    const btns = $$('button', ruler);
    function place() {
      const r = ruler.getBoundingClientRect(), b = btns[cur].getBoundingClientRect();
      const x = cur === 0 ? b.left + 4 : cur === G.length - 1 ? b.right - 7 : b.left + b.width / 2;
      if (r.width) ruler.style.setProperty('--p', Math.max(0, Math.min(1, (x - r.left) / r.width)));
    }
    addEventListener('resize', place);
    function show(i) {
      if (i === cur) return;
      const first = cur < 0;
      cur = i; const g = G[i];
      btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      place();
      $('#growWhen').textContent = g.when;
      $('#growTitle').textContent = g.title; $('#growText').textContent = g.text;
      $('#growNum').textContent = g.num; $('#growUnit').textContent = g.unit;
      $('#growRows').innerHTML = g.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
      const q = $('#growQuote'); q.textContent = g.quote;
      img.alt = 'Princess, the Stay companion, ' + ALT[i];
      if (!first) { q.classList.remove('say'); void q.offsetWidth; q.classList.add('say'); img.classList.add('swap'); setTimeout(() => { img.src = `img/grow-${i + 1}.webp`; img.classList.remove('swap'); }, 160); }
    }
    show(3);
  })();

  /* look */
  const sw = (list, key, el) => {
    $(el).innerHTML = list.map(c => `<button type="button" data-${key}="${c.id}" style="background:${c.c}" aria-label="${c.name}" title="${c.name}"></button>`).join('');
    $$(`[data-${key}]`).forEach(x => x.addEventListener('click', () => { st[key] = x.dataset[key]; render(); flash(key); }));
  };
  sw(COATS, 'coat', '#coats'); sw(EYES, 'eye', '#eyes'); sw(NOSES, 'nose', '#noses');
  $('#sizes').innerHTML = SIZES.map(s => `<button type="button" data-size="${s.id}">${s.label}</button>`).join('');
  $$('[data-size]').forEach(el => el.addEventListener('click', () => { st.size = el.dataset.size; sizeTouched = true; render(); flash('size'); }));

  /* extras */
  $('#extras').innerHTML = EXTRAS.map(x => `
    <label class="extra"><input type="checkbox" data-extra="${x.id}" ${st.extras.has(x.id) ? 'checked' : ''} ${x.fixed ? 'disabled' : ''}>
    <span>${x.name}<small>${x.note}</small></span><b>${x.p ? '+' + money(x.p) : 'Included'}</b></label>`).join('');
  $$('[data-extra]').forEach(el => el.addEventListener('change', () => { el.checked ? st.extras.add(el.dataset.extra) : st.extras.delete(el.dataset.extra); render(); }));

  /* care plan: the same choice in the builder and in the plans section */
  function setPlan(id) { st.plan = id; render(); }
  $$('[data-psize]').forEach(x => x.addEventListener('click', () => { st.size = x.dataset.psize; sizeTouched = true; render(); }));
  $$('[data-plan]').forEach(b => b.addEventListener('click', () => setPlan(b.dataset.plan)));
  $$('input[name="plan"]').forEach(r => r.addEventListener('change', () => setPlan(r.value)));

  /* path tabs */
  /* a new starting point is a step back: look and character start over, size, plan and a typed name stay */
  function resetLook() { st.coat = 'photo'; st.eye = 'photo'; st.nose = 'photo'; st.ears = 0; $('#ears').value = 0; lastTrait = null; }
  let sizeTouched = false;
  function startFrom(b) {
    st.breed = b.id; [st.energy, st.chat, st.cuddle, st.appetite] = b.t;
    if (!sizeTouched) st.size = fit(b);
    ['energy', 'chat', 'cuddle', 'appetite'].forEach(k => { $('#' + k).value = st[k]; });
    resetLook();
  }
  function setPath(p, keep) {
    if (p !== st.path && !keep) {
      resetLook();
      const t = p === 'photos' ? [40, 35, 70, 100] : BREEDS.find(x => x.id === st.breed).t;
      [st.energy, st.chat, st.cuddle, st.appetite] = t;
      ['energy', 'chat', 'cuddle', 'appetite'].forEach(k => { $('#' + k).value = st[k]; });
    }
    st.path = p;
    if (!sizeTouched) st.size = p === 'photos' ? 'M' : fit(breed());
    $$('[data-path]').forEach(b => { const on = b.dataset.path === p; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    $$('[data-pathpanel]').forEach(x => x.classList.toggle('on', x.dataset.pathpanel === p));
    render();
  }
  $$('[data-path]').forEach(b => b.addEventListener('click', () => setPath(b.dataset.path)));

  /* Keep segmented controls usable with the same keys as native options. */
  $$('[role="tablist"], [role="radiogroup"]').forEach(group => {
    const options = $$('button[role="tab"], button[role="radio"]', group);
    if (!options.length) return;
    group.addEventListener('keydown', event => {
      const buttons = options.filter(b => !b.hidden);
      const i = buttons.indexOf(event.target);
      if (i < 0) return;
      const keys = { ArrowLeft: i - 1, ArrowUp: i - 1, ArrowRight: i + 1, ArrowDown: i + 1, Home: 0, End: buttons.length - 1 };
      if (!(event.key in keys)) return;
      event.preventDefault();
      const next = buttons[(keys[event.key] + buttons.length) % buttons.length];
      next.click(); next.focus();
    });
  });

  /* name and sliders */
  let nameTouched = false;
  $('#nameInput').addEventListener('input', e => { nameTouched = !!e.target.value.trim(); st.name = e.target.value.trim() || 'Your pet'; render(); });
  let lastTrait = null;
  ['ears', 'energy', 'chat', 'cuddle', 'appetite'].forEach(id => $('#' + id).addEventListener('input', e => { st[id] = +e.target.value; if (id !== 'ears') lastTrait = id; render(); if (id === 'ears') flash('ears'); }));

  /* Leave room for a wrapped reply above taller ears at large size. */
  new ResizeObserver(([entry]) => {
    $('#stage').style.setProperty('--reply-height', entry.target.offsetHeight + 'px');
  }).observe($('#previewBubble'));

  /* the companion's voice */
  /* The line follows the slider you are moving: five steps per trait, so each move changes what she says.
     With Talk turned right down she stops using words and answers with what she does. */
  const SAYS = {
    energy: ["Five more minutes. On the sofa. With you.", "A short walk is plenty. Then a nap.", "Walk at 7? I'll get the lead.", "Ball? Is that the ball? Ball!", "Walk? Now is good. Now is great. NOW."],
    chat: ["(looks at you, wags once)", "Hi.", "You're home. Good day?", "You're late. I counted. Tell me everything.", "And then the neighbour's cat looked at me. At ME. Anyway, how was work?"],
    cuddle: ["I'll be on the dock if you need me.", "I'll sit over here. Near, not on.", "Room on the sofa for one more?", "Can I sit on your lap while you work?", "Lap. Now. I don't care that you're standing."],
    appetite: ["I've eaten, thanks.", "Dinner at 7, like always?", "Is it nearly dinner? It feels like dinner.", "What are you eating? I need some too.", "Is that cheese? I heard cheese. I heard the fridge."]
  };
  const DOES = {
    energy: ["(stretches out and sighs)", "(trots to the door and looks back)", "(spins twice by the door)"],
    cuddle: ["(settles on the dock)", "(leans on your leg)", "(climbs into your lap)"],
    appetite: ["(sniffs the air, loses interest)", "(sits by the bowl)", "(stares at your plate without blinking)"]
  };
  const CAT_SAYS = {
    energy: ["Five more minutes. On the sofa. With you.", "One lap of the flat is plenty. Then a nap.", "Window at 7? The birds are due.", "Is that the string? The string!", "It's 3 a.m. somewhere. Zoomies. NOW."],
    chat: ["(looks at you, blinks slowly)", "Hi.", "You're home. Good day?", "You're late. I counted. Tell me everything.", "And then the neighbour's dog looked at me. At ME. Anyway, how was work?"]
  };
  const CAT_DOES = {
    energy: ["(stretches out and sighs)", "(hops to the windowsill and looks back)", "(runs the hallway twice)"],
    cuddle: ["(settles on the dock)", "(rubs against your leg)", "(climbs into your lap)"]
  };
  /* the pet being built: photos are Princess, a breed can be a dog or a cat */
  const isCat = () => st.path === 'breed' && (BREEDS.find(x => x.id === st.breed) || {}).kind === 'cat';
  function line() {
    const cat = isCat(), says = cat ? { ...SAYS, ...CAT_SAYS } : SAYS, does = cat ? { ...DOES, ...CAT_DOES } : DOES;
    const { energy: e, chat: c, cuddle: k, appetite: a } = st;
    const lv = (v, n) => Math.min(n - 1, Math.floor(v / (100 / n)));
    if (lastTrait) {
      if (lastTrait !== 'chat' && c < 15) return does[lastTrait][lv(st[lastTrait], 3)];
      return says[lastTrait][lv(st[lastTrait], 5)];
    }
    if (st.path === 'breed') {
      if (st.breed === 'ginger') return 'Not now. I just got comfortable.';
      if (st.breed !== 'pitbull') return breed().say;
    }
    if (c < 15) return cat ? '(blinks slowly and settles back on the dock)' : '(wags once and settles back on the dock)';
    if (a > 80 && e > 70) return 'Is that cheese? I heard cheese.';
    if (a > 80) return 'What are you eating? I need some too.';
    if (e > 70 && c > 60) return cat ? 'Is that the string? The string!' : 'Ball? Is that the ball? Ball!';
    if (e > 70) return cat ? 'Zoomies? Now is good. Now is great.' : 'Walk? Now is good. Now is great.';
    if (k > 75 && c > 40) return 'Can I sit on your lap while you work?';
    if (k < 30) return "I'll be on the dock if you need me.";
    if (c > 75) return "You're late. I counted. Tell me everything.";
    return "You're home. Dinner at 7, like always?";
  }

  /* steps */
  function go(n, align = true) {
    st.step = Math.max(0, Math.min(4, n));
    $('#lens').classList.remove('on');
    $$('[data-panel]').forEach(p => p.classList.toggle('on', +p.dataset.panel === st.step));
    $$('[data-step]').forEach(b => {
      const i = +b.dataset.step;
      b.classList.toggle('on', i === st.step);
      b.classList.toggle('done', i < st.step);
      if (i === st.step) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    $('#prevStep').style.visibility = st.step ? 'visible' : 'hidden';
    $('#nextStep').hidden = st.step === 4;
    $('#addToCart').hidden = st.step !== 4;
    render();
    if (align) {
      $('[data-step].on').focus({ preventScroll: true });
      const target = matchMedia('(max-width:700px) and (max-height:520px)').matches ? '.builder .panel' : '.builder';
      $(target).scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  $$('[data-step]').forEach(b => b.addEventListener('click', () => go(+b.dataset.step)));
  $$('[data-edit]').forEach(b => b.addEventListener('click', () => go(+b.dataset.edit)));
  $('#prevStep').addEventListener('click', () => go(st.step - 1));
  $('#nextStep').addEventListener('click', () => go(st.step + 1));

  /* preview: recolours the cut-out itself, not the background */
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lutCache = {};
  function lut(stops) {
    const key = stops.join();
    if (lutCache[key]) return lutCache[key];
    const c = stops.map(hex), out = new Uint8ClampedArray(256 * 3);
    for (let i = 0; i < 256; i++) {
      const t = i / 255 * (c.length - 1), k = Math.min(c.length - 2, Math.floor(t)), f = t - k;
      for (let j = 0; j < 3; j++) out[i * 3 + j] = c[k][j] + (c[k + 1][j] - c[k][j]) * f;
    }
    return (lutCache[key] = out);
  }
  function disc(arr, W, H, x, y, rx, ry, fe) {
    for (let j = Math.max(0, Math.floor(y - ry)); j < Math.min(H, Math.ceil(y + ry)); j++)
      for (let i = Math.max(0, Math.floor(x - rx)); i < Math.min(W, Math.ceil(x + rx)); i++) {
        const q = Math.hypot((i - x) / rx, (j - y) / ry);
        if (q < 1) arr[j * W + i] = Math.max(arr[j * W + i], (q < 1 - fe ? 1 : (1 - q) / fe) * 255);
      }
  }
  function range(L, W8, n, from, to) {
    const h = new Uint32Array(256); let tot = 0;
    for (let i = 0; i < n; i++) if (W8[i] > 200 && L[i] >= from && L[i] <= to) { h[L[i]]++; tot++; }
    let acc = 0, lo = from, hi = to;
    for (let i = 0; i < 256; i++) { acc += h[i]; if (acc < tot * 0.05) lo = i; if (acc < tot * 0.95) hi = i; }
    return [lo, Math.max(lo + 8, hi)];
  }
  const LIN = new Float32Array(256).map((_, i) => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
  const GAM = new Uint8ClampedArray(4097).map((_, i) => { const c = i / 4096; return 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055) + 0.5; });
  const labF = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const labI = t => t > 0.206893 ? t * t * t : (t - 16 / 116) / 7.787;
  function toLab(h) {
    const [r, g, b] = hex(h).map(v => LIN[v]);
    const fx = labF((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), fy = labF(0.2126 * r + 0.7152 * g + 0.0722 * b), fz = labF((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
    return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
  }
  /* three box passes are close to a gaussian */
  function blur(src, W, H, r) {
    let a = Float32Array.from(src), b = new Float32Array(src.length);
    const pass = (from, to, len, step, lines, lstep) => {
      for (let l = 0; l < lines; l++) {
        const o = l * lstep; let acc = 0;
        for (let k = -r; k <= r; k++) acc += from[o + Math.min(len - 1, Math.max(0, k)) * step];
        for (let x = 0; x < len; x++) {
          to[o + x * step] = acc / (2 * r + 1);
          acc += from[o + Math.min(len - 1, x + r + 1) * step] - from[o + Math.max(0, x - r) * step];
        }
      }
    };
    for (let k = 0; k < 3; k++) { pass(a, b, W, 1, H, W); pass(b, a, H, W, W, 1); }
    return a;
  }
  const coatCache = {};
  /* the coat as a path through Lab: darker fur leans one way, lighter fur another */
  function coatCurve(coat) {
    if (coatCache[coat.id]) return coatCache[coat.id];
    const st = coat.g.map(toLab), A = new Float32Array(256), B = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const l = i / 2.55; let k = 0;
      while (k < st.length - 2 && l > st[k + 1][0]) k++;
      const f = Math.max(0, Math.min(1, (l - st[k][0]) / (st[k + 1][0] - st[k][0])));
      A[i] = st[k][1] + (st[k + 1][1] - st[k][1]) * f; B[i] = st[k][2] + (st[k + 1][2] - st[k][2]) * f;
    }
    return (coatCache[coat.id] = { A, B });
  }
  const soft = (y, lo = 1, hi = 97, k = 8) => y > hi - k ? hi - k + k * Math.tanh((y - hi + k) / k) : y < lo + k ? lo + k - k * Math.tanh((lo + k - y) / k) : y;
  /* soft-edged polygon mask: the traced outline of a nose */
  function poly(out, W, H, pts, feather) {
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
    x0 = Math.max(0, x0 - feather - 1); y0 = Math.max(0, y0 - feather - 1); x1 = Math.min(W - 1, x1 + feather + 1); y1 = Math.min(H - 1, y1 + feather + 1);
    const m = pts.length;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      let inside = false, best = 1e9;
      for (let i = 0, j = m - 1; i < m; j = i++) {
        const ax = pts[i][0], ay = pts[i][1], bx = pts[j][0], by = pts[j][1];
        if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
        const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
        const ex = ax + dx * t - x, ey = ay + dy * t - y, dd = ex * ex + ey * ey;
        if (dd < best) best = dd;
      }
      const sd = Math.sqrt(best) * (inside ? 1 : -1), w = Math.max(0, Math.min(1, 0.5 + sd / feather));
      if (w > 0) out[y * W + x] = Math.max(out[y * W + x], w * 255 | 0);
    }
  }
  /* Cache only two sets of pixel masks. Each prepared coat uses several large typed arrays. */
  const previews = new Map();
  function prep(src, im) {
    const W = im.naturalWidth, H = im.naturalHeight, n = W * H;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0);
    const d = cx.getImageData(0, 0, W, H).data, L = new Uint8Array(n), keep = new Uint8Array(n), hist = new Uint32Array(256);
    const lm = LM[src] || (src.startsWith('img/coat-princess-') && LM['img/princess-cut.webp']) || { e: [], n: null };
    const eyeW = new Uint8Array(n), noseW = new Uint8Array(n);
    lm.e.forEach(([x, y, r]) => disc(eyeW, W, H, x, y, r * 1.1, r * 1.1, 0.3));
    if (lm.np) poly(noseW, W, H, lm.np, 3); else if (lm.n) disc(noseW, W, H, lm.n[0], lm.n[1], lm.n[2], lm.n[3], 0.35);
    for (let i = 0; i < n; i++) {
      const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
      const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0; L[i] = l;
      if (lm.white) {
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0, [wl, ws] = lm.white === 1 ? [140, 0.3] : lm.white;
        keep[i] = 255 * Math.max(0, Math.min(1, (l - wl) / 45)) * Math.max(0, Math.min(1, (ws - sat) / 0.12));
      }
      if (d[i * 4 + 3] > 200 && keep[i] < 40 && !eyeW[i] && !noseW[i]) hist[l]++;
    }
    if (lm.white) { const kb = blur(keep, W, H, 2); for (let i = 0; i < n; i++) keep[i] = Math.max(keep[i], kb[i]); }
    let tot = 0; hist.forEach(v => tot += v);
    let acc = 0, lo = 0, hi = 255;
    for (let i = 0; i < 256; i++) { acc += hist[i]; if (acc < tot * 0.02) lo = i; if (acc < tot * 0.985) hi = i; }
    const T = new Uint8Array(n), span = Math.max(10, hi - lo);
    for (let i = 0; i < n; i++) T[i] = Math.max(0, Math.min(255, (L[i] - lo) / span * 255));
    const eR = range(L, eyeW, n, 38, 200), nR = range(L, noseW, n, 0, 200);
    const mx = Math.round(W * 0.14), my = Math.round(H * 0.1);
    const view = document.createElement('canvas'); view.width = W + 2 * mx; view.height = H + my;
    /* CIE Lab of every pixel, a soft base layer and the fur detail on top of it */
    const LL = new Float32Array(n), AA = new Float32Array(n), BB = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const r = LIN[d[i * 4]], g = LIN[d[i * 4 + 1]], b = LIN[d[i * 4 + 2]];
      const fx = labF((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), fy = labF(0.2126 * r + 0.7152 * g + 0.0722 * b), fz = labF((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
      LL[i] = 116 * fy - 16; AA[i] = 500 * (fx - fy); BB[i] = 200 * (fy - fz);
    }
    const Bl = blur(LL, W, H, 6);
    const hb = new Float64Array(1024); let am = 0, bm = 0, cnt = 0;
    for (let i = 0; i < n; i++) if (d[i * 4 + 3] > 200 && keep[i] < 40 && !eyeW[i] && !noseW[i]) { hb[Math.max(0, Math.min(1023, Bl[i] / 100 * 1023 | 0))]++; am += AA[i]; bm += BB[i]; cnt++; }
    return { W, H, d, L, T, keep, eyeW, noseW, cv, cx, lm, eR, nR, out: cx.createImageData(W, H), view, mx, my, LL, AA, BB, Bl, hb, am: am / cnt, bm: bm / cnt, cnt };
  }
  function recolour(p, coat, eye, nose) {
    const { W, H, d, T, L, keep, eyeW, noseW, out, eR, nR } = p, o = out.data, n = W * H;
    const el = eye.g && lut(eye.g), nl = nose.g && lut(nose.g);
    /* coat: keep the photo's own light and fur texture, move only its tone and colour */
    let cc = null, gm = 1, m1 = 0, cK = 1, Lt = 0;
    if (coat.g) {
      cc = coatCurve(coat); [Lt] = coat.lt;
      const hb = p.hb, mean = g => { let s = 0; for (let k = 0; k < 1024; k++) if (hb[k]) s += hb[k] * Math.pow(Math.max(0.004, (k + 0.5) / 1024), g); return 100 * s / p.cnt; };
      let lo = 0.05, hi = 8;
      for (let k = 0; k < 36; k++) { const g = Math.sqrt(lo * hi); if (mean(g) > Lt) lo = g; else hi = g; }
      gm = Math.sqrt(lo * hi); m1 = mean(gm);
      let v = 0; for (let k = 0; k < 1024; k++) if (hb[k]) v += hb[k] * (100 * Math.pow(Math.max(0.004, (k + 0.5) / 1024), gm) - m1) ** 2;
      cK = Math.max(0.6, Math.min(2.4, coat.lt[1] / Math.max(1, Math.sqrt(v / p.cnt))));
    }
    const { LL, AA, BB, Bl, am, bm } = p;
    for (let i = 0; i < n; i++) {
      const q = i * 4, a = d[q + 3];
      o[q + 3] = a;
      let r = d[q], g = d[q + 1], b = d[q + 2];
      if (a) {
        if (cc) {
          const x = Math.max(0.004, Math.min(1, Bl[i] / 100)), f = 100 * Math.pow(x, gm), slope = gm * f / (100 * x);
          let l = Lt + (f - m1) * cK + (LL[i] - Bl[i]) * Math.max(0.7, Math.min(2.2, slope * cK)) - 10 * Math.max(0, Math.min(1, (8 - Bl[i]) / 8)) * Lt / 60;
          l = soft(l);
          const k = Math.max(0, Math.min(255, l * 2.55 | 0)), fall = Math.max(0, Math.min(1, l / 16)) * Math.max(0, Math.min(1, (100 - l) / 12)) * 0.85 + 0.15;
          const fy = (l + 16) / 116, fx = fy + (cc.A[k] * fall + (AA[i] - am) * 0.25) / 500, fz = fy - (cc.B[k] * fall + (BB[i] - bm) * 0.25) / 200;
          const X = 0.95047 * labI(fx), Y = labI(fy), Z = 1.08883 * labI(fz);
          const to8 = v => GAM[Math.max(0, Math.min(4096, v * 4096 | 0))];
          let nr = to8(3.2406 * X - 1.5372 * Y - 0.4986 * Z), ng = to8(-0.9689 * X + 1.8758 * Y + 0.0415 * Z), nb = to8(0.0557 * X - 0.2040 * Y + 1.0570 * Z);
          const kw = keep[i] / 255;
          if (kw) {
            /* a white mark stays as photographed; only its dark fringe takes the new coat */
            const w = kw * (1 - Math.max(0, Math.min(1, (150 - L[i]) / 50)));
            nr += (r - nr) * w; ng += (g - ng) * w; nb += (b - nb) * w;
          }
          const w = Math.max(eyeW[i], noseW[i]) / 255;
          r = nr + (r - nr) * w; g = ng + (g - ng) * w; b = nb + (b - nb) * w;
        }
        if (el && eyeW[i]) {
          const l = L[i], mx = Math.max(d[q], d[q + 1], d[q + 2]), mn = Math.min(d[q], d[q + 1], d[q + 2]);
          const pupil = Math.max(0, Math.min(1, (eR[0] + 6 - l) / 14));
          const shine = Math.max(0, Math.min(1, (l - 175) / 35)) * (mx - mn < 70 ? 1 : 0);
          const w = eyeW[i] / 255 * (1 - pupil) * (1 - shine);
          const k = Math.max(0, Math.min(255, 50 + (l - eR[0]) / (eR[1] - eR[0]) * 190)) | 0;
          r += (el[k * 3] - r) * w; g += (el[k * 3 + 1] - g) * w; b += (el[k * 3 + 2] - b) * w;
        }
        if (nl && noseW[i]) {
          const l = L[i], shine = Math.max(0, Math.min(1, (l - 150) / 50));
          const w = noseW[i] / 255 * (1 - shine * 0.6);
          const k = Math.max(0, Math.min(255, 20 + (l - nR[0]) / (nR[1] - nR[0]) * 225)) | 0;
          r += (nl[k * 3] - r) * w; g += (nl[k * 3 + 1] - g) * w; b += (nl[k * 3 + 2] - b) * w;
        }
      }
      o[q] = r; o[q + 1] = g; o[q + 2] = b;
    }
    p.cx.putImageData(out, 0, 0);
  }
  function faceCircle(lm) {
    const pts = [...lm.e.map(e => [e[0], e[1]]), [lm.n[0], lm.n[1]]];
    const cx = pts.reduce((a, x) => a + x[0], 0) / pts.length, cy = pts.reduce((a, x) => a + x[1], 0) / pts.length;
    return [cx, cy, Math.max(...pts.map(x => Math.hypot(x[0] - cx, x[1] - cy))) + Math.max(...lm.e.map(e => e[2])) * 1.7];
  }
  function compose(p, scale, ctx) {
    const { mx, my } = p, VW = p.W + 2 * mx, VH = p.H + my;
    ctx.clearRect(0, 0, VW, VH);
    ctx.drawImage(p.cv, mx, my);
    if (scale < 1.01 || !p.lm.ears) return;
    const f = faceCircle(p.lm);
    p.lm.ears.forEach(([cx, cy, r, px, py]) => {
      const c = p.view.getContext('2d');
      c.clearRect(0, 0, VW, VH);
      c.save(); c.translate(mx + px, my + py); c.scale(scale, scale); c.translate(-px, -py); c.drawImage(p.cv, 0, 0); c.restore();
      const ex = mx + px + (cx - px) * scale, ey = my + py + (cy - py) * scale, er = r * scale * 1.06;
      c.globalCompositeOperation = 'destination-in';
      let gr = c.createRadialGradient(ex, ey, er * 0.72, ex, ey, er); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = gr; c.fillRect(0, 0, VW, VH);
      c.globalCompositeOperation = 'destination-out';
      gr = c.createRadialGradient(mx + f[0], my + f[1], f[2] * 0.82, mx + f[0], my + f[1], f[2]); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = gr; c.fillRect(0, 0, VW, VH);
      c.globalCompositeOperation = 'source-over';
      ctx.drawImage(p.view, 0, 0);
    });
  }
  const canvas = $('#petCanvas'), cctx = canvas.getContext('2d');
  let painted = '';
  const loading = {};
  /* Princess has real photo variants for every coat; other breeds are recoloured */
  const PHOTO_COATS = ['chocolate', 'red', 'fawn', 'cream', 'blue', 'ginger', 'white'], MISSING = new Set();
  const srcFor = () => {
    const base = st.path === 'photos' ? 'img/princess-cut.webp' : (breed().img || 'img/princess-cut.webp');
    const v = `img/coat-princess-${st.coat}.webp`;
    return base === 'img/princess-cut.webp' && PHOTO_COATS.includes(st.coat) && !MISSING.has(v) ? v : base;
  };
  function paint() {
    const src = srcFor();
    const key = [src, st.coat, st.eye, st.nose, st.ears].join('|');
    $('#addToCart').disabled = key !== painted;
    if (key === painted) return;
    const go = () => {
      if (srcFor() !== src) return;
      const p = previews.get(src);
      const coat = src.startsWith('img/coat-princess-') || (src === 'img/princess-cut.webp' && st.coat === 'black') ? COATS[0] : COATS.find(c => c.id === st.coat), eye = EYES.find(c => c.id === st.eye), nose = NOSES.find(c => c.id === st.nose);
      if (canvas.width !== p.W + 2 * p.mx || canvas.height !== p.H + p.my) { canvas.width = p.W + 2 * p.mx; canvas.height = p.H + p.my; }
      const ck = [st.coat, st.eye, st.nose].join('|');
      if (p.last !== ck) { recolour(p, coat, eye, nose); p.last = ck; }
      compose(p, 1 + st.ears / 100 * 0.33, cctx);
      painted = [src, st.coat, st.eye, st.nose, st.ears].join('|'); canvas.dataset.src = src;
      $('#addToCart').disabled = false;
    };
    if (previews.has(src)) return go();
    if (loading[src]) return;
    loading[src] = 1;
    const im = new Image();
    im.onload = () => {
      delete loading[src];
      if (srcFor() !== src) return;
      if (previews.size === 2) {
        const old = [...previews.keys()].find(key => key !== canvas.dataset.src);
        previews.delete(old);
      }
      previews.set(src, prep(src, im));
      go();
    };
    im.onerror = () => {
      delete loading[src]; MISSING.add(src);
      if (srcFor() !== src) paint();
      else {
        $('#previewLine').textContent = 'Preview unavailable. Choose another pet or try again.';
        $('#addToCart').disabled = true;
      }
    };
    im.src = src;
  }
  /* points at the part that just changed */
  let lensT;
  function flash(what) {
    const lens = $('#lens'), p = previews.get(canvas.dataset.src), stage = $('#stage');
    if (!p || reduceMotion.matches || what === 'size') { lens.classList.remove('on'); return; }
    const cr = canvas.getBoundingClientRect(), sr = stage.getBoundingClientRect(), k = cr.width / canvas.width, ox = p.mx, oy = p.my;
    let spots = [];
    if (what === 'eye') spots = p.lm.e.map(([x, y, r]) => [x, y, r * 1.9]);
    else if (what === 'nose' && p.lm.n) spots = [[p.lm.n[0], p.lm.n[1], Math.max(p.lm.n[2], p.lm.n[3]) * 1.6]];
    else if (what === 'ears' && p.lm.ears) { const s = 1 + st.ears / 100 * 0.33; spots = p.lm.ears.map(([cx, cy, r, px, py]) => [px + (cx - px) * s, py + (cy - py) * s, r * s * 1.05]); }
    lens.innerHTML = spots.map(([x, y, r]) => `<i style="left:${cr.left - sr.left + (x + ox) * k}px;top:${cr.top - sr.top + (y + oy) * k}px;width:${r * 2 * k}px;height:${r * 2 * k}px"></i>`).join('');
    lens.classList.remove('on'); void lens.offsetWidth; lens.classList.add('on');
    clearTimeout(lensT); lensT = setTimeout(() => lens.classList.remove('on'), 1400);
  }
  const word = (v, a, b, c) => v < 34 ? a : v < 67 ? b : c;

  function price() {
    const s = SIZES.find(x => x.id === st.size).d;
    const ex = EXTRAS.filter(x => st.extras.has(x.id)).reduce((a, x) => a + x.p, 0);
    return BASE + s + ex;
  }

  function render() {
    const b = breed(), coat = COATS.find(c => c.id === st.coat), size = SIZES.find(s => s.id === st.size);
    const dflt = st.path === 'photos' ? 'Princess' : (b.pet || b.name);
    if (!nameTouched && st.name !== dflt) { st.name = dflt; $('#nameInput').value = dflt; }
    /* Match the picker and the builder even when the builder is used first. */
    if (st.path === 'breed' && picked !== b.id) {
      if (kind !== b.kind) { kind = b.kind; drawLineup(b.id); }
      else showPick(b.id);
    }
    /* price section follows the chosen size and pet */
    const base = BASE + size.d, cm = parseInt(size.label.split(', ')[1]);
    if ($('#pPrice')) {
      $('#pPrice').textContent = money(base); $('#pSplit').textContent = '$' + (base / 4).toFixed(2);
      $('#pCm').textContent = cm + ' cm'; $('.pstage').style.setProperty('--cm', cm);
      $('#pBuild').textContent = `Build at size ${size.id}`;
      const src = st.path === 'photos' ? 'img/princess-cut.webp' : b.img;
      if (!$('#pPet').src.endsWith(src)) $('#pPet').src = src;
      $$('[data-psize]').forEach(x => x.setAttribute('aria-checked', x.dataset.psize === st.size));
    }
    for (const key of ['chip', 'coat', 'size', 'eye', 'nose', 'plan']) {
      $$('[data-' + key + ']').forEach(x => {
        const selected = x.dataset[key] === st[key === 'chip' ? 'breed' : key];
        x.classList.toggle('on', selected);
        x.setAttribute('aria-pressed', selected);
        if (x.dataset[key] === 'photo') {
          x.title = originalLook();
          x.setAttribute('aria-label', originalLook());
        }
      });
    }
    const eye = EYES.find(c => c.id === st.eye), nose = NOSES.find(c => c.id === st.nose);
    $('#coatOut').textContent = lookLabel(coat);
    $('#eyeOut').textContent = lookLabel(eye);
    $('#noseOut').textContent = lookLabel(nose);
    $('#earsOut').textContent = st.ears < 3 ? originalLook() : '+' + Math.round(st.ears / 100 * 33) + '%';
    $('#earsStart').textContent = originalLook();
    $('#coatNote').textContent = st.path === 'photos' || b.id === 'pitbull'
      ? 'The white chest patch stays in place.'
      : 'Choose a coat to preview the colour.';
    $('#sizeOut').textContent = size.label;
    $('#energyOut').textContent = ['Sofa', 'Easy', 'Playful', 'Lively', 'Zoomies'][Math.min(4, Math.floor(st.energy / 20))];
    $('#chatOut').textContent = word(st.chat, 'Quiet', 'Chatty', 'Talks back');
    const lap = isCat() ? 'Lap cat' : 'Lap dog';
    $('#cuddleOut').textContent = word(st.cuddle, 'Independent', 'Nearby', lap); $('#cuddleEnd').textContent = lap;
    { const vn = $('#extras [data-extra="voice"] ~ span small'); if (vn) vn.textContent = isCat() ? 'Meows and purrs from your videos' : 'Barks and sighs from your videos'; }
    $('#appetiteOut').textContent = word(st.appetite, 'Polite', 'Peckish', 'Always hungry');
    const sc = st.size === 'S' ? 0.8 : st.size === 'L' ? 1.1 : 0.95;
    $('#petWrap').style.transform = `scale(${sc})`;
    $('#ruler').style.height = `calc(84% * ${sc})`;
    $('#rulerLabel').textContent = size.label.split(', ')[1];
    const stage = $('#stage');
    // The transparent border around the product is included in the canvas.
    const aspect = st.path === 'photos' ? .732 : b.ar || .86;
    stage.style.setProperty('--width-limit', (46 / (aspect * .89 + .012 + st.ears * .00099)).toFixed(2) + 'cqw');
    stage.style.setProperty('--ear-space', (18 + st.ears * .09) + 'px');
    stage.style.setProperty('--preview-scale', st.size === 'S' ? '.8' : st.size === 'L' ? '1' : '.955');
    stage.style.setProperty('--breath', (4.6 - st.energy / 100 * 3.4).toFixed(2) + 's');
    stage.style.setProperty('--lift', (st.energy / 100 * 10).toFixed(1) + 'px');
    stage.classList.toggle('hop', st.energy > 70);
    paint();
    { const pl = $('#previewLine'), t = line(); if (pl.textContent !== t) { pl.textContent = t; const bb = $('#previewBubble'); bb.classList.remove('say'); void bb.offsetWidth; bb.classList.add('say'); } }
    $('#pName').textContent = st.name;
    $('#pBreed').textContent = st.path === 'photos' ? 'Pit bull' : b.name;
    $('#pCoat').textContent = lookLabel(coat);
    $('#pSize').textContent = size.label;
    const traits = ['energy', 'chat', 'cuddle', 'appetite'].map(key => {
      const value = $('#' + key + 'Out').textContent;
      $('#' + key).setAttribute('aria-valuetext', value + ', ' + st[key] + '%');
      return value;
    });
    $('#pChar').textContent = traits.join(' · ');
    $('#reviewName').textContent = st.name;
    $('#speaker').textContent = st.name;
    $('#petCanvas').setAttribute('aria-label', st.name + ', ' + $('#pBreed').textContent + ', ' + size.label + ', ' + lookLabel(coat));
    $('#addToCart').setAttribute('aria-label', 'Add to cart, ' + st.name);
    const monthly = PLANS[st.plan].monthly;
    $('#livePlan').textContent = monthly ? '+ ' + money(monthly) + '/mo' : '';
    const p = price();
    $('#livePrice').textContent = money(p);
    $('#total').textContent = money(p);
    const rows = [
      ['Starting point', st.path === 'photos' ? 'Sample photos' : b.name],
      ['Coat', lookLabel(coat)], ['Eyes', lookLabel(eye)], ['Nose', lookLabel(nose)], ['Ear size', $('#earsOut').textContent], ['Size', size.label],
      ['Character', traits.join(' · ')],
      ...EXTRAS.filter(x => st.extras.has(x.id)).map(x => [x.name, x.p ? money(x.p) : 'Included']),
      ['Care plan', `${PLANS[st.plan].name}, ${PLANS[st.plan].p}`]
    ];
    $$('input[name="plan"]').forEach(r => { r.checked = r.value === st.plan; r.closest('.plan').classList.toggle('on', r.checked); });
    $('#summary').innerHTML = rows.map(r => `<li><span>${r[0]}</span><span>${r[1]}</span></li>`).join('');
  }

  /* cart */
  const drawer = $('#drawer'), modal = $('#checkout');
  /* Dialogs can stack when the checkout opens a contact request. */
  const dialogs = [];
  function showDialog(box, first) {
    const previous = dialogs.at(-1);
    if (previous) previous.box.inert = true;
    dialogs.push({ box, opener: document.activeElement });
    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('dialog-open');
    for (const el of $$('body > header, main, .cta-band, .foot')) el.inert = true;
    $('[role=dialog]', box).scrollTop = 0;
    first.focus({ preventScroll: true });
  }
  function hideDialog(box) {
    if (dialogs.at(-1)?.box !== box) return;
    const { opener } = dialogs.pop();
    if (dialogs.length) dialogs.at(-1).box.inert = false;
    else {
      document.documentElement.classList.remove('dialog-open');
      for (const el of $$('body > header, main, .cta-band, .foot')) el.inert = false;
    }
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
    const target = opener?.getClientRects().length ? opener : menuBtn;
    target.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', event => {
    const top = dialogs.at(-1)?.box;
    if (!top) return;
    if (event.key === 'Escape') {
      if (top === modal) closeCo();
      else hideDialog(top);
      return;
    }
    if (event.key !== 'Tab') return;
    const buttons = $$('button, input, select, textarea, a[href]', top)
      .filter(b => !b.disabled && b.getClientRects().length && b.tabIndex >= 0);
    const first = buttons[0], last = buttons.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  const openCart = () => { renderCart(); showDialog(drawer, $('#closeCart')); };
  const closeCart = () => hideDialog(drawer);
  const planTotal = () => {
    const sum = cart.reduce((a, it) => a + it.monthly, 0);
    return sum ? money(sum) + ' per month' : 'Free for the first year';
  };
  const itemDetails = it => '<b>' + plain(it.name) + '</b><small>' + it.desc + '</small>' +
    (it.extras ? '<small>' + it.extras + '</small>' : '') + '<small>' + it.plan + '</small>';
  function renderCart() {
    $('#cartCount').textContent = cart.length > 9 ? '9+' : cart.length || '';
    $('#cartBtn').classList.toggle('full', cart.length > 0);
    $('#cartBtn').setAttribute('aria-label', `Cart, ${cart.length} item${cart.length === 1 ? '' : 's'}`);
    $('#cartItems').innerHTML = cart.length ? cart.map((it, i) => `
      <li><img src="${it.img}" alt=""><div>${itemDetails(it)}<button type="button" class="rm" data-rm="${i}">Remove</button></div><b>${money(it.price)}</b></li>`).join('')
      : `<li class="empty-cart">
          <svg class="dock-ill" viewBox="0 0 240 120" aria-hidden="true">
            <ellipse class="glow" cx="120" cy="82" rx="96" ry="22"/>
            <ellipse cx="120" cy="70" rx="86" ry="20" fill="#3A3D42"/>
            <path d="M34 70v10c0 11 38 20 86 20s86-9 86-20V70" fill="#2C2F33"/>
            <ellipse class="ring" cx="120" cy="84" rx="84" ry="18" fill="none" stroke="#FF6A1A" stroke-width="2.5"/>
            <ellipse cx="120" cy="68" rx="70" ry="14" fill="#45484E"/>
          </svg>
          <p class="hand">no one on the dock yet</p>
          <b>Your Stay starts with a few photos</b>
          <span>Front, side and any patches. It takes about five minutes, and you see a preview before anything is made.</span>
          <button type="button" class="btn" data-go="photos">Start with photos</button>
          <button type="button" class="btn ghost" data-go="breeds">Pick a breed instead</button>
        </li>`;
    $$('[data-rm]').forEach(b => b.addEventListener('click', () => { cart.splice(+b.dataset.rm, 1); renderCart(); ($('[data-rm]') || $('[data-go]')).focus(); }));
    $$('[data-go]').forEach(b => b.addEventListener('click', () => {
      closeCart();
      if (b.dataset.go === 'photos') { setPath('photos'); go(0); }
      else $('#companions').scrollIntoView({ behavior: smooth() });
    }));
    $('#drawer').classList.toggle('is-empty', !cart.length);
    const t = cart.reduce((a, x) => a + x.price, 0);
    $('#cartTotal').textContent = money(t);
    $('#cartPlan').textContent = cart.length ? (cart.length > 1 ? 'Care plans' : 'Care plan') + ' · ' + planTotal() : '';
    $('#payTotal').textContent = money(t);
    $('#toCheckout').disabled = !cart.length;
  }
  $('#addToCart').addEventListener('click', () => {
    const b = breed(), coat = COATS.find(c => c.id === st.coat);
    const plan = PLANS[st.plan];
    const extras = EXTRAS.filter(x => x.p && st.extras.has(x.id)).map(x => x.name + ' +' + money(x.p));
    cart.push({
      name: st.name, img: canvas.toDataURL('image/webp', 0.82),
      desc: [st.path === 'photos' ? 'Sample photos' : b.name, lookLabel(coat), 'size ' + st.size].join(' · '),
      extras: extras.join(' · '), plan: plan.name + ' · ' + plan.p, monthly: plan.monthly, price: price()
    });
    openCart();
  });
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  drawer.addEventListener('click', e => { if (e.target === drawer) closeCart(); });

  /* checkout */
  const co = n => { $$('[data-co]').forEach(x => x.classList.toggle('on', +x.dataset.co === n)); $('.co').classList.toggle('is-paid', n === 1); $('#coWhen').textContent = n === 1 ? 'Simulated payment' : 'Due today'; };
  function fillCheckout() {
    const t = cart.reduce((a, x) => a + x.price, 0);
    $('#coItems').innerHTML = cart.map(it => `<li><img src="${it.img}" alt=""><div>${itemDetails(it)}</div><span>${money(it.price)}</span></li>`).join('');
    ['#coBig', '#coSub', '#coTotal', '#payTotal'].forEach(id => { $(id).textContent = money(t); });
    $('#splitAmt').textContent = '$' + (t / 4).toFixed(2);
    $('#coPlan').textContent = planTotal();
  }
  $('#toCheckout').addEventListener('click', () => {
    if (!cart.length) return;
    closeCart(); fillCheckout(); co(0); $('input[name="when"][value="full"]').checked = true; payLabel();
    $('#coErr').textContent = '';
    showDialog(modal, $('#closeCheckout'));
  });
  let paymentTimer;
  const closeCo = () => {
    clearTimeout(paymentTimer);
    const btn = $('#coForm .pay');
    btn.disabled = false; btn.classList.remove('busy');
    $('#coForm fieldset:last-of-type').disabled = false;
    hideDialog(modal);
  };
  $('#closeCheckout').addEventListener('click', closeCo);
  modal.addEventListener('click', e => { if (e.target === modal) closeCo(); });
  /* checkout: phone, address suggestions, card formatting, inline errors. Demo only: nothing is sent anywhere. */
  const SAVED = { coEmail: 'olivia.reed@example.com', coPhone: '555 010 0199', coName: 'Olivia Reed', coAddr: '12 Linden Street', coAddr2: 'Apt 4', coCity: 'Brooklyn, NY', coZip: '11201' };
  const CODES = { 'United States': '+1', Ukraine: '+380', 'United Kingdom': '+44', Germany: '+49', France: '+33', Poland: '+48' };
  const ADDR = [
    ['12 Linden Street', 'Brooklyn, NY', '11201', 'United States'],
    ['128 Linden Boulevard', 'Brooklyn, NY', '11226', 'United States'],
    ['12 Linden Avenue', 'Jersey City, NJ', '07302', 'United States'],
    ['9 Market Street', 'San Francisco, CA', '94105', 'United States'],
    ['5 Khreshchatyk Street', 'Kyiv', '01001', 'Ukraine'],
    ['14 Rynok Square', 'Lviv', '79008', 'Ukraine'],
    ['24 Baker Street', 'London', 'NW1 6XE', 'United Kingdom'],
    ['31 Sonnenallee', 'Berlin', '12045', 'Germany'],
    ['7 Rue de Rivoli', 'Paris', '75004', 'France'],
    ['18 Nowy Swiat', 'Warsaw', '00-029', 'Poland']
  ];
  const err = (id, msg) => { const f = $('#' + id), d = (f.getAttribute('aria-describedby') || '').split(' ')[0], e = d ? $('#' + d) : null; if (msg) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid'); if (e) e.textContent = msg || ''; };
  const flashFill = (id, v) => { const f = $('#' + id); f.value = v; f.classList.remove('filled'); void f.offsetWidth; f.classList.add('filled'); err(id, ''); };
  $$('#coForm input').forEach(f => f.addEventListener('input', () => { if (f.id && f.hasAttribute('aria-invalid')) err(f.id, ''); if (/^cc/.test(f.id)) $('#eCard').textContent = ''; }));
  /* phone */
  const fmtPhone = v => { const d = v.replace(/\D/g, '').slice(0, 12); return ($('#coCode').value === '+1' ? [d.slice(0, 3), d.slice(3, 6), d.slice(6)] : [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7)]).filter(Boolean).join(' '); };
  $('#coPhone').addEventListener('input', e => { e.target.value = fmtPhone(e.target.value); });
  let codeTouched = false;
  $('#coCode').addEventListener('change', () => { codeTouched = true; $('#coPhone').value = fmtPhone($('#coPhone').value); });
  const setCountry = c => { $('#coCountry').value = c; if (!codeTouched) { $('#coCode').value = CODES[c]; $('#coPhone').value = fmtPhone($('#coPhone').value); } };
  $('#coCountry').addEventListener('change', e => { setCountry(e.target.value); closeAddr(); });
  /* address suggestions */
  const addr = $('#coAddr'), list = $('#addrList'); let hits = [], act = -1;
  const openMore = () => { $('#addrMore').hidden = false; $('#addrManual').hidden = true; };
  function closeAddr() { list.hidden = true; addr.setAttribute('aria-expanded', 'false'); addr.removeAttribute('aria-activedescendant'); act = -1; }
  function drawAddr() {
    const q = addr.value.trim().toLowerCase(), c = $('#coCountry').value;
    hits = q.length < 2 ? [] : ADDR.filter(a => a.join(' ').toLowerCase().includes(q)).sort((x, y) => (y[3] === c) - (x[3] === c)).slice(0, 4);
    if (!hits.length) return closeAddr();
    list.innerHTML = hits.map((a, i) => `<li role="option" id="addrOpt${i}" data-i="${i}" aria-selected="${i === act}"><b>${a[0]}</b><span>${a[1]}, ${a[2]}, ${a[3]}</span></li>`).join('');
    list.hidden = false; addr.setAttribute('aria-expanded', 'true');
    if (act >= 0) addr.setAttribute('aria-activedescendant', 'addrOpt' + act);
  }
  function pickAddr(i) {
    const a = hits[i]; if (!a) return;
    flashFill('coAddr', a[0]); openMore(); flashFill('coCity', a[1]); flashFill('coZip', a[2]); setCountry(a[3]);
    closeAddr(); $('#coAddr2').focus();
  }
  addr.addEventListener('input', () => { act = -1; drawAddr(); });
  addr.addEventListener('keydown', e => {
    if (list.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length; drawAddr(); }
    else if (e.key === 'Enter' && act >= 0) { e.preventDefault(); pickAddr(act); }
    else if (e.key === 'Escape') { e.stopPropagation(); closeAddr(); }
  });
  list.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li) { e.preventDefault(); pickAddr(+li.dataset.i); } });
  addr.addEventListener('blur', () => setTimeout(closeAddr, 120));
  $('#addrManual').addEventListener('click', () => { openMore(); $('#coCity').focus(); });
  /* card: formatting and brand; only the test numbers pass */
  const TEST = ['4242424242424242', '5555555555554444'];
  const brand = d => /^4/.test(d) ? 'Visa' : /^(5[1-5]|2[2-7])/.test(d) ? 'Mastercard' : /^3[47]/.test(d) ? 'Amex' : '';
  $('#ccNum').addEventListener('input', e => { const d = e.target.value.replace(/\D/g, '').slice(0, 16); e.target.value = d.replace(/(.{4})/g, '$1 ').trim(); $('#ccBrand').textContent = brand(d); if (d.length === 16) $('#ccExp').focus(); });
  $('#ccExp').addEventListener('input', e => { let d = e.target.value.replace(/\D/g, '').slice(0, 4); if (d.length === 1 && +d > 1) d = '0' + d; e.target.value = d.length > 2 ? d.slice(0, 2) + ' / ' + d.slice(2) : d; if (d.length === 4) $('#ccCvc').focus(); });
  $('#ccCvc').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); });
  const fillCard = () => { flashFill('ccNum', '4242 4242 4242 4242'); flashFill('ccExp', '08 / 29'); flashFill('ccCvc', '123'); $('#ccBrand').textContent = 'Visa'; $('#eCard').textContent = ''; };
  $('#ccTest').addEventListener('click', fillCard);
  $('#useSaved').addEventListener('click', () => {
    $$('#coForm .ferr').forEach(x => { x.textContent = ''; }); $('#coErr').textContent = '';
    openMore(); codeTouched = false; setCountry('United States');
    Object.entries(SAVED).forEach(([id, v]) => flashFill(id, v));
    fillCard();
    $('#saved').classList.add('used');
    $('#saved b').textContent = 'Sample details filled';
  });
  const payKind = () => $('input[name="pay"]:checked').value;
  const DEP = 150;
  const whenKind = () => $('input[name="when"]:checked').value;
  const dueNow = () => whenKind() === 'dep' ? Math.min(DEP * cart.length, cartSum()) : payKind() === 'split' ? cartSum() / 4 : cartSum();
  const payLabel = () => {
    const dep = whenKind() === 'dep', sum = cartSum(), now = dueNow();
    const splitTab = $('input[name="pay"][value="split"]');
    splitTab.disabled = dep; splitTab.closest('label').classList.toggle('off', dep);
    if (dep && payKind() === 'split') { $('input[name="pay"][value="card"]').checked = true; $$('[data-pay]').forEach(x => x.classList.toggle('on', x.dataset.pay === 'card')); }
    $('#whenFull').textContent = `${money(sum)} today`;
    $('#whenDep').textContent = `${money(Math.min(DEP * cart.length, sum))} today, the rest when you approve the preview`;
    $('#payLabel').textContent = dep ? 'Simulate deposit' : payKind() === 'split' ? 'Simulate first payment' : 'Simulate payment';
    $('#payTotal').textContent = money(now);
    $('#coBig').textContent = money(now); $('#coTotal').textContent = money(now);
    $('#coRestRow').hidden = !(dep || payKind() === 'split'); $('#coRest').textContent = money(sum - now);
    $('#coRestRow').firstElementChild.textContent = dep ? 'After you approve the preview' : 'Three more payments, every two weeks';
  };
  $$('input[name="when"]').forEach(r => r.addEventListener('change', payLabel));
  const cartSum = () => cart.reduce((a, x) => a + x.price, 0);
  $$('input[name="pay"]').forEach(r => r.addEventListener('change', () => { $$('[data-pay]').forEach(x => x.classList.toggle('on', x.dataset.pay === r.value)); payLabel(); }));
  $('#coForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = id => $('#' + id).value.trim(), bad = [];
    const need = (id, ok, msg) => { if (ok) err(id, ''); else { err(id, msg); bad.push(id); } };
    need('coEmail', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('coEmail')), 'Enter an email like you@example.com');
    need('coPhone', v('coPhone').replace(/\D/g, '').length >= 7, 'Enter a phone number the courier can call');
    need('coName', v('coName').split(/\s+/).length >= 2, 'Enter your name and surname');
    need('coAddr', v('coAddr').length >= 4, 'Enter your street and house number');
    if (!v('coCity') || !v('coZip')) openMore();
    need('coCity', !!v('coCity'), 'Enter your city');
    need('coZip', v('coZip').length >= 3, 'Enter your postcode');
    if (payKind() === 'card') {
      const d = v('ccNum').replace(/\D/g, ''), ex = v('ccExp').replace(/\D/g, ''), mm = +ex.slice(0, 2), yy = +ex.slice(2);
      let msg = '';
      if (d.length < 16) msg = 'Enter the 16-digit card number';
      else if (!TEST.includes(d)) msg = "This is a demo. Use the test card 4242 4242 4242 4242, not a real one.";
      else if (ex.length < 4 || mm < 1 || mm > 12 || yy < 27) msg = 'Enter an expiry date in the future, like 08 / 29';
      else if (v('ccCvc').length < 3) msg = 'Enter the 3 digits on the back of the card';
      ['ccNum', 'ccExp', 'ccCvc'].forEach(id => $('#' + id).removeAttribute('aria-invalid'));
      if (msg) { const id = /number|demo/i.test(msg) ? 'ccNum' : /expiry/.test(msg) ? 'ccExp' : 'ccCvc'; $('#' + id).setAttribute('aria-invalid', 'true'); bad.push(id); }
      $('#eCard').textContent = msg;
    }
    if (bad.length) {
      $('#coErr').textContent = bad.length === 1 ? 'One field needs a look before you can pay.' : `${bad.length} fields need a look before you can pay.`;
      $('#' + bad[0]).focus();
      return;
    }
    $('#coErr').textContent = '';
    const btn = $('#coForm .pay');
    if (btn.disabled) return;
    btn.disabled = true; btn.classList.add('busy'); $('#payLabel').textContent = 'Previewing';
    $('#coForm fieldset:last-of-type').disabled = true;
    paymentTimer = setTimeout(() => {
      btn.disabled = false; btn.classList.remove('busy');
      $('#coForm fieldset:last-of-type').disabled = false;
      $('#doneName').textContent = cart.map(it => it.name).join(' & ');
      const sum = cartSum(), now = dueNow(), dep = whenKind() === 'dep', split = !dep && payKind() === 'split';
      const day = n => new Date(Date.now() + n * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      $('#donePaid').textContent = (dep ? 'Example deposit of ' : split ? 'First of four example payments of ' : 'Example one-time payment of ') + money(now) + '.';
      $('#doneSteps').innerHTML = [
        ['Today', 'Order received', 'The workshop checks the details you chose.'],
        [day(5), '3D preview', dep ? `You approve it or ask for changes. The remaining ${money(sum - now)} is taken only after your yes.` : 'You approve it or ask for changes. Nothing is made before your yes.'],
        [day(12), 'In the workshop', 'Frame, body, senses, coat. We send a photo at each stage.'],
        [day(42), 'At your door', `Tracked courier to ${plain($('#coCity').value.trim()) || 'your address'}, on her dock, charged.`]
      ].map(([d, t, s], i) => `<li class="${i === 0 ? 'now' : ''}"><time>${d}</time><div><b>${t}</b><span>${s}</span></div></li>`).join('');
      cart.length = 0; renderCart(); co(1);
      $('#doneTitle').focus({ preventScroll: true }); $('.co').scrollTop = 0;
    }, 1100);
  });
  /* talk to a person before ordering: call back, or the build by email. Demo only. */
  (() => {
    const box = $('#ask');
    const step = n => $$('[data-ask-step]').forEach(x => x.classList.toggle('on', +x.dataset.askStep === n));
    const kind = () => $('input[name="askKind"]:checked').value;
    const sync = () => { $$('[data-askpanel]').forEach(x => x.classList.toggle('on', x.dataset.askpanel === kind())); $('#askSubmit').textContent = kind() === 'call' ? 'Request a call' : 'Send'; };
    const close = () => hideDialog(box);
    $$('.ask-open').forEach(b => b.addEventListener('click', () => {
      if (b.closest('#nav')) menuBtn.focus();
      $(`input[name="askKind"][value="${b.dataset.ask}"]`).checked = true; sync(); step(0);
      $$('#askForm .ferr').forEach(x => { x.textContent = ''; }); $$('#askForm [aria-invalid]').forEach(x => x.removeAttribute('aria-invalid'));
      if (!$('#askPhone').value && $('#coPhone').value) { $('#askPhone').value = $('#coPhone').value; $('#askCode').value = $('#coCode').value; }
      if (!$('#askEmail').value && $('#coEmail').value) $('#askEmail').value = $('#coEmail').value;
      const mine = `${plain(st.name)}, size ${st.size}, ${money(price())}`;
      const grp = (label, kind) => `<optgroup label="${label}">${BREEDS.filter(x => x.kind === kind && !x.soon).map(x => `<option value="${x.id}">${x.name}</option>`).join('')}</optgroup>`;
      $('#askAbout').innerHTML = `<option value="mine">My build: ${mine}</option><option value="none">Nothing specific, just a question</option>${grp('A dog breed', 'dog')}${grp('A cat breed', 'cat')}`;
      about();
      const hr = new Date().getHours(), open = hr >= 9 && hr < 20;
      $('#askHours').classList.toggle('closed', !open);
      $('#askHours span').textContent = open ? 'Workshop is open, 9:00 to 20:00' : 'Workshop opens at 9:00, leave a request now';
      const w = $$('.ask-when button'); w[0].hidden = !open; w[1].hidden = hr >= 20;
      if (!open) { w.forEach((x, i) => x.setAttribute('aria-checked', i === (hr >= 20 ? 2 : 1))); }
      showDialog(box, $('#closeAsk'));
    }));
    function about() {
      const v = $('#askAbout').value, b = BREEDS.find(x => x.id === v);
      $('#askCard').classList.toggle('none', v === 'none');
      $('#askImg').src = v === 'mine' ? canvas.toDataURL('image/webp', 0.8) : b ? b.img : 'img/princess-cut.webp';
      $('#askAboutNote').textContent = v === 'none' ? 'Nothing is attached to your request' : v === 'mine' ? 'Your current preview' : 'Selected breed';
    }
    $('#askAbout').addEventListener('change', about);
    $('#askFill').addEventListener('click', () => {
      [['askName', 'Olivia Reed'], ['askPhone', '555 010 0199'], ['askEmail', 'olivia.reed@example.com'], ['askNote', 'Are three phone photos enough, or do you need a video too?'], ['askMsg', 'Are three phone photos enough, or do you need a video too?']].forEach(([id, v]) => flashFill(id, v));
      $('#askCode').value = '+1';
    });
    $$('input[name="askKind"]').forEach(r => r.addEventListener('change', sync));
    $$('.ask-when button').forEach(b => b.addEventListener('click', () => $$('.ask-when button').forEach(x => x.setAttribute('aria-checked', x === b))));
    const fmt = v => { const d = v.replace(/\D/g, '').slice(0, 12); return ($('#askCode').value === '+1' ? [d.slice(0, 3), d.slice(3, 6), d.slice(6)] : [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7)]).filter(Boolean).join(' '); };
    $('#askPhone').addEventListener('input', e => { e.target.value = fmt(e.target.value); });
    $('#askCode').addEventListener('change', () => { $('#askPhone').value = fmt($('#askPhone').value); });
    $$('#askForm input').forEach(f => f.addEventListener('input', () => { if (f.hasAttribute('aria-invalid')) err(f.id, ''); }));
    $('#askForm').addEventListener('submit', e => {
      e.preventDefault();
      const v = id => $('#' + id).value.trim(), bad = [];
      const need = (id, ok, msg) => { if (ok) err(id, ''); else { err(id, msg); bad.push(id); } };
      if (kind() === 'call') {
        need('askName', v('askName').length >= 2, 'Tell us who to ask for');
        need('askPhone', v('askPhone').replace(/\D/g, '').length >= 7, 'Enter the number we should call');
      } else need('askEmail', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('askEmail')), 'Enter an email like you@example.com');
      if (bad.length) return $('#' + bad[0]).focus();
      $('#askDoneTitle').textContent = kind() === 'call' ? 'Call request preview' : 'Message preview';
      $('#askDoneText').textContent = 'Demo complete. No request was sent. Your build is still here.';
      step(1); $('#askDone').focus();
    });
    $('#closeAsk').addEventListener('click', close); $('#askDone').addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
  })();
  $('#doneBtn').addEventListener('click', closeCo);

  setPath('photos'); go(0, false); renderCart();
})();

/* inside view: layers */
(function(){
  const box=document.querySelector('.inside'); if(!box) return;
  const btns=[...box.querySelectorAll('[data-stage-btn]')];
  let auto=null, touched=false;
  function set(n){
    box.dataset.stage=n;
    btns.forEach(b=>b.setAttribute('aria-pressed', b.dataset.stageBtn==n ? 'true':'false'));
  }
  btns.forEach(b=>b.addEventListener('click',()=>{touched=true; clearInterval(auto); set(b.dataset.stageBtn);}));
  const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still || !('IntersectionObserver' in window)) return;
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting && !touched && !auto){
        let n=1; set(1);
        auto=setInterval(()=>{ n++; if(n>4){ clearInterval(auto); return; } set(n); },2600);
      }
    });
  },{threshold:.45});
  io.observe(box);
})();
(function(){
  const svg=document.querySelector('.xr'); if(!svg) return;
  const mq=window.matchMedia('(max-width:960px)');
  const fit=()=>svg.setAttribute('viewBox', mq.matches ? '280 0 700 900' : '0 0 1240 900');
  fit(); mq.addEventListener('change',fit);
})();

/* how she's made: chapters drive the layers */
(function(){
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const stage = $('#mkStage'); if (!stage) return;
  const layers = $$('.mk-l'), steps = $$('.mk-step'), names = ['FRAME', 'BODY', 'SENSES', 'COAT'], box = stage.querySelector('.mk-layers');
  let cur = -1;
  function set(n) {
    if (n === cur) return;
    cur = n; stage.dataset.layer = n;
    layers.forEach((l, i) => { l.classList.toggle('on', i <= n); l.classList.toggle('under', i < n); l.classList.toggle('cur', i === n); });
    steps.forEach((x, i) => { x.classList.toggle('on', i === n); layers[i].setAttribute('aria-hidden', i !== n); });
    $('#mkRead').textContent = `LAYER 0${n + 1} / ${names[n]}`;
    $$('[data-goto]').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    const sc = $('.mk-scan'); sc.classList.remove('run'); void sc.offsetWidth; sc.classList.add('run');
    if (n < 1) stage.classList.remove('xray');
  }
  /* part labels sit in the margins beside the image, joined to their dot by a line */
  const hot = stage.querySelector('.mk-hot');
  if (hot) {
    stage.appendChild(hot);
    const counts = [0, 0, 0, 0];
    hot.querySelectorAll('.hs').forEach(h => { const l = +h.dataset.l; h.querySelector('i').dataset.n = ++counts[l]; h.insertAdjacentHTML('beforeend', '<s></s>'); });
  }
  const place = () => {
    if (!hot) return;
    const sr = stage.getBoundingClientRect(), lr = box.getBoundingClientRect(), ar = 647 / 900;
    let iw = lr.width, ih = iw / ar; if (ih > lr.height) { ih = lr.height; iw = ih * ar; }
    const ix = lr.left - sr.left + (lr.width - iw) / 2, iy = lr.top - sr.top + (lr.height - ih);
    const compact = sr.width < 520, pad = 14;
    hot.classList.toggle('compact', compact);
    hot.querySelectorAll('.hs').forEach(h => {
      const hx = parseFloat(h.style.getPropertyValue('--hx')), hy = parseFloat(h.style.getPropertyValue('--hy'));
      const x = ix + iw * hx / 100, y = iy + ih * hy / 100;
      h.style.left = x + 'px'; h.style.top = y + 'px';
      if (compact) return;
      const b = h.querySelector('b'), line = h.querySelector('s'), left = hx < 50;
      const edge = left ? ix - 10 : ix + iw + 10;
      b.style.maxWidth = Math.max(70, (left ? ix : sr.width - ix - iw) - pad - 14) + 'px';
      if (left) { b.style.left = 'auto'; b.style.right = (x - edge) + 'px'; } else { b.style.right = 'auto'; b.style.left = (edge - x) + 'px'; }
      line.style.width = Math.abs(edge - x) + 'px';
      line.style.left = left ? (edge - x) + 'px' : '0px';
    });
  };
  addEventListener('resize', place); new ResizeObserver(place).observe(stage); setTimeout(place, 50);
  set(0);
  const narrow = matchMedia('(max-width:900px)');
  const tabs = $$('[data-goto]');
  let ticking = false;
  const track = () => {
    ticking = false;
    const line = narrow.matches ? Math.min(innerHeight - 45, stage.getBoundingClientRect().bottom + 92) : innerHeight * .56;
    const tops = steps.map(x => x.getBoundingClientRect().top);
    let n = 0; tops.forEach((t, i) => { if (t <= line) n = i; });
    const next = n < steps.length - 1 ? tops[n + 1] : tops[n] + steps[n].offsetHeight * 0.6;
    const f = Math.max(0, Math.min(1, (line - tops[n]) / Math.max(1, next - tops[n])));
    tabs.forEach((b, i) => b.style.setProperty('--f', i < n ? 1 : i === n ? (tops[0] > line ? 0 : f) : 0));
    set(n);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(track); } }, { passive: true });
  addEventListener('resize', track); track();
  tabs.forEach((b,i) => {
    b.addEventListener('click', () => {
      stage.classList.remove('xray');
      const top = steps[i].getBoundingClientRect().top + scrollY;
      const offset = narrow.matches ? 86 + stage.offsetHeight : Math.max(90, (innerHeight - steps[i].offsetHeight)/2);
      window.scrollTo({top:top-offset,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
    b.addEventListener('keydown', e => {
      const dest = {ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3}[e.key];
      if (dest === undefined) return;
      e.preventDefault();tabs[dest].focus({preventScroll:true}); tabs[dest].click();
    });
  });
  const move = e => {
    if (cur < 1 || e.target.closest('button')) return;
    const r = box.getBoundingClientRect();
    stage.style.setProperty('--x', (e.clientX - r.left) + 'px'); stage.style.setProperty('--y', (e.clientY - r.top) + 'px');
    stage.classList.add('xray');
  };
  ['pointercancel','pointerup'].forEach(type => stage.addEventListener(type, e => {
    if (e.pointerType !== 'mouse') stage.classList.remove('xray');
  }));
  stage.addEventListener('pointermove', move);
  stage.addEventListener('pointerdown', move);
  stage.addEventListener('pointerleave', e => { const r = stage.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) stage.classList.remove('xray'); });
})();

/* film: plays while on screen */
(function(){
  const v = document.getElementById('howFilm'); if (!v) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !still) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .4 }).observe(v);
  const b = document.getElementById('filmSound');
  b.addEventListener('click', () => { v.currentTime = 0; v.play().catch(() => {}); });
})();

/* in-page links: scroll without writing the hash into the address, so a reload or a reopened link starts at the top */
(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const target = id => id === 'build' ? document.querySelector('.builder') : document.getElementById(id);
  if (location.hash) {
    const initial = target(location.hash.slice(1));
    if (initial) addEventListener('load', () => requestAnimationFrame(() => initial.scrollIntoView({ behavior: 'instant' })), { once: true });
  } else window.scrollTo(0, 0);
  document.addEventListener('click', e => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return;
    const id = a.getAttribute('href').slice(1);
    const el = id === 'home' || id === '' ? document.body : target(id); if (!el) return;
    e.preventDefault();
    if (el === document.body) window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    else el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    const f = el === document.body ? document.querySelector('main, h1') : id === 'build' ? document.querySelector('[data-step].on') : el;
    if (f) { if (f.tabIndex === -1 && !f.hasAttribute('tabindex')) f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
  });
})();
