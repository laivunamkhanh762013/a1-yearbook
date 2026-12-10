/**
 * main.js — Restored from a1cvatt.vercel.app (baseline)
 * Patched: getImgUrl() for local assets/ folder
 * ============================================================
 */

// ====== DEBOUNCE UTILITY ======
function debounce(fn, ms) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}

// ====== FIREBASE INIT ======
let db = null;
if (typeof firebase !== 'undefined' && firebase.initializeApp) {
  try {
    firebase.initializeApp({
      apiKey:"AIzaSyAGk_PVH9MHzZ3HhgFVf7c1hdH1d-i9yhc",
      authDomain:"a1-chat-52003.firebaseapp.com",
      databaseURL:"https://a1-chat-52003-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId:"a1-chat-52003",
      storageBucket:"a1-chat-52003.firebasestorage.app",
      messagingSenderId:"690983023454",
      appId:"1:690983023454:web:ebeb8a12b11ffc46f715cf"
    });
    db = firebase.database();
  } catch (err) {
    console.warn('Firebase init warning:', err);
  }
}

// ====== IMAGE PATH HELPER (local patch) ======
function getImgUrl(path) {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('assets/') || path.startsWith('data:')) return path;
  return 'assets/' + path;
}

// ====== MEMBER DATA ======
let members = [
  {name:"Nguyễn Thùy Linh",      dob:"25/07/1998", nick:"Linhh Sử (GVCN)",                       img:"assets/Teacher.jpg"},
  {name:"Nguyễn Vũ Bảo An",      dob:"13/04/2013", nick:"Thiên Tài Tiếng Anh",                    img:"assets/NguyenVuBaoAn.jpg"},
  {name:"Phạm Thúy An",          dob:"06/06/2013", nick:"Đứa trẻ im lặng",                        img:"assets/PhamThuyAn.jpg"},
  {name:"Trần Ngọc Bảo An",      dob:"12/03/2013", nick:"Thiên tài Văn học",                      img:"assets/TranNgocBaoAn.jpg"},
  {name:"Lê Bảo Anh",            dob:"30/06/2013", nick:"Thiên tài Văn học",                      img:"assets/LeBaoAnh.jpg"},
  {name:"Nguyễn Tùng Bách",      dob:"06/01/2013", nick:"Thiên Tài Toán Học",                     img:"assets/NguyenTungBach.jpg"},
  {name:"Nguyễn Tùng Lâm",       dob:"04/05/2013", nick:"Tý",                                        img:"assets/NguyenTungLam.jpg"},
  {name:"Dương Thanh Bình",      dob:"12/12/2013", nick:"Thiên tài Toán học",                     img:"assets/DuongThanhBinh.jpg"},
  {name:"Nguyễn Ngọc Bảo Châu",  dob:"06/08/2013", nick:"Châu Chấu",                              img:"assets/NguyenNgocBaoChau.jpg"},
  {name:"Nguyễn Thùy Chi",       dob:"08/07/2013", nick:"Thiên Tài mọi môn",                      img:"assets/NguyenThuyChi.jpg"},
  {name:"Lê Nguyễn Thùy Dương",  dob:"05/04/2013", nick:"...",                                    img:"assets/LeNguyenThuyDuong.jpg"},
  {name:"Lê Ngân Hà",            dob:"06/10/2013", nick:"Cao thủ Guitar",                         img:"assets/LeNganHa.jpg"},
  {name:"Nguyễn Minh Hà",        dob:"06/12/2013", nick:"Thiên tài bóng đá",                      img:"assets/NguyenMinhHa.jpg"},
  {name:"Nguyễn Thanh Hà",       dob:"27/05/2013", nick:"Thiên tài Tiếng Anh",                    img:"assets/NguyenThanhHa.jpg"},
  {name:"Vũ Trung Hiếu",         dob:"16/07/2013", nick:"...",                                    img:"assets/VuTrungHieu.jpg"},
  {name:"Nguyễn Đình Phúc Hưng", dob:"15/04/2013", nick:"Lau sàn Hiphop - Hitler",                img:"assets/NguyenDinhPhucHung.jpg"},
  {name:"Lê Minh Khang",         dob:"07/01/2013", nick:"Thiên Tài Bóng Đá",                      img:"assets/LeMinhKhang.jpg"},
  {name:"Nguyễn Minh Khang",     dob:"24/08/2013", nick:"Thiên Tài Bóng Đá",                      img:"assets/NguyenMinhKhang.jpg"},
  {name:"Lại Vũ Nam Khánh",      dob:"07/06/2013", nick:"Thiên Tài IT",                           img:"assets/LaiVuNamKhanh.jpg"},
  {name:"Đỗ Khắc Nguyên Khôi",   dob:"22/02/2013", nick:"...",                                    img:"assets/DoKhacNguyenKhoi.jpg"},
  {name:"Trần Anh Khôi",         dob:"21/03/2013", nick:"Thiên Tài Sinh học",                     img:"assets/TranAnhKhoi.jpg"},
  {name:"Lê Trần Khánh Linh",    dob:"05/03/2013", nick:"Thiên Tài Tiếng Anh",                    img:"assets/LeTranKhanhLinh.jpg"},
  {name:"Ngô Gia Linh",          dob:"11/10/2013", nick:"Ngô Tổng - Thiên Tài mọi môn",           img:"assets/NgoGiaLinh.jpg"},
  {name:"Trần Gia Linh",         dob:"28/05/2013", nick:"Lớp Trưởng - Thiên tài Wushu / Vật lý",  img:"assets/TranGiaLinh.jpg"},
  {name:"Lê Duy Bảo Minh",       dob:"16/12/2013", nick:"Thiên Tài Tiếng Anh",                    img:"assets/LeDuyBaoMinh.jpg"},
  {name:"Vũ Đặng Hà My",         dob:"01/10/2013", nick:"Bongg",                                   img:"assets/VuDangHaMy.jpg"},
  {name:"Đàm Khánh Ngân",        dob:"30/12/2013", nick:"...",                                    img:"assets/DamKhanhNgan.jpg"},
  {name:"Phạm Tuấn Nghĩa",       dob:"08/05/2013", nick:"Thiên Tài Bóng Đá",                      img:"assets/PhamTuanNghia.jpg"},
  {name:"Phạm Bảo Ngọc",         dob:"25/12/2013", nick:"...",                                    img:"assets/PhamBaoNgoc.jpg"},
  {name:"Vũ Bảo Ngọc",           dob:"28/10/2013", nick:"...",                                    img:"assets/VuBaoNgoc.jpg"},
  {name:"Trần Khôi Nguyên",      dob:"03/09/2013", nick:"...",                                    img:"assets/TranKhoiNguyen.jpg"},
  {name:"Nguyễn Xuân Nhã",       dob:"21/11/2013", nick:"Thiên Tài Toán Học",                     img:"assets/NguyenXuanNha.jpg"},
  {name:"Vũ Xuân Phúc",          dob:"27/01/2013", nick:"Thiên Tài Bóng Đá",                      img:"assets/VuXuanPhuc.jpg"},
  {name:"Nguyễn Nhật Phương",    dob:"24/09/2013", nick:"Thiên Tài Vật lý",                       img:"assets/NguyenNhatPhuong.jpg"},
  {name:"Quản Bích Phượng",      dob:"05/04/2013", nick:"...",                                    img:"assets/QuanBichPhuong.jpg"},
  {name:"Phạm Huy Quang",        dob:"09/04/2013", nick:"...",                                    img:"assets/PhamHuyQuang.jpg"},
  {name:"Nguyễn Mạnh Quân",      dob:"14/08/2013", nick:"Thiên Tài Toán Học",                     img:"assets/NguyenManhQuan.jpg"},
  {name:"Trần Minh Quân",        dob:"07/01/2013", nick:"Thiên Tài Bóng Đá",                      img:"assets/TranMinhQuan.jpg"},
  {name:"Nguyễn Hương Thảo",     dob:"22/02/2013", nick:"Thiên Tài Tiếng Anh",                    img:"assets/NguyenHuongThao.jpg"},
  {name:"Phạm Anh Thư",          dob:"08/02/2013", nick:"Tiểu Thư Cao Quý✨ - Thiên Tài Tiếng Anh",img:"assets/PhamAnhThu.jpg"},
  {name:"Nguyễn Khánh Trang",    dob:"23/02/2013", nick:"Thiên tài Hóa Học",                      img:"assets/NguyenKhanhTrang.jpg"},
  {name:"Hoàng Cẩm Tú",          dob:"05/11/2013", nick:"...",                                    img:"assets/HoangCamTu.jpg"},
  {name:"Nguyễn Minh Tuấn",      dob:"14/02/2013", nick:"...",                                    img:"assets/NguyenMinhTuan.jpg"},
  {name:"Bùi Lâm Tuệ",           dob:"16/12/2013", nick:"Quái Vật Văn Văn Văn😈",                 img:"assets/BuiLamTue.jpg"},
  {name:"Bùi Thế Vinh",          dob:"19/09/2013", nick:"Thiên tài Tiếng Anh",                    img:"assets/BuiTheVinh.jpg"},
];

const moods = [
  {emoji:"😍",label:"Crush nặng 💘"},{emoji:"🤩",label:"Siêu ngầu!"},
  {emoji:"😂",label:"Hài vãi!"},{emoji:"😎",label:"Chill quá đi"},
  {emoji:"🥰",label:"Dễ thương vcl"},{emoji:"🤓",label:"Học giỏi ghê"},
  {emoji:"😴",label:"Buồn ngủ như An"},{emoji:"🔥",label:"Quá fire!"},
  {emoji:"🫡",label:"Xin chào!"},{emoji:"💀",label:"Chết vì cute"},{emoji:"🧠",label:"IQ cao vl=))"},
];
const randEmojis = ['🎲','🌟','🔥','💫','🎯','⚡','🌈','🎪','🎭','🦄'];
const timelineEvents = [
  {icon:"📅",text:"06/09/2025 — Bắt đầu lớp A1"},
  {icon:"📅",text:"03/11/2025 — Thi Giữa Học Kì I"},
  {icon:"🎉",text:"20/11/2025 — Ngày Nhà Giáo Việt Nam"},
  {icon:"🏃",text:"08/12/2025 — Hoạt động ngoại khóa lần 1"},
  {icon:"📅",text:"22/12/2025 — Thi Cuối Học Kì I"},
  {icon:"📅",text:"06/02/2026 — Hội Chợ Xuân"},
  {icon:"🌸",text:"08/03/2026 — Ngày dành cho 23 bạn nữ 💖"},
  {icon:"📅",text:"16/03/2026 — Thi Giữa Kì II"},
  {icon:"📅",text:"20/04/2026 — Thi Cuối Kì II"},
  {icon:"🏃",text:"04/05 – 28/05/2026 — Hoạt động ngoại khóa lần 2"},
  {icon:"🏫",text:"29/05/2026 — Tổng kết & Kết thúc năm học"},
  {icon:"☀️",text:"01/06/2026 — BẮT ĐẦU NGHỈ HÈ! 🎉"},
];

// ====== SCROLL REVEAL OBSERVER ======
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');ro.unobserve(e.target);} });
},{threshold:0.07});
function observeReveals() {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => ro.observe(el));
}

// ====== TIMELINE (Enhanced) ======
function renderTimeline(events) {
  const tlList = document.getElementById('timelineList');
  if (!tlList) return;
  tlList.innerHTML = '';
  events.forEach((e, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'tl-enhanced-item reveal';
    wrap.style.transitionDelay = (i * 0.07) + 's';
    const dot = document.createElement('div');
    dot.className = 'tl-enhanced-dot';
    const card = document.createElement('div');
    card.className = 'tl-enhanced-card';
    const dateMatch = e.text.match(/^(\d{2}\/\d{2}(?:\/\d{4})?)/);
    if (dateMatch) {
      const dateSpan = document.createElement('span');
      dateSpan.className = 'tl-enhanced-date';
      dateSpan.textContent = '📅 ' + dateMatch[1];
      card.appendChild(dateSpan);
      const textSpan = document.createElement('span');
      textSpan.className = 'tl-enhanced-text';
      textSpan.textContent = e.icon + ' ' + e.text.replace(dateMatch[0], '').trim();
      card.appendChild(textSpan);
    } else {
      const textSpan = document.createElement('span');
      textSpan.className = 'tl-enhanced-text';
      textSpan.textContent = e.icon + ' ' + e.text;
      card.appendChild(textSpan);
    }
    wrap.appendChild(dot);
    wrap.appendChild(card);
    tlList.appendChild(wrap);
  });
  if (typeof observeReveals === 'function') observeReveals();
}
renderTimeline(timelineEvents);

// ====== MEMBER CATEGORIES ======
const memberCategories = {
  'Nguyễn Thùy Linh':'other',
  'Nguyễn Vũ Bảo An':'english',
  'Phạm Thúy An':'english',
  'Trần Ngọc Bảo An':'literature',
  'Lê Bảo Anh':'literature',
  'Nguyễn Tùng Bách':'math',
  'Nguyễn Tùng Lâm':'sport',
  'Dương Thanh Bình':'math',
  'Nguyễn Ngọc Bảo Châu':'other',
  'Nguyễn Thùy Chi':'math',
  'Lê Nguyễn Thùy Dương':'other',
  'Lê Ngân Hà':'other',
  'Nguyễn Minh Hà':'sport',
  'Nguyễn Thanh Hà':'english',
  'Vũ Trung Hiếu':'other',
  'Nguyễn Đình Phúc Hưng':'english',
  'Lê Minh Khang':'sport',
  'Nguyễn Minh Khang':'sport',
  'Lại Vũ Nam Khánh':'it',
  'Đỗ Khắc Nguyên Khôi':'other',
  'Trần Anh Khôi':'khtn',
  'Lê Trần Khánh Linh':'english',
  'Ngô Gia Linh':'math',
  'Trần Gia Linh':'sport',
  'Lê Duy Bảo Minh':'english',
  'Vũ Đặng Hà My':'english',
  'Đàm Khánh Ngân':'other',
  'Phạm Tuấn Nghĩa':'sport',
  'Phạm Bảo Ngọc':'other',
  'Vũ Bảo Ngọc':'other',
  'Trần Khôi Nguyên':'other',
  'Nguyễn Xuân Nhã':'math',
  'Vũ Xuân Phúc':'sport',
  'Nguyễn Nhật Phương':'khtn',
  'Quản Bích Phượng':'other',
  'Phạm Huy Quang':'other',
  'Nguyễn Mạnh Quân':'math',
  'Trần Minh Quân':'sport',
  'Nguyễn Hương Thảo':'english',
  'Phạm Anh Thư':'english',
  'Nguyễn Khánh Trang':'khtn',
  'Hoàng Cẩm Tú':'other',
  'Nguyễn Minh Tuấn':'other',
  'Bùi Lâm Tuệ':'literature',
  'Bùi Thế Vinh':'english',
};
const catEmojis = {math:'🔢',literature:'📖',english:'🇬🇧',sport:'⚽',khtn:'🔬',it:'💻',other:'🌟'};
const catLabels = {math:'Toán',literature:'Văn',english:'Anh',sport:'Thể thao',khtn:'KHTN',it:'IT',other:'Khác'};

// ====== IMAGE AUTO-RETRY ======
const MAX_IMG_RETRIES = 3;
const PLACEHOLDER_URL = 'https://via.placeholder.com/160/0d0d14/ffffff?text=';
function retryImage(img) {
  if (img.src.includes('placeholder')) return;
  const retries = parseInt(img.dataset.retry || '0');
  if (retries < MAX_IMG_RETRIES) {
    img.dataset.retry = retries + 1;
    if (!img.dataset.originalSrc) img.dataset.originalSrc = img.src.split('?')[0];
    const delay = 1000 + (retries * 800);
    setTimeout(() => {
      img.src = img.dataset.originalSrc + '?t=' + Date.now() + '_' + retries;
      img.classList.add('img-retrying');
    }, delay);
  } else {
    img.classList.remove('img-loading', 'img-retrying');
    const initial = (img.alt || '?').charAt(0);
    img.src = PLACEHOLDER_URL + encodeURIComponent(initial);
  }
}
function onImageLoaded(img) {
  img.classList.remove('img-loading', 'img-retrying');
}
function retryFailedImages() {
  document.querySelectorAll('.member-card img[data-retry]').forEach(img => {
    if (img.src.includes('placeholder')) return;
    const isBroken = img.complete && img.naturalWidth === 0;
    if (isBroken) {
      img.dataset.retry = '0';
      img.classList.add('img-loading');
      const baseSrc = img.dataset.originalSrc || img.src.split('?')[0];
      img.dataset.originalSrc = baseSrc;
      img.src = baseSrc + '?t=' + Date.now() + '_retry';
    }
  });
  document.querySelectorAll('.navbar-avatar').forEach(img => {
    const isBroken = img.complete && img.naturalWidth === 0;
    if (isBroken) {
      const src = img.src.split('?')[0];
      img.src = src + '?t=' + Date.now();
      img.style.display = '';
    }
  });
}

// ====== MEMBERS GRID ======
// Chuyển lớp (chỉ Tùng Bách)
const transferredClassNames = ["Nguyễn Tùng Bách"];
// Chuyển trường (6 bạn còn lại)
const transferredSchoolNames = [
  "Phạm Tuấn Nghĩa", "Hoàng Cẩm Tú", "Phạm Bảo Ngọc",
  "Lê Bảo Anh", "Nguyễn Xuân Nhã", "Trần Gia Linh"
];
// Gộp lại để dùng chung (check highlight, profile badge...)
const transferredNames = [...transferredClassNames, ...transferredSchoolNames];

let studentMembers = members.slice(1);
const pickCount = {};
const MAX_PICK = 2;

// Update title count (exclude transferred)
const activeCount = members.length - transferredNames.length;
const TOTAL_MEMBERS = 44; // Tổng số thành viên lớp A1
const sectionTitle = document.querySelector('#members .section-title');
if (sectionTitle) {
  const studentCount = members.length - 1; // bỏ cô giáo
  sectionTitle.textContent = `👥 Danh sách thành viên (${studentCount} học sinh + 1 GVCN)`;
}
// Sync hero tag & stat card with real count
const heroTag = document.getElementById('heroMemberTag');
if (heroTag) heroTag.textContent = `👥 ${TOTAL_MEMBERS} Thành viên`;
const statCountEl = document.getElementById('statMemberCount');
if (statCountEl) statCountEl.textContent = TOTAL_MEMBERS;

// Danh sách học sinh mới chuyển vào
const newStudentNames = ["Vũ Đặng Hà My", "Nguyễn Tùng Lâm"];

// ====== SEARCH & FILTER PILLS (UNIFIED) ======
let activeMemberCategory = 'all';

function applyMemberFilters() {
  const searchInput = document.getElementById('searchInput');
  const kw = searchInput ? searchInput.value : '';
  const isEmpty = kw.length === 0;
  const searchLower = kw.toLowerCase().trim();
  let found = false;

  document.querySelectorAll('.member-card').forEach(card => {
    const name = card.dataset.name || '';
    const cat = card.dataset.category || 'other';
    const isTransferred = card.classList.contains('transferred-highlight');
    const nameEl = card.querySelector('.mc-name');

    const matchSearch = isEmpty || name.toLowerCase().includes(searchLower);
    let matchCat = (activeMemberCategory === 'all');
    if (activeMemberCategory === 'transferred') {
      matchCat = isTransferred;
    } else if (activeMemberCategory !== 'all') {
      matchCat = (cat === activeMemberCategory);
    }

    if (matchSearch && matchCat) {
      found = true;
      if (card.classList.contains('search-hidden')) {
        card.style.display = '';
        card.offsetHeight;
        card.classList.remove('search-hidden');
        card.classList.add('search-visible');
        setTimeout(() => card.classList.remove('search-visible'), 400);
      } else {
        card.classList.remove('search-hidden');
      }
      if (!isEmpty && searchLower && nameEl) {
        const safeKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp('(' + safeKw + ')', 'gi');
        nameEl.innerHTML = name.replace(regex, '<span class="highlight">$1</span>');
      } else if (nameEl) {
        nameEl.textContent = name;
      }
    } else {
      card.classList.add('search-hidden');
      setTimeout(() => {
        if (card.classList.contains('search-hidden')) {
          card.style.display = 'none';
        }
      }, 300);
    }
  });

  const noResultEl = document.getElementById('noResult');
  if (noResultEl) noResultEl.style.display = found ? 'none' : 'block';
}

const searchInputEl = document.getElementById('searchInput');
if (searchInputEl) {
  searchInputEl.addEventListener('input', applyMemberFilters);
}

const filterPillsContainer = document.getElementById('filterPillsWrap');
if (filterPillsContainer) {
  filterPillsContainer.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    filterPillsContainer.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeMemberCategory = pill.dataset.cat || 'all';
    applyMemberFilters();
  });
}

// Render all members in main grid with special highlight for transferred members
function renderMembersGrid(list) {
  const grid = document.getElementById('membersGrid');
  if (!grid) return;
  grid.innerHTML = '';
  list.forEach((m, i) => {
    const cat = m.category || memberCategories[m.name] || 'other';
    const isClass  = m.status === 'transferred_class' || transferredClassNames.includes(m.name);
    const isSchool = m.status === 'transferred_school' || transferredSchoolNames.includes(m.name);
    const isTransferred = isClass || isSchool;
    const isNew = m.status === 'new_student' || newStudentNames.includes(m.name);
    const card = document.createElement('div');
    card.className = `member-card reveal ${isTransferred ? 'transferred-highlight' : ''} ${isNew ? 'new-student-highlight' : ''}`;
    card.style.transitionDelay = Math.min(i * 0.02, 0.4) + 's';
    card.dataset.name = m.name;
    card.dataset.category = cat;
    const imgSrc = getImgUrl(m.img);
    const badgeHtml = isClass  ? '<div class="transferred-badge">🎓 Chuyển Lớp</div>'
                    : isSchool ? '<div class="transferred-badge">🎓 Chuyển Trường</div>'
                    : '';
    card.innerHTML = `
      ${badgeHtml}
      ${isNew ? '<div class="new-student-badge">✨ Học Sinh Mới</div>' : ''}
      <img src="${imgSrc}" loading="lazy" data-retry="0" onerror="retryImage(this)" onload="onImageLoaded(this)" alt="${m.name}" class="img-loading">
      <div class="mc-name">${m.name}</div>
      <div class="mc-dob">${m.dob}</div>
      ${m.nick ? `<div class="mc-nick">${m.nick}</div>` : ''}
      <div class="cat-badge">${catEmojis[cat] || '🌟'} ${catLabels[cat] || 'Khác'}</div>
    `;
    card.addEventListener('click', () => openProfile(m));
    grid.appendChild(card);
  });
  observeReveals();
  if (typeof applyMemberFilters === 'function') applyMemberFilters();
}
renderMembersGrid(members);
observeReveals();

// ====== ASYNC DATA HYDRATION ======
(async function hydrateData() {
  if (typeof fetch !== 'function' || window.location.protocol === 'file:') return;
  try {
    const [memRes, tlRes] = await Promise.all([
      fetch('data/members.json').catch(() => null),
      fetch('data/timeline.json').catch(() => null)
    ]);
    if (memRes && memRes.ok) {
      const data = await memRes.json();
      if (Array.isArray(data) && data.length > 0) {
        members = data;
        studentMembers = members.slice(1);
        renderMembersGrid(members);
      }
    }
    if (tlRes && tlRes.ok) {
      const tlData = await tlRes.json();
      if (Array.isArray(tlData) && tlData.length > 0) {
        renderTimeline(tlData);
      }
    }
  } catch (err) {
    console.warn('Hydration error:', err);
  }
})();



// Sticky search (debounced)
(function() {
  const searchWrap = document.querySelector('.search-wrap');
  const membersSection = document.getElementById('members');
  if (!searchWrap || !membersSection) return;
  const onScroll = debounce(() => {
    const rect = membersSection.getBoundingClientRect();
    searchWrap.classList.toggle('sticky', rect.top <= 0);
  }, 30);
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ====== PROFILE ======
function openProfile(m) {
  const defaultInner = document.getElementById('profileInner');
  const devCard = document.getElementById('devProfileCard');

  if (m.name === 'Lại Vũ Nam Khánh') {
    if (defaultInner) defaultInner.style.display = 'none';
    if (devCard) devCard.style.display = 'block';
    if (typeof window.startDevSpotify === 'function') window.startDevSpotify();
  } else {
    if (typeof window.stopDevSpotify === 'function') window.stopDevSpotify();
    if (devCard) devCard.style.display = 'none';
    if (defaultInner) defaultInner.style.display = 'flex';

    const mood = moods[Math.floor(Math.random()*moods.length)];
    document.getElementById('pName').textContent = m.name;
    document.getElementById('pDob').textContent  = '🎂 Ngày sinh: '+m.dob;
    document.getElementById('pNick').textContent = '✨ Biệt danh: '+(m.nick||'...');

    const isClass  = transferredClassNames.includes(m.name);
    const isSchool = transferredSchoolNames.includes(m.name);
    const isNew    = newStudentNames.includes(m.name);

    // Badge dưới tên trong profile info
    const badgeEl = document.getElementById('pBadge');
    if (badgeEl) {
      if (isClass)       badgeEl.textContent = '🎓 Đã chuyển lớp – từng là thành viên A1';
      else if (isSchool) badgeEl.textContent = '🎓 Đã chuyển trường – từng là thành viên A1';
      else if (isNew)    badgeEl.textContent = '🌟 Học sinh mới – thành viên A1 – THCS CVA';
      else               badgeEl.textContent = '🎯 Thành viên lớp A1 – THCS CVA';
    }

    // Badge góc trái trên profile modal
    const statusBadge = document.getElementById('profileStatusBadge');
    if (statusBadge) {
      if (isClass) {
        statusBadge.style.display = 'block';
        statusBadge.className = 'profile-status-badge profile-status-class';
        statusBadge.textContent = '🎓 Chuyển Lớp';
      } else if (isSchool) {
        statusBadge.style.display = 'block';
        statusBadge.className = 'profile-status-badge profile-status-school';
        statusBadge.textContent = '🎓 Chuyển Trường';
      } else if (isNew) {
        statusBadge.style.display = 'block';
        statusBadge.className = 'profile-status-badge profile-status-new';
        statusBadge.textContent = '✨ Học Sinh Mới';
      } else {
        statusBadge.style.display = 'none';
        statusBadge.className = '';
        statusBadge.textContent = '';
      }
    }

    // Đổi màu viền + glow của profile-inner
    if (defaultInner) {
      defaultInner.classList.remove('theme-class','theme-school','theme-new','theme-default');
      if (isClass)       defaultInner.classList.add('theme-class');
      else if (isSchool) defaultInner.classList.add('theme-school');
      else if (isNew)    defaultInner.classList.add('theme-new');
      else               defaultInner.classList.add('theme-default');
    }

    const img = document.getElementById('pImg');
    img.src = getImgUrl(m.img);
    img.onerror = ()=>{ img.src='https://via.placeholder.com/200/0d0d14/ffffff?text=?'; };
    document.getElementById('pMood').innerHTML = `<span style="font-size:52px;display:block;margin:4px 0;">${mood.emoji}</span><span style="font-size:14px;color:var(--muted);">${mood.label}</span>`;
    const emo = document.getElementById('profileEmoji');
    emo.textContent=mood.emoji; emo.style.display='block'; emo.style.animation='none'; emo.offsetHeight;
    emo.style.animation='emojiPop 0.5s ease both';
    setTimeout(()=>{emo.style.display='none';},1200);
  }

  const modal = document.getElementById('profileModal');
  modal.style.display='flex'; modal.offsetHeight; modal.classList.add('open');
}
function closeProfile() {
  if (typeof window.stopDevSpotify === 'function') window.stopDevSpotify();
  const modal=document.getElementById('profileModal'); modal.classList.remove('open');
  setTimeout(()=>{modal.style.display='none';},300);
}
document.getElementById('closeProfile').onclick = closeProfile;
const closeDevProfileBtn = document.getElementById('closeDevProfile');
if (closeDevProfileBtn) closeDevProfileBtn.onclick = closeProfile;
const copyDevZaloBtn = document.getElementById('copyDevZaloBtn');
if (copyDevZaloBtn) {
  let zaloResetTimer = null;
  copyDevZaloBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const num = '0964976083';
    const markCopied = () => {
      copyDevZaloBtn.textContent = 'Đã copy ✓';
      copyDevZaloBtn.classList.add('copied');
      clearTimeout(zaloResetTimer);
      zaloResetTimer = setTimeout(() => {
        copyDevZaloBtn.textContent = 'Copy';
        copyDevZaloBtn.classList.remove('copied');
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(num).then(markCopied).catch(() => {
        const tmp = document.createElement('textarea');
        tmp.value = num;
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand('copy'); markCopied(); } catch (_) {}
        document.body.removeChild(tmp);
      });
    } else {
      const tmp = document.createElement('textarea');
      tmp.value = num;
      document.body.appendChild(tmp);
      tmp.select();
      try { document.execCommand('copy'); markCopied(); } catch (_) {}
      document.body.removeChild(tmp);
    }
  });
}

// ====== DEV SPOTIFY MINI (8 Tracks + 3s Lyrics) ======
(function initDevSpotify() {
  const tracks = [
    {
      title: 'Bông Hoa Đẹp Nhất',
      artist: 'Quân A.P',
      cover: 'assets/covers/bong-hoa-dep-nhat.jpg',
      cur: '1:42', dur: '4:02', pct: '42%',
      lyrics: [
        '“Vì em không yêu anh như anh yêu em”',
        '“Vì em xem anh chỉ là nhất thời”',
        '“Người mới chơi vơi như anh, làm sao anh mơ có em”'
      ]
    },
    {
      title: 'Ai Là Người Thương Em?',
      artist: 'Quân A.P',
      cover: 'assets/covers/ai-la-nguoi-thuong-em.jpg',
      cur: '2:05', dur: '4:18', pct: '50%',
      lyrics: [
        '“Người con gái anh từng yêu sao rồi? Có một mình đi dưới mưa lúc buồn?”',
        '“Em nói bên anh qua bao nơi em cảm thấy rất nhẹ nhàng — vậy giờ ai là người cho em yên bình?”',
        '“Quên hết bao năm đi bên em anh thật không thể làm được, người mình thương giờ chẳng nhớ tên anh rồi...”'
      ]
    },
    {
      title: 'chẳng giống giáng sinh',
      artist: 'Lu, Willistic, datfitzx',
      cover: 'assets/covers/chang-giong-giang-sinh.jpg',
      cur: '1:18', dur: '3:36', pct: '36%',
      lyrics: [
        '“Phố lên đèn, soi màn mưa rơi — đông về khắp nơi mà thiếu hơi ấm ở bên em...”',
        '“Nếu em thiếu anh cạnh bên, Giáng Sinh chẳng giống Giáng Sinh, chỉ có em một mình...”',
        '“Chẳng khoảng cách nào mong manh hơn hai màn hình di động...”'
      ]
    },
    {
      title: 'vết thương',
      artist: 'Fishy',
      cover: 'assets/covers/vet-thuong.jpg',
      cur: '1:10', dur: '3:24', pct: '34%',
      lyrics: [
        '“Và anh chỉ muốn ở trong cơn mơ không muốn tỉnh dậy, vì quá chán ghét cái thứ hạnh phúc quanh em hằng ngày...”',
        '“Và tình yêu kia vụt tắt like a city in the night, anh cầm đôi tay để níu giữ nhưng không thấy em ở lại...”',
        '“Anh biết là sẽ đau khi thấy em buồn sầu, đợi chờ là sẽ lâu ta chẳng thể giống như ngày đầu...”'
      ]
    },
    {
      title: 'One More Time',
      artist: 'Hngle, Zer Nguyễn',
      cover: 'assets/covers/one-more-time.jpg',
      cur: '1:25', dur: '3:12', pct: '45%',
      lyrics: [
        '“I did my best to not think of you — it was like a test and I didn’t make it through...”',
        '“So baby just this one time, just one more chance — I won’t let you down, I need you in my life...”',
        '“I’m always if you need, I’ll be the bandage if you bleed...”'
      ]
    },
    {
      title: 'Buông',
      artist: 'Hngle',
      cover: 'assets/covers/buong.jpg',
      cur: '1:54', dur: '3:45', pct: '51%',
      lyrics: [
        '“Từ giờ anh sẽ xóa đi hết kỉ niệm, anh sẽ quên hết thứ anh đã tin...”',
        '“Nhìn em vui hạnh phúc bên ai rồi mà sao tim anh chẳng đành...”',
        '“Nếu mai này em tìm được hạnh phúc, hãy chậm lại một phút để lắng nghe nhau thêm...”'
      ]
    },
    {
      title: 'Ur Last',
      artist: 'Hngle, 1Sebt',
      cover: 'assets/covers/ur-last.jpg',
      cur: '0:58', dur: '2:56', pct: '33%',
      lyrics: [
        '“If I have to tell you bout my feeling, thì anh chỉ một lòng muốn đến bên để nhìn rõ hơn...”',
        '“Though I’m not the first one taking you home, but I will be the last one, last drive for u...”',
        '“Baby it’s you, make my heart beat, make me feel complete...”'
      ]
    },
    {
      title: 'Tim Em (feat. Bảo Anh)',
      artist: 'Hngle, Bảo Anh',
      cover: 'assets/covers/tim-em.jpg',
      cur: '1:33', dur: '3:48', pct: '41%',
      lyrics: [
        '“Đi khắp thiên hà, anh vẫn sẽ bước đi để kiếm em — nỗi nhớ nay dường như đang nuốt lấy anh vào màn đêm...”',
        '“Dù cho em đã có thêm ai rồi, chẳng còn cần anh đâu...”',
        '“Từ giờ em không phiền anh nữa, anh cũng không cần chờ em nữa...”'
      ]
    }
  ];

  let trackIdx = 0;
  let lyricIdx = 0;
  let timer = null;

  const imgEl = document.getElementById('dbAlbumImg');
  const nameEl = document.getElementById('dbTrackName');
  const artistEl = document.getElementById('dbTrackArtist');
  const counterEl = document.getElementById('dbTrackCounter');
  const lyricEl = document.getElementById('dbLyricText');
  const fillEl = document.getElementById('dbProgressFill');
  const curEl = document.getElementById('dbTimeCur');
  const durEl = document.getElementById('dbTimeDur');
  const prevBtn = document.getElementById('dbPrevTrack');
  const nextBtn = document.getElementById('dbNextTrack');
  const albumWrap = document.getElementById('dbAlbumWrap');

  function renderTrack() {
    const t = tracks[trackIdx];
    if (!t) return;
    if (imgEl) { imgEl.src = t.cover; imgEl.alt = t.title + ' — ' + t.artist; }
    if (nameEl) nameEl.textContent = t.title;
    if (artistEl) artistEl.textContent = t.artist;
    if (counterEl) counterEl.textContent = (trackIdx + 1) + ' / ' + tracks.length;
    if (fillEl) fillEl.style.width = t.pct;
    if (curEl) curEl.textContent = t.cur;
    if (durEl) durEl.textContent = t.dur;
    if (lyricEl) lyricEl.textContent = t.lyrics[lyricIdx % t.lyrics.length];
  }

  function stepLyric() {
    const t = tracks[trackIdx];
    if (!t || !lyricEl) return;
    const nextLyricIdx = lyricIdx + 1;
    const advancingTrack = nextLyricIdx >= t.lyrics.length;
    lyricEl.classList.add('fading');
    setTimeout(() => {
      if (advancingTrack) {
        trackIdx = (trackIdx + 1) % tracks.length;
        lyricIdx = 0;
        renderTrack();
      } else {
        lyricIdx = nextLyricIdx;
        lyricEl.textContent = t.lyrics[lyricIdx];
      }
      lyricEl.classList.remove('fading');
    }, 200);
  }

  function switchTrack(delta) {
    trackIdx = (trackIdx + delta + tracks.length) % tracks.length;
    lyricIdx = 0;
    renderTrack();
    if (timer) {
      clearInterval(timer);
      timer = setInterval(stepLyric, 5000);
    }
  }

  window.startDevSpotify = function() {
    renderTrack();
    if (timer) clearInterval(timer);
    timer = setInterval(stepLyric, 5000);
  };

  window.stopDevSpotify = function() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); switchTrack(-1); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); switchTrack(1); });
  if (albumWrap) albumWrap.addEventListener('click', (e) => { e.stopPropagation(); switchTrack(1); });
})();
document.getElementById('profileModal').addEventListener('click',e=>{if(e.target===document.getElementById('profileModal'))closeProfile();});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('profileModal').classList.contains('open')) {
    closeProfile();
  }
});
function openProfileByName(name){const m=members.find(m=>m.name===name);if(m)openProfile(m);}

// ====== ZOOM ======
function openZoom(src) {
  const modal = document.getElementById('zoomModal');
  const img = document.getElementById('zoomImg');
  const spinner = document.getElementById('zoomSpinner');
  spinner.classList.add('visible');
  img.classList.remove('loaded');
  img.classList.add('loading');
  img.src = src;
  modal.style.display = 'flex';
  modal.offsetHeight;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}
if (document.getElementById('zoomImg')) {
  document.getElementById('zoomImg').addEventListener('load', function() {
    const spinner = document.getElementById('zoomSpinner');
    if (spinner) spinner.classList.remove('visible');
    this.classList.remove('loading');
    this.classList.add('loaded');
  });
  document.getElementById('zoomImg').addEventListener('error', function() {
    const spinner = document.getElementById('zoomSpinner');
    if (spinner) spinner.classList.remove('visible');
    this.classList.remove('loading');
    this.classList.add('loaded');
  });
}
function closeZoom() {
  const modal = document.getElementById('zoomModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => { modal.style.display = 'none'; }, 500);
}
if (document.getElementById('zoomModal')) {
  document.getElementById('zoomModal').addEventListener('click', function(e) {
    if (e.target === this) closeZoom();
  });
  document.getElementById('zoomCloseBtn').addEventListener('click', closeZoom);
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && document.getElementById('zoomModal').classList.contains('active')) {
      closeZoom();
    }
  });
}

// ====== RANDOM MEMBER ======
let spinning=false, chosenMember=null;
function getPool(){
  // Exclude transferred members (chuyển lớp & chuyển trường) and teacher
  const eligible = studentMembers.filter(m => !transferredNames.includes(m.name));
  const pool = eligible.filter(m => (pickCount[m.name] || 0) < MAX_PICK);
  if(pool.length === 0){
    eligible.forEach(m => pickCount[m.name] = 0);
    return eligible.slice();
  }
  return pool;
}
function showMember(m){
  const ri=document.getElementById('randImg');
  ri.src=getImgUrl(m.img); // patch: fix local assets/ path
  ri.style.display='block';
  ri.onerror=()=>{ri.style.display='none';};
  document.getElementById('randEmoji').textContent=randEmojis[Math.floor(Math.random()*randEmojis.length)];
  document.getElementById('randName').textContent=m.name;
  document.getElementById('randDob').textContent='🎂 '+m.dob;
  document.getElementById('randNick').textContent='✨ '+(m.nick||'...');
}
function pickRandom(){
  if(spinning)return; spinning=true;
  const btn=document.getElementById('btnRandom'),card=document.getElementById('randCard'),status=document.getElementById('spinStatus');
  btn.disabled=true; btn.textContent='⏳ Đang quay...'; card.classList.add('spinning');
  const duration=5000,interval=110; let elapsed=0;
  const flick=setInterval(()=>{
    elapsed+=interval;
    const pool=getPool(), tmp=pool[Math.floor(Math.random()*pool.length)];
    const ri=document.getElementById('randImg'); ri.src=getImgUrl(tmp.img); ri.style.display='block'; ri.onerror=()=>{ri.style.display='none';};
    document.getElementById('randName').textContent=tmp.name;
    document.getElementById('randEmoji').textContent=randEmojis[Math.floor(Math.random()*randEmojis.length)];
    const rem=Math.max(0,Math.ceil((duration-elapsed)/1000));
    status.textContent=rem>0?`⏳ ${rem}s...`:'';
    if(elapsed>=duration){
      clearInterval(flick);
      const finalPool=getPool();
      chosenMember=finalPool[Math.floor(Math.random()*finalPool.length)];
      pickCount[chosenMember.name]=(pickCount[chosenMember.name]||0)+1;
      card.classList.remove('spinning'); card.classList.add('reveal');
      showMember(chosenMember); status.textContent='🎉 Kết quả!';
      setTimeout(()=>{card.classList.remove('reveal');status.textContent='';},700);
      btn.disabled=false; btn.textContent='🔀 Random lại'; spinning=false;
    }
  },interval);
}
function handleRandCardClick() {
  if (!spinning && chosenMember) openProfile(chosenMember);
}
window.handleRandCardClick = handleRandCardClick;
document.getElementById('btnRandom').addEventListener('click', pickRandom);
document.getElementById('randCard').addEventListener('click', handleRandCardClick);
document.getElementById('randImg').style.display = 'none';

// ====== LOADING SCREEN ======
(function(){
  const MIN_DISPLAY_TIME = 1000; // hiệu ứng chạy ít nhất 1 giây
  const start = Date.now();
  let p=0;
  const bar=document.getElementById('loadBar'),screen=document.getElementById('loadingScreen');
  if(!screen) return;
  const hideScreen = () => {
    screen.style.opacity='0';
    screen.style.pointerEvents='none';
    setTimeout(()=>{
      screen.style.display='none';
      if (typeof checkBirthday === 'function') checkBirthday();
    }, 500);
  };
  const iv=setInterval(()=>{
    p+=Math.random()*22;
    if(bar) bar.style.width=p+'%';
    if(p>=100){
      if(bar) bar.style.width='100%';
      clearInterval(iv);
      // Chỉ ẩn sau MIN_DISPLAY_TIME nhưng tối đa 2s để không quá chậm
      const elapsed = Date.now() - start;
      const waitTime = Math.max(MIN_DISPLAY_TIME - elapsed, 120);
      setTimeout(hideScreen, waitTime);
    }
  }, 45);
  // Dự phòng: tối đa 1.5s thì ẩn luôn
  setTimeout(hideScreen, 1500);
})();

// ====== BIRTHDAY ======
const confettiColors = ['#ff6b6b','#ffd700','#4ade80','#00e5ff','#a78bfa','#ff6b6b','#ff9a3c','#f472b6','#34d399','#60a5fa'];

function spawnConfetti(count = 60) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    const left = Math.random() * 100;
    const size = 6 + Math.random() * 8;
    const dur = 2.5 + Math.random() * 2.5;
    const rot = 360 + Math.random() * 720;
    const delay = Math.random() * 1.5;
    const shapes = ['50%','0','30% 0 0'];
    const br = shapes[Math.floor(Math.random() * shapes.length)];
    piece.style.cssText = `left:${left}%;width:${size}px;height:${size}px;background:${color};border-radius:${br};--fall-dur:${dur}s;--rot:${rot}deg;animation-delay:${delay}s;`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), (dur + delay) * 1000 + 100);
  }
}

function checkBirthday() {
  const today = new Date();
  const todayStr = String(today.getDate()).padStart(2,'0') + '/' + String(today.getMonth()+1).padStart(2,'0');
  const birthdayMember = members.find(m => {
    if (!m.dob || m.dob === '🔐...') return false;
    const parts = m.dob.split('/');
    if (parts.length < 2) return false;
    return (parts[0].padStart(2,'0') + '/' + parts[1].padStart(2,'0')) === todayStr;
  });
  if (!birthdayMember) return;
  const overlay = document.getElementById('birthdayOverlay');
  const nameEl = document.getElementById('birthdayName');
  const nickEl = document.getElementById('birthdayNick');
  const dobEl = document.getElementById('birthdayDob');
  const ageEl = document.getElementById('birthdayAge');
  const avatarEl = document.getElementById('birthdayAvatar');
  const msgEl = document.getElementById('birthdayMsg');
  
  const parts = birthdayMember.dob.split('/');
  const birthYear = parseInt(parts[2]);
  const age = isNaN(birthYear) ? '' : (new Date().getFullYear() - birthYear);
  
  if (nameEl) nameEl.textContent = birthdayMember.name;
  if (nickEl) nickEl.textContent = birthdayMember.nick && birthdayMember.nick !== '...' ? `✨ ${birthdayMember.nick}` : '🌟 Thành viên Tập thể A1';
  if (dobEl) dobEl.textContent = `📅 ${birthdayMember.dob}`;
  if (ageEl) ageEl.textContent = age ? `🎂 ${age} tuổi` : '🎂 Sinh nhật hôm nay';
  if (avatarEl) {
    avatarEl.src = getImgUrl(birthdayMember.img);
    avatarEl.alt = birthdayMember.name;
  }
  if (msgEl) {
    msgEl.innerHTML = `🎉 Chúc mừng sinh nhật <strong>${birthdayMember.name}</strong>! 🎂 Chúc bạn tuổi mới luôn ngập tràn niềm vui, học thật giỏi và tỏa sáng rực rỡ cùng đại gia đình A1 nhé! 💖✨`;
  }
  
  birthdayMemberCache = birthdayMember;
  overlay.classList.add('active');
  spawnConfetti(60);
}

document.getElementById('birthdayClose').addEventListener('click', () => {
  document.getElementById('birthdayOverlay').classList.remove('active');
});
document.getElementById('birthdayOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('birthdayOverlay')) {
    document.getElementById('birthdayOverlay').classList.remove('active');
  }
});

let birthdayMemberCache = null;
document.getElementById('birthdayName').addEventListener('click', function() {
  if (birthdayMemberCache) {
    document.getElementById('birthdayOverlay').classList.remove('active');
    openProfileByName(birthdayMemberCache.name);
  }
});
const birthdayAvatar = document.getElementById('birthdayAvatar');
if (birthdayAvatar) {
  birthdayAvatar.addEventListener('click', function() {
    if (birthdayMemberCache) {
      document.getElementById('birthdayOverlay').classList.remove('active');
      openProfileByName(birthdayMemberCache.name);
    }
  });
}

// CLICK CREATOR & TESTER AVATARS → OPEN PROFILE
const creatorAvatar = document.getElementById('creatorAvatar');
const testerAvatar = document.getElementById('testerAvatar');
if (creatorAvatar) {
  creatorAvatar.addEventListener('click', function() {
    openProfileByName('Phạm Thúy An');
  });
}
if (testerAvatar) {
  testerAvatar.addEventListener('click', function() {
    openProfileByName('Lại Vũ Nam Khánh');
  });
}

// ====== BACK TO TOP ======
(function(){
  const btn = document.getElementById('backToTop');
  if(!btn) return;
  btn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  const onScroll = debounce(() => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, 50);
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ====== SCROLL PROGRESS BAR ======
(function(){
  const bar = document.getElementById('scrollProgress');
  if(!bar) return;
  let ticking = false;
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = pct + '%';
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });
  updateProgress();
})();

// ====== UNIFIED COSMIC CANVAS (Stars + Particle Network - Tối ưu hiệu năng) ======
(function(){
  const canvas = document.getElementById('particleCanvas');
  if(!canvas) return;

  // Tự động tắt trên điện thoại hoặc máy cấu hình yếu để tiết kiệm pin và chống giật lag
  const isLowEnd = window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
  if (isLowEnd) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  let particles = [];
  let stars = [];
  let mouseX = -1000, mouseY = -1000;
  let animId = null;
  const PARTICLE_COUNT = 14;
  const STAR_COUNT = 22;
  const CONNECT_DIST = 90;
  const MOUSE_CONNECT_DIST = 110;
  const STAR_COLORS = ['#00f5d4','#8b5cf6','#f43f8e','#f59e0b','#ffffff'];
  let dpr = 1;
  let displayW = window.innerWidth;
  let displayH = window.innerHeight;

  function resize() {
    displayW = window.innerWidth;
    displayH = window.innerHeight;
    dpr = 1;
    canvas.width = displayW * dpr;
    canvas.height = displayH * dpr;
    canvas.style.width = displayW + 'px';
    canvas.style.height = displayH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initParticles();
    initStars();
  }
  const debouncedResize = debounce(resize, 200);
  window.addEventListener('resize', debouncedResize, { passive: true });

  function getW() { return displayW; }
  function getH() { return displayH; }

  class Star {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * getW();
      this.y = Math.random() * getH();
      this.r = Math.random() * 1.2 + 0.3;
      this.a = Math.random();
      this.speed = (0.2 + Math.random() * 0.4) * (Math.random() < 0.5 ? -1 : 1);
      this.c = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
    }
    update(dt) {
      this.a += this.speed * dt;
      if (this.a <= 0.08) { this.a = 0.08; this.speed = Math.abs(this.speed); }
      else if (this.a >= 0.95) { this.a = 0.95; this.speed = -Math.abs(this.speed); }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.c;
      ctx.globalAlpha = this.a * 0.7;
      ctx.fill();
    }
  }

  function initStars() {
    stars = [];
    for(let i = 0; i < STAR_COUNT; i++) {
      stars.push(new Star());
    }
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * getW();
      this.y = Math.random() * getH();
      this.vx = (Math.random() - 0.5) * 0.55;
      this.vy = (Math.random() - 0.5) * 0.55;
      this.radius = 1.1 + Math.random() * 1.6;
      this.alpha = 0.3 + Math.random() * 0.45;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      const w = getW();
      const h = getH();
      if(this.x < 0 || this.x > w) this.vx *= -1;
      if(this.y < 0 || this.y > h) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 229, 255, ' + this.alpha + ')';
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for(let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    for(let i = 0; i < particles.length; i++) {
      for(let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if(dist < CONNECT_DIST) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(0, 229, 255, ' + (1 - dist / CONNECT_DIST) * 0.18 + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function drawMouseConnection() {
    if (mouseX < 0 || mouseY < 0) return;
    for(let i = 0; i < particles.length; i++) {
      const dx = particles[i].x - mouseX;
      const dy = particles[i].y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if(dist < MOUSE_CONNECT_DIST) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouseX, mouseY);
        ctx.strokeStyle = 'rgba(255, 215, 0, ' + (1 - dist / MOUSE_CONNECT_DIST) * 0.35 + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  let isPaused = false;
  let isCanvasInView = true;
  let isScrolling = false;
  let scrollEndTimer = null;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => { isCanvasInView = e.isIntersecting; });
    }, { threshold: 0.05 }).observe(canvas);
  }

  let lastFrameTime = 0;
  let lastTime = performance.now();
  function animate(now) {
    if (isPaused || !isCanvasInView || isScrolling || document.body.classList.contains('swarm-rebuilding')) {
      lastTime = now;
      animId = requestAnimationFrame(animate);
      return;
    }
    if (now - lastFrameTime < 33) {
      animId = requestAnimationFrame(animate);
      return;
    }
    lastFrameTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    ctx.clearRect(0, 0, displayW, displayH);
    ctx.globalAlpha = 1;
    stars.forEach(s => { s.update(dt); s.draw(); });
    ctx.globalAlpha = 1;
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    drawMouseConnection();
    animId = requestAnimationFrame(animate);
  }

  window.addEventListener('scroll', () => {
    isScrolling = true;
    clearTimeout(scrollEndTimer);
    scrollEndTimer = setTimeout(() => {
      isScrolling = false;
      lastTime = performance.now();
    }, 220);
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    isPaused = document.hidden;
    if (!isPaused) lastTime = performance.now();
  });

  document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });
  document.addEventListener('mouseleave', () => { mouseX = -1000; mouseY = -1000; }, { passive: true });
  document.addEventListener('touchmove', (e) => { const touch = e.touches[0]; if(touch) { mouseX = touch.clientX; mouseY = touch.clientY; } }, { passive: true });
  document.addEventListener('touchend', () => { mouseX = -1000; mouseY = -1000; }, { passive: true });

  resize();
  animId = requestAnimationFrame(animate);
})();

// ====== HAMBURGER MENU ======
(function(){
  const btn = document.getElementById('hamburgerBtn');
  const overlay = document.getElementById('mobileOverlay');
  if (!btn || !overlay) return;
  btn.addEventListener('click', () => {
    const isActive = !btn.classList.contains('active');
    btn.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = isActive ? 'hidden' : '';
  });
  overlay.querySelectorAll('[data-close-overlay]').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      btn.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
})();

// ====== CURSOR GLOW (GPU Transform Throttled) ======
(function(){
  const glow = document.getElementById('cursorGlow');
  if (!glow || 'ontouchstart' in window) return;
  let timeout;
  let rafId = null;
  document.addEventListener('mousemove', (e) => {
    if (document.body.classList.contains('swarm-rebuilding')) {
      glow.classList.remove('visible');
      return;
    }
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      if (document.body.classList.contains('swarm-rebuilding')) {
        glow.classList.remove('visible');
        rafId = null;
        return;
      }
      glow.style.transform = 'translate3d(' + e.clientX + 'px, ' + e.clientY + 'px, 0) translate(-50%, -50%)';
      glow.classList.add('visible');
      rafId = null;
    });
    clearTimeout(timeout);
    timeout = setTimeout(() => glow.classList.remove('visible'), 2000);
  }, { passive: true });
  document.addEventListener('mouseleave', () => { glow.classList.remove('visible'); }, { passive: true });
})();

// ====== SWARM CURSOR ENGINE moved to swarm-cursors.js ======
// ====== NAVBAR SCROLL ENHANCE ======
(function(){
  const nav = document.getElementById('mainNavbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
})();

// ====== NAVBAR & BOTTOM NAV ACTIVE LINK ======
(function(){
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-menu a[href^="#"]');
  const bottomLinks = document.querySelectorAll('.bottom-nav a');
  if (!sections.length) return;
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(a => a.classList.toggle('active-link', a.getAttribute('href') === '#' + id));
        bottomLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      }
    });
  }, { threshold: 0.2, rootMargin: '-70px 0px 0px 0px' });
  sections.forEach(s => navObs.observe(s));
  
  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href !== '#') {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
})();

// ====== REALTIME ONLINE USERS TRACKER ======
(function initOnlinePresence() {
  try {
    if (typeof firebase === 'undefined' || !firebase.database) return;
    const db = firebase.database();
    const connectedRef = db.ref('.info/connected');
    const presenceRef = db.ref('online_presence');
    const myPresenceRef = presenceRef.push();

    connectedRef.on('value', (snap) => {
      if (snap.val() === true) {
        myPresenceRef.onDisconnect().remove();
        myPresenceRef.set({
          joined: firebase.database.ServerValue.TIMESTAMP,
          device: window.innerWidth < 768 ? 'mobile' : 'desktop'
        });
      }
    });

    presenceRef.on('value', (snap) => {
      const count = Math.max(1, snap.numChildren() || 1);
      const text = `${count} người đang xem`;
      const el1 = document.getElementById('onlineCountText');
      const el2 = document.getElementById('liveOnlineCount');
      if (el1) el1.textContent = text;
      if (el2) el2.textContent = text;
    });

    // Cleanup on tab hide / close
    window.addEventListener('beforeunload', () => {
      try { myPresenceRef.remove(); } catch(e){}
    });
  } catch (err) {
    console.warn('Realtime presence error:', err);
  }
})();

// ====== MUTUAL PAUSE FOR FEATURED VIDEOS ======
(function setupFeaturedVideos() {
  const v1 = document.getElementById('featuredA1Video1');
  const v2 = document.getElementById('featuredA1Video2');
  if (v1 && v2) {
    v1.addEventListener('play', () => { try { v2.pause(); } catch(e){} });
    v2.addEventListener('play', () => { try { v1.pause(); } catch(e){} });
  }
})();

