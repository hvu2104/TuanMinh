document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Data ---------- */
const FEATURES = [
  { title: 'Thư viện kiến thức', img: 'act-library.jpg',
    desc: 'Tổng hợp kiến thức, phương pháp và cẩm nang giao tiếp được chọn lọc cho sinh viên ULIS.',
    points: ['Cẩm nang thuyết trình, bắt chuyện, tranh luận', 'Bài viết & video ngắn dễ áp dụng', 'Phân loại theo chủ đề và mức độ'],
    more: ['Đọc cẩm nang theo từng chủ đề: thuyết trình, phỏng vấn, làm việc nhóm, giao tiếp hằng ngày.', 'Xem video mẫu và phân tích cách người nói dùng giọng, ánh mắt, ngôn ngữ cơ thể.', 'Lưu bài yêu thích để ôn lại trước mỗi buổi thuyết trình.'] },
  { title: 'Bài tập thực tế', img: 'act-practice.jpg',
    desc: 'Các tình huống giao tiếp, bài kiểm tra và thử thách thực hành giúp bạn luyện tập mỗi ngày.',
    points: ['Tình huống mô phỏng sát thực tế', 'Bài kiểm tra mức độ tự tin', 'Thử thách 7 ngày / 21 ngày'],
    more: ['Chọn một tình huống (phát biểu trên lớp, xin ý kiến giảng viên, mở lời làm quen…).', 'Tự ghi âm câu trả lời và đối chiếu với gợi ý mẫu.', 'Hoàn thành thử thách để nhận điểm và mở khóa cấp độ mới.'] },
  { title: 'Theo dõi tiến độ', img: 'act-progress.jpg',
    desc: 'Giúp sinh viên đánh giá sự tiến bộ của bản thân qua từng tuần luyện tập.',
    points: ['Biểu đồ tiến bộ trực quan', 'Nhật ký cảm xúc sau mỗi buổi luyện', 'Gợi ý bài tập tiếp theo'],
    more: ['Làm bài tự đánh giá đầu vào để biết điểm mạnh, điểm cần cải thiện.', 'Mỗi bài tập hoàn thành sẽ cập nhật biểu đồ kỹ năng của bạn.', 'Nhìn lại hành trình theo tuần, tháng để thấy mình đã tiến bộ thế nào.'] },
  { title: 'Hệ thống huy hiệu', img: 'act-badges.jpg',
    desc: 'Tạo động lực thông qua Virtual Badges và đổi thưởng khi bạn đạt được mục tiêu.',
    points: ['Huy hiệu cho từng cột mốc', 'Bảng xếp hạng thân thiện', 'Đổi điểm lấy phần quà hấp dẫn'],
    more: ['Hoàn thành bài tập, thử thách và đóng góp trên diễn đàn để tích điểm.', 'Mở khóa huy hiệu như “Người mở lời”, “Diễn giả nhí”, “Người lắng nghe”.', 'Dùng điểm tích lũy để đổi các phần quà từ dự án.'] },
  { title: 'Diễn đàn chia sẻ', img: 'act-forum.jpg',
    desc: 'Không gian trao đổi ẩn danh hoặc trực tiếp, nhận lời khuyên và kinh nghiệm từ các anh chị khóa trên.',
    points: ['Đăng bài ẩn danh an toàn', 'Hỏi đáp cùng anh chị khóa trên', 'Cộng đồng tích cực, được kiểm duyệt'],
    more: ['Chọn chế độ ẩn danh hoặc công khai khi đặt câu hỏi.', 'Nhận lời khuyên từ anh chị khóa trên và các bạn cùng khoa.', 'Nội dung được kiểm duyệt để giữ không gian lành mạnh, tôn trọng.'] },
];

const GALLERY = [
  { src: 'g-stage.jpg', cap: 'Buổi chia sẻ kỹ năng thuyết trình', cat: 'event' },
  { src: 'g-classroom.jpg', cap: 'Workshop luyện nói trước lớp', cat: 'class' },
  { video: 'eIho2S0ZahI', cap: 'Video: Cách nói để người khác muốn lắng nghe (TED)', cat: 'video' },
  { src: 'g-team.jpg', cap: 'Kết nối cộng đồng ULISers', cat: 'community' },
  { src: 'g-talk.jpg', cap: 'Thực hành trình bày ý tưởng', cat: 'event' },
  { src: 'g-students.jpg', cap: 'Giờ học tương tác', cat: 'class' },
  { src: 'g-group.jpg', cap: 'Thảo luận nhóm', cat: 'community' },
  { src: 'g-audience.jpg', cap: 'Đối diện khán giả', cat: 'event' },
  { video: 'Ks-_Mh1QhMc', cap: 'Video: Ngôn ngữ cơ thể và sự tự tin (TED)', cat: 'video' },
  { src: 'g-meeting.jpg', cap: 'Lắng nghe & phản hồi', cat: 'class' },
  { src: 'g-highfive.jpg', cap: 'Ăn mừng tiến bộ', cat: 'community' },
  { src: 'g-writing.jpg', cap: 'Chuẩn bị dàn ý bài nói', cat: 'class' },
  { src: 'g-notes.jpg', cap: 'Ghi chép tại sự kiện', cat: 'event' },
  { src: 'g-thinking.jpg', cap: 'Tự luyện tập trực tuyến', cat: 'class' },
];

// placeholder quotes in the style the brief asked for; replace with real feedback
const QUOTES = [
  { q: 'Website giúp mình có thêm những kiến thức và tình huống thực tế để luyện tập giao tiếp. Mình cảm thấy tự tin hơn khi trình bày ý kiến.', n: 'Minh Anh', r: 'Sinh viên năm nhất · Khoa NN&VH Anh' },
  { q: 'Trước đây mình rất sợ phát biểu trên lớp. Nhờ các thử thách nhỏ mỗi ngày, giờ mình đã dám giơ tay xung phong thuyết trình.', n: 'Thu Hà', r: 'Sinh viên năm hai · Khoa NN&VH Trung Quốc' },
  { q: 'Diễn đàn ẩn danh là nơi mình được hỏi những điều ngại nói ra, và nhận lời khuyên rất chân thành từ các anh chị khóa trên.', n: 'Đức Huy', r: 'Sinh viên năm nhất · Khoa NN&VH Hàn Quốc' },
  { q: 'Mình thích hệ thống huy hiệu – vừa vui vừa có động lực. Theo dõi tiến độ giúp mình thấy rõ mình đã thay đổi thế nào.', n: 'Phương Linh', r: 'Sinh viên năm ba · Khoa NN&VH Nhật Bản' },
];

/* ---------- Header, progress, active link, to-top ---------- */
const header = $('.header'), bar = $('.progress span'), toTop = $('#toTop');
const links = $$('.nav a');
const sections = links.map(a => $(a.hash));
function onScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle('scrolled', y > 30);
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  toTop.classList.toggle('show', y > 700);
  // nav order differs from page order, so pick the passed section closest to the top
  let cur = 0, best = -Infinity;
  sections.forEach((s, i) => { const t = s.getBoundingClientRect().top; if (t <= innerHeight * .35 && t > best) { best = t; cur = i; } });
  links.forEach((a, i) => a.classList.toggle('active', i === cur));
  if (!reduce) $$('[data-parallax]').forEach(el => { el.style.translate = `0 ${y * el.dataset.parallax}px`; });
}
addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
onScroll();
toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

const burger = $('#burger'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => setMenu(!nav.classList.contains('open'));
links.forEach(a => a.addEventListener('click', () => setMenu(false)));

/* ---------- Typed headline ---------- */
const PHRASES = ['phát biểu trước đám đông?', 'bắt chuyện với người lạ?', 'trình bày ý kiến của mình?', 'thuyết trình trên lớp?'];
const typed = $('#typed');
if (!reduce) (async function loop() {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (let i = 0; ; i = (i + 1) % PHRASES.length) {
    const p = PHRASES[i];
    for (let k = 0; k <= p.length; k++) { typed.textContent = p.slice(0, k); await wait(55); }
    await wait(1800);
    for (let k = p.length; k >= 0; k--) { typed.textContent = p.slice(0, k); await wait(25); }
    await wait(300);
  }
})();

/* ---------- Star field ---------- */
(() => {
  const c = $('#stars'), ctx = c.getContext('2d');
  let stars = [], w, h;
  const size = () => {
    w = c.width = c.offsetWidth * devicePixelRatio; h = c.height = c.offsetHeight * devicePixelRatio;
    stars = Array.from({ length: Math.round(w * h / 9000) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 * devicePixelRatio + .3, s: Math.random() * .3 + .05, p: Math.random() * 6.28 }));
  };
  size(); addEventListener('resize', size);
  const draw = t => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(t / 900 + s.p));
      ctx.fillStyle = s.r > 1.6 ? '#ffd463' : '#fff';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill();
      s.y -= s.s; if (s.y < 0) s.y = h;
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();

/* ---------- Reveal + counters ---------- */
$$('.cards .reveal, .stats .reveal').forEach((el, i) => el.style.setProperty('--d', `${(i % 4) * .12}s`));
const countUp = el => {
  const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, suf = el.dataset.suffix || '';
  const t0 = performance.now(), dur = 1800;
  const tick = t => {
    const k = Math.min((t - t0) / dur, 1), v = end * (1 - Math.pow(1 - k, 3));
    el.textContent = v.toFixed(dec).replace('.', ',') + suf;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  const n = $('[data-count]', e.target); if (n) countUp(n);
  io.unobserve(e.target);
}), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
const watch = () => $$('.reveal:not(.in)').forEach(el => io.observe(el));
watch();

/* ---------- Tilt cards ---------- */
if (!reduce && matchMedia('(hover: hover)').matches) $$('.tilt').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ---------- Activities tabs ---------- */
const panels = $('#panels'), tabs = $$('.tabs button');
panels.innerHTML = FEATURES.map((f, i) => `
  <div class="panel" role="tabpanel" id="panel-${i}" ${i ? 'hidden' : ''}>
    <div class="panel__img"><img src="assets/img/${f.img}" alt="${esc(f.title)}" loading="lazy"></div>
    <div class="panel__copy">
      <div class="panel__num">0${i + 1}</div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
      <ul class="panel__list">${f.points.map(p => `<li>${p}</li>`).join('')}</ul>
      <button class="btn btn--gold" data-more="${i}">Tìm hiểu thêm <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </div>
  </div>`).join('');
let tabIdx = 0, tabTimer;
const showTab = i => {
  tabIdx = i;
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
  $$('.panel', panels).forEach((p, k) => { p.hidden = k !== i; p.classList.toggle('enter', k === i); });
};
tabs.forEach((t, i) => {
  t.setAttribute('aria-controls', `panel-${i}`);
  t.onclick = () => { showTab(i); clearInterval(tabTimer); };
  t.onkeydown = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    const n = (i + d + tabs.length) % tabs.length; showTab(n); tabs[n].focus(); clearInterval(tabTimer);
  };
});
showTab(0);
if (!reduce) tabTimer = setInterval(() => showTab((tabIdx + 1) % FEATURES.length), 7000);
panels.addEventListener('mouseenter', () => clearInterval(tabTimer));

/* ---------- Modal ---------- */
const modal = $('#modal');
let lastFocus;
const openDialog = el => { lastFocus = document.activeElement; el.hidden = false; document.body.style.overflow = 'hidden'; $('[data-close]', el).focus(); };
const closeDialog = el => { el.hidden = true; document.body.style.overflow = ''; if (el.id === 'lightbox') $('#lbStage').innerHTML = ''; lastFocus?.focus({ preventScroll: true }); };
panels.addEventListener('click', e => {
  const b = e.target.closest('[data-more]'); if (!b) return;
  const f = FEATURES[b.dataset.more];
  $('#modalBody').innerHTML = `<img src="assets/img/${f.img}" alt=""><div class="m"><span class="eyebrow">Tính năng 0${+b.dataset.more + 1}</span>
    <h3 id="modalTitle">${f.title}</h3><p>${f.desc}</p><ol>${f.more.map(m => `<li>${m}</li>`).join('')}</ol>
    <a href="#contact" class="btn btn--gold" data-close>Đăng ký trải nghiệm</a></div>`;
  openDialog(modal);
});
$$('.modal, .lightbox').forEach(d => d.addEventListener('click', e => {
  if (e.target === d || e.target.closest('[data-close]')) closeDialog(d);
}));
addEventListener('keydown', e => {
  const open = $$('.modal, .lightbox').find(d => !d.hidden);
  if (!open) return;
  if (e.key === 'Escape') closeDialog(open);
  if (open.id === 'lightbox' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) lbGo(e.key === 'ArrowRight' ? 1 : -1);
});

/* ---------- Gallery: filter + pagination + lightbox ---------- */
const PER_PAGE = 8;
let filter = 'all', page = 0, view = [], lbIdx = 0;
const masonry = $('#masonry'), pager = $('#pager');
const thumb = g => g.video ? `https://img.youtube.com/vi/${g.video}/hqdefault.jpg` : `assets/img/${g.src}`;
function renderGallery() {
  view = GALLERY.filter(g => filter === 'all' || g.cat === filter);
  const pages = Math.ceil(view.length / PER_PAGE);
  page = Math.min(page, pages - 1);
  masonry.innerHTML = view.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((g, i) => `
    <button class="tile${g.video ? ' tile--video' : ''}" data-i="${page * PER_PAGE + i}" style="animation-delay:${i * .06}s" aria-label="Xem: ${esc(g.cap)}">
      <img src="${thumb(g)}" alt="${esc(g.cap)}" loading="lazy"><figcaption>${g.cap}</figcaption>
    </button>`).join('');
  pager.innerHTML = pages > 1 ? Array.from({ length: pages }, (_, k) => `<button class="${k === page ? 'on' : ''}" data-p="${k}" aria-label="Trang ${k + 1}"${k === page ? ' aria-current="page"' : ''}>${k + 1}</button>`).join('') : '';
}
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
  filter = b.dataset.filter; page = 0; renderGallery();
});
pager.onclick = e => {
  const b = e.target.closest('[data-p]'); if (!b) return;
  page = +b.dataset.p; renderGallery();
  $('#gallery').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
};
const lb = $('#lightbox');
function lbShow() {
  const g = view[lbIdx];
  $('#lbStage').innerHTML = (g.video
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${g.video}?autoplay=1&rel=0" title="${esc(g.cap)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
    : `<img src="assets/img/${g.src}" alt="${esc(g.cap)}">`) + `<figcaption>${g.cap} · ${lbIdx + 1}/${view.length}</figcaption>`;
}
const lbGo = d => { lbIdx = (lbIdx + d + view.length) % view.length; lbShow(); };
masonry.onclick = e => {
  const t = e.target.closest('.tile'); if (!t) return;
  lbIdx = +t.dataset.i; lbShow(); openDialog(lb);
};
$$('.lightbox__nav').forEach(b => b.onclick = () => lbGo(+b.dataset.dir));
renderGallery();

/* ---------- Intro video ---------- */
const player = $('#player'), video = $('video', player);
$('.player__play', player).onclick = () => video.play();
video.addEventListener('play', () => player.classList.add('playing'));
video.addEventListener('pause', () => player.classList.remove('playing'));

/* ---------- Testimonials slider ---------- */
const track = $('.slider__track'), dots = $('.slider__dots');
track.innerHTML = QUOTES.map(t => `
  <figure class="quote"><div class="stars" aria-label="5 sao">★★★★★</div>
    <blockquote>“${t.q}”</blockquote>
    <figcaption class="quote__who"><span class="avatar">${t.n.split(' ').map(w => w[0]).join('')}</span><span><b>${t.n}</b><small>${t.r}</small></span></figcaption>
  </figure>`).join('');
dots.innerHTML = QUOTES.map((_, i) => `<button aria-label="Đánh giá ${i + 1}"></button>`).join('');
const quotes = $$('.quote', track), dotBtns = $$('button', dots);
let qi = 0, qTimer;
const showQuote = i => {
  quotes.forEach((q, k) => { q.classList.toggle('out', k === qi && k !== i); q.classList.toggle('on', k === i); });
  qi = i; dotBtns.forEach((d, k) => d.classList.toggle('on', k === i));
};
const autoQuote = () => { clearInterval(qTimer); if (!reduce) qTimer = setInterval(() => showQuote((qi + 1) % QUOTES.length), 6000); };
dotBtns.forEach((d, i) => d.onclick = () => { showQuote(i); autoQuote(); });
$$('.slider__btn').forEach(b => b.onclick = () => { showQuote((qi + +b.dataset.dir + QUOTES.length) % QUOTES.length); autoQuote(); });
let sx = 0;
track.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 40) { showQuote((qi + (dx < 0 ? 1 : -1) + QUOTES.length) % QUOTES.length); autoQuote(); }
});
showQuote(0); autoQuote();

/* ---------- Form ---------- */
const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 4500); };
const form = $('#form');
const check = el => {
  const v = el.value.trim();
  const ok = v.length > 1 && (el.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v));
  el.closest('.field').classList.toggle('err', !ok);
  return ok;
};
$$('input, textarea', form).forEach(el => el.addEventListener('blur', () => el.value && check(el)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = $$('input, textarea', form);
  const bad = fields.filter(el => !check(el));
  if (bad.length) { bad[0].focus(); toast('Vui lòng kiểm tra lại các trường được đánh dấu.'); return; }
  const d = Object.fromEntries(new FormData(form));
  const body = `Họ và tên: ${d.name}\nEmail: ${d.email}\nKhoa và khóa học: ${d.faculty}\n\nNội dung đăng ký / nhu cầu:\n${d.message}`;
  location.href = `mailto:minhhoangtotuan@gmail.com?subject=${encodeURIComponent('[ULIS Speakout] Đăng ký tham gia – ' + d.name)}&body=${encodeURIComponent(body)}`;
  toast(`Cảm ơn ${d.name}! Hãy bấm Gửi trong ứng dụng email để hoàn tất đăng ký.`);
  form.reset();
});

$('#year').textContent = new Date().getFullYear();
