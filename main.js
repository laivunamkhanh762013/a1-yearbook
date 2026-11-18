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
        if (typeof window.populateGuestbookDropdown === 'function') {
          window.populateGuestbookDropdown();
        }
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
  } else {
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
  const modal=document.getElementById('profileModal'); modal.classList.remove('open');
  setTimeout(()=>{modal.style.display='none';},300);
}
document.getElementById('closeProfile').onclick = closeProfile;
const closeDevProfileBtn = document.getElementById('closeDevProfile');
if (closeDevProfileBtn) closeDevProfileBtn.onclick = closeProfile;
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

// ====== COUNTDOWN ======
let prevSummerDays = null;
let prevSummerH = null, prevSummerM = null, prevSummerS = null;
let prevSchoolDays = null;
let prevSchoolH = null, prevSchoolM = null, prevSchoolS = null;

function buildDigitSpan(value, prevValue) {
  const cls = 'cd-digit' + (prevValue !== null && prevValue !== value ? ' pop' : '');
  return `<span class="${cls}">${value}</span>`;
}

function animateCountPop(el) {
  if (!el) return;
  el.classList.remove('pop');
  void el.offsetWidth;
  el.classList.add('pop');
}

// ====== ACADEMIC YEAR MILESTONES ======
function getAcademicMilestones() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0 = Jan, 4 = May, 8 = Sept
  
  let schoolYearStartYear, schoolYearEndYear;
  if (currentMonth >= 8) { // Tháng 9 đến tháng 12
    schoolYearStartYear = currentYear;
    schoolYearEndYear = currentYear + 1;
  } else { // Tháng 1 đến tháng 8
    schoolYearStartYear = currentYear - 1;
    schoolYearEndYear = currentYear;
  }
  
  const yearStart = new Date(`${schoolYearStartYear}-09-05T07:15:00`);
  const summerStart = new Date(`${schoolYearEndYear}-05-28T12:00:00`);
  const summerEnd = new Date(`${schoolYearEndYear}-05-27T09:00:00`);
  const schoolStart = new Date(`${schoolYearEndYear}-09-05T07:15:00`);
  
  return { now, yearStart, summerStart, summerEnd, schoolStart, schoolYearStartYear, schoolYearEndYear };
}

// Summer Countdown
function updateSummer(){
  const { now, yearStart, summerStart, schoolYearStartYear } = getAcademicMilestones();
  const summerStartEl = document.getElementById('summerStart');
  if (summerStartEl) summerStartEl.textContent = `05/09/${schoolYearStartYear}`;
  const summerEndEl = document.getElementById('summerEnd');
  if (summerEndEl) summerEndEl.textContent = '28/05 ☀️';

  const diff = summerStart - now;
  if(diff <= 0){
    const sd = document.getElementById('summerDays');
    if (sd) { sd.textContent = '🎉'; sd.dataset.ended = 'true'; }
    const sub = document.getElementById('summerSub');
    if (sub) sub.textContent = 'ĐÃ NGHỈ HÈ RỒI!!! 🌴';
    const sbar = document.getElementById('summerBar');
    if (sbar) sbar.style.width = '100%';
    const spct = document.getElementById('summerPct');
    if (spct) spct.textContent = '100% — Hè rực rỡ đây rồi!!! 🔥';
    return;
  }
  const pct = Math.max(0, Math.min(100, ((now - yearStart) / (summerStart - yearStart)) * 100));
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  const el = document.getElementById('summerDays');
  if (el) {
    const subText = d >= 7 ? `${Math.floor(d / 7)} tuần` : '';
    el.innerHTML = subText ? `${d} <span class="cd-count-sub">ngày (${subText})</span>` : `${d} <span class="cd-count-sub">ngày</span>`;
    if (prevSummerDays !== null && prevSummerDays !== d) animateCountPop(el);
  }
  prevSummerDays = d;
  const subEl = document.getElementById('summerSub');
  if (subEl) {
    subEl.innerHTML = `còn ${buildDigitSpan(h, prevSummerH)}h ${buildDigitSpan(m, prevSummerM)}p ${buildDigitSpan(s, prevSummerS)}s nữa thôi! 🌴`;
  }
  prevSummerH = h; prevSummerM = m; prevSummerS = s;
  const summerBar = document.getElementById('summerBar');
  if (summerBar) {
    summerBar.classList.remove('loading');
    summerBar.style.width = pct.toFixed(1) + '%';
  }
  const summerPct = document.getElementById('summerPct');
  if (summerPct) summerPct.textContent = pct.toFixed(1) + '% năm học đã qua';
}

updateSummer();
document.getElementById('summerBar')?.classList.remove('loading');
setInterval(updateSummer, 1000);

// Back to School Countdown
function updateBackToSchool(){
  const { now, summerEnd, schoolStart } = getAcademicMilestones();
  const diff = schoolStart - now;
  if(diff <= 0){
    const sde = document.getElementById('schoolDays');
    if (sde) { sde.textContent = '🎒'; sde.dataset.ended = 'true'; }
    const sub = document.getElementById('schoolSub');
    if (sub) sub.textContent = 'ĐÃ ĐI HỌC RỒI!!! 📖';
    const sbar = document.getElementById('schoolBar');
    if (sbar) sbar.style.width = '100%';
    const spct = document.getElementById('schoolPct');
    if (spct) spct.textContent = '100% — Chúc mừng năm học mới! 📚';
    return;
  }
  const totalHoliday = schoolStart - summerEnd;
  const pct = totalHoliday > 0 ? Math.min(100, Math.max(0, ((now - summerEnd) / totalHoliday) * 100)) : 0;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  const el = document.getElementById('schoolDays');
  if (el) {
    const subText = d >= 7 ? `${Math.floor(d / 7)} tuần` : '';
    el.innerHTML = subText ? `${d} <span class="cd-count-sub">ngày (${subText})</span>` : `${d} <span class="cd-count-sub">ngày</span>`;
    if (prevSchoolDays !== null && prevSchoolDays !== d) animateCountPop(el);
  }
  prevSchoolDays = d;
  const subEl = document.getElementById('schoolSub');
  if (subEl) {
    subEl.innerHTML = `còn ${buildDigitSpan(h, prevSchoolH)}h ${buildDigitSpan(m, prevSchoolM)}p ${buildDigitSpan(s, prevSchoolS)}s nữa thôi! 📖`;
  }
  prevSchoolH = h; prevSchoolM = m; prevSchoolS = s;
  const schoolBar = document.getElementById('schoolBar');
  if (schoolBar) {
    schoolBar.classList.remove('loading');
    schoolBar.style.width = pct.toFixed(1) + '%';
  }
  const schoolPct = document.getElementById('schoolPct');
  if (schoolPct) schoolPct.textContent = pct.toFixed(1) + '% kỳ nghỉ hè đã qua';
}

updateBackToSchool();
document.getElementById('schoolBar')?.classList.remove('loading');
setInterval(updateBackToSchool, 1000);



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
  const PARTICLE_COUNT = 20;
  const STAR_COUNT = 35;
  const CONNECT_DIST = 95;
  const MOUSE_CONNECT_DIST = 130;
  const STAR_COLORS = ['#00f5d4','#8b5cf6','#f43f8e','#f59e0b','#ffffff'];
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let displayW = window.innerWidth;
  let displayH = window.innerHeight;

  function resize() {
    displayW = window.innerWidth;
    displayH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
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
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => { isCanvasInView = e.isIntersecting; });
    }, { threshold: 0.05 }).observe(canvas);
  }

  let lastTime = performance.now();
  function animate(now) {
    if (isPaused || !isCanvasInView || document.body.classList.contains('lite-mode')) {
      animId = requestAnimationFrame(animate);
      return;
    }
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

// ====== 3D TILT (desktop only - bỏ qua trên máy yếu để mượt) ======
(function(){
  if ('ontouchstart' in window || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4)) return;
  const cards = document.querySelectorAll('.member-card');
  if (!cards.length) return;
  cards.forEach(card => {
    let rafId = null;
    card.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        card.style.transform = 'perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale3d(1.05,1.05,1.05)';
        card.style.transition = 'transform 0.08s ease-out';
        card.classList.add('tilt-active');
        rafId = null;
      });
    }, { passive: true });
    card.addEventListener('mouseleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      card.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
      setTimeout(() => card.classList.remove('tilt-active'), 400);
    }, { passive: true });
  });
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
    if (document.body.classList.contains('lite-mode')) return;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      glow.style.transform = 'translate3d(' + e.clientX + 'px, ' + e.clientY + 'px, 0) translate(-50%, -50%)';
      glow.classList.add('visible');
      rafId = null;
    });
    clearTimeout(timeout);
    timeout = setTimeout(() => glow.classList.remove('visible'), 2000);
  }, { passive: true });
  document.addEventListener('mouseleave', () => { glow.classList.remove('visible'); }, { passive: true });
})();

// ====== SWARM CURSOR ENGINE (Boids / Neon Firefly Swarm) ======
(function initSwarmCursor() {
  const canvas = document.getElementById('swarmCursorCanvas');
  if (!canvas) return;

  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const isLowEnd = window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
  const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (isTouch || isLowEnd || (reducedMotionQuery && reducedMotionQuery.matches)) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const PALETTE = [
    { hex: '#00f5d4', rgb: '0, 245, 212' },
    { hex: '#8b5cf6', rgb: '139, 92, 246' },
    { hex: '#f43f8e', rgb: '244, 63, 142' },
    { hex: '#f59e0b', rgb: '245, 158, 11' }
  ];

  const BOID_COUNT = 20;
  const TRAIL_LEN = 5;
  const SEPARATION_DIST = 22;
  const ALIGN_DIST = 48;
  const LINK_DIST = 44;
  const MAX_SPEED = 950;
  const IDLE_TIMEOUT_MS = 2000;

  let displayW = window.innerWidth;
  let displayH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let animId = null;
  let lastTime = 0;
  let lastMoveTime = 0;
  let lastBurstTime = 0;

  let hasPointer = false;
  let isActive = false;
  let mouseX = -1000;
  let mouseY = -1000;
  let prevMouseX = -1000;
  let prevMouseY = -1000;
  let swarmAlpha = 0;
  let targetAlpha = 0;
  let rippleColorIdx = 0;
  const ripples = [];

  // Pre-render radial neon glow sprites once to avoid expensive per-frame shadowBlur
  const SPRITE_SIZE = 40;
  const glowSprites = PALETTE.map((c) => {
    const off = document.createElement('canvas');
    off.width = SPRITE_SIZE;
    off.height = SPRITE_SIZE;
    const octx = off.getContext('2d');
    if (octx) {
      const half = SPRITE_SIZE / 2;
      const grad = octx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      grad.addColorStop(0.18, 'rgba(' + c.rgb + ', 0.85)');
      grad.addColorStop(0.45, 'rgba(' + c.rgb + ', 0.28)');
      grad.addColorStop(1, 'rgba(' + c.rgb + ', 0)');
      octx.fillStyle = grad;
      octx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
    }
    return off;
  });

  const boids = [];
  for (let i = 0; i < BOID_COUNT; i++) {
    const angle = (Math.PI * 2 * i) / BOID_COUNT + Math.random() * 0.4;
    const orbitRadius = 14 + (i % 5) * 6 + Math.random() * 6;
    boids.push({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      trailX: new Float32Array(TRAIL_LEN),
      trailY: new Float32Array(TRAIL_LEN),
      colorIdx: i % PALETTE.length,
      orbitAngle: angle,
      orbitSpeed: (1.4 + Math.random() * 1.6) * (i % 2 === 0 ? 1 : -1),
      orbitRadius: orbitRadius,
      spring: 22 + Math.random() * 16,
      size: 1.5 + Math.random() * 1.3,
      pulsePhase: Math.random() * Math.PI * 2
    });
  }

  function snapBoidsToCursor(cx, cy) {
    for (let i = 0; i < BOID_COUNT; i++) {
      const b = boids[i];
      const bx = cx + Math.cos(b.orbitAngle) * b.orbitRadius;
      const by = cy + Math.sin(b.orbitAngle) * b.orbitRadius;
      b.x = bx;
      b.y = by;
      b.vx = -Math.sin(b.orbitAngle) * 20;
      b.vy = Math.cos(b.orbitAngle) * 20;
      for (let t = 0; t < TRAIL_LEN; t++) {
        b.trailX[t] = bx;
        b.trailY[t] = by;
      }
    }
    prevMouseX = cx;
    prevMouseY = cy;
  }

  function isPausedState() {
    return document.hidden ||
      document.body.classList.contains('lite-mode') ||
      window.innerWidth < 768 ||
      (reducedMotionQuery && reducedMotionQuery.matches);
  }

  function stopLoop() {
    if (animId !== null) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function clearCanvas() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, displayW, displayH);
  }

  function pauseAndClear() {
    stopLoop();
    isActive = false;
    targetAlpha = 0;
    swarmAlpha = 0;
    ripples.length = 0;
    clearCanvas();
  }

  function startLoop() {
    if (animId !== null || isPausedState()) return;
    lastTime = performance.now();
    animId = requestAnimationFrame(animate);
  }

  function resizeCanvas() {
    displayW = window.innerWidth;
    displayH = window.innerHeight;
    if (displayW < 768) {
      pauseAndClear();
      canvas.style.display = 'none';
      return;
    }
    canvas.style.display = '';
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(displayW * dpr);
    canvas.height = Math.floor(displayH * dpr);
    canvas.style.width = displayW + 'px';
    canvas.style.height = displayH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function triggerBurst(bx, by) {
    if (isPausedState()) return;
    if (swarmAlpha < 0.02) snapBoidsToCursor(bx, by);
    hasPointer = true;
    isActive = true;
    targetAlpha = 1;
    lastMoveTime = performance.now();

    for (let i = 0; i < BOID_COUNT; i++) {
      const b = boids[i];
      let dx = b.x - bx;
      let dy = b.y - by;
      let dist = Math.hypot(dx, dy);
      if (dist < 1) {
        dx = Math.cos(b.orbitAngle);
        dy = Math.sin(b.orbitAngle);
        dist = 1;
      }
      const nx = dx / dist;
      const ny = dy / dist;
      const impulse = 190 + Math.random() * 150;
      b.vx += nx * impulse - ny * 70;
      b.vy += ny * impulse + nx * 70;
    }

    if (ripples.length >= 4) ripples.shift();
    ripples.push({
      x: bx,
      y: by,
      r: 5,
      maxR: 52,
      life: 0,
      dur: 0.42,
      rgb: PALETTE[rippleColorIdx].rgb
    });
    rippleColorIdx = (rippleColorIdx + 1) % PALETTE.length;
    startLoop();
  }

  function updatePhysics(dt, now) {
    if (isActive && now - lastMoveTime > IDLE_TIMEOUT_MS) {
      isActive = false;
      targetAlpha = 0;
    }

    const fadeRate = targetAlpha > swarmAlpha ? 10 : 3.5;
    swarmAlpha += (targetAlpha - swarmAlpha) * (1 - Math.exp(-fadeRate * dt));

    const cursorSpeed = Math.hypot(mouseX - prevMouseX, mouseY - prevMouseY) / Math.max(dt, 0.001);
    prevMouseX = mouseX;
    prevMouseY = mouseY;
    const speedExpand = Math.min(cursorSpeed * 0.012, 18);
    const damp = Math.pow(0.86, dt * 60);

    for (let i = 0; i < BOID_COUNT; i++) {
      const b = boids[i];
      b.orbitAngle += b.orbitSpeed * dt;

      const targetX = mouseX + Math.cos(b.orbitAngle) * (b.orbitRadius + speedExpand);
      const targetY = mouseY + Math.sin(b.orbitAngle) * (b.orbitRadius + speedExpand);

      let ax = (targetX - b.x) * b.spring;
      let ay = (targetY - b.y) * b.spring;

      let alignVx = 0;
      let alignVy = 0;
      let neighbors = 0;

      for (let j = 0; j < BOID_COUNT; j++) {
        if (i === j) continue;
        const o = boids[j];
        const dx = b.x - o.x;
        const dy = b.y - o.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > 0.001 && distSq < SEPARATION_DIST * SEPARATION_DIST) {
          const dist = Math.sqrt(distSq);
          const push = (SEPARATION_DIST - dist) / SEPARATION_DIST;
          ax += (dx / dist) * push * 420;
          ay += (dy / dist) * push * 420;
        }
        if (distSq < ALIGN_DIST * ALIGN_DIST) {
          alignVx += o.vx;
          alignVy += o.vy;
          neighbors++;
        }
      }

      if (neighbors > 0) {
        ax += ((alignVx / neighbors) - b.vx) * 2.2;
        ay += ((alignVy / neighbors) - b.vy) * 2.2;
      }

      b.vx += ax * dt;
      b.vy += ay * dt;

      const speed = Math.hypot(b.vx, b.vy);
      if (speed > MAX_SPEED) {
        const scale = MAX_SPEED / speed;
        b.vx *= scale;
        b.vy *= scale;
      }

      b.vx *= damp;
      b.vy *= damp;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      for (let t = TRAIL_LEN - 1; t > 0; t--) {
        b.trailX[t] = b.trailX[t - 1];
        b.trailY[t] = b.trailY[t - 1];
      }
      b.trailX[0] = b.x;
      b.trailY[0] = b.y;
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.life += dt;
      if (rp.life >= rp.dur) {
        ripples.splice(i, 1);
      } else {
        const p = rp.life / rp.dur;
        rp.r = 5 + (rp.maxR - 5) * (1 - Math.pow(1 - p, 2));
      }
    }
  }

  function renderFrame(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, displayW, displayH);

    if (swarmAlpha > 0.008) {
      // Subtle neon constellation links between close boids
      ctx.lineWidth = 0.6;
      for (let i = 0; i < BOID_COUNT; i++) {
        const a = boids[i];
        const rgb = PALETTE[a.colorIdx].rgb;
        for (let j = i + 1; j < BOID_COUNT; j++) {
          const b = boids[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_DIST * LINK_DIST) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / LINK_DIST) * 0.18 * swarmAlpha;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = 'rgba(' + rgb + ', ' + alpha.toFixed(3) + ')';
            ctx.stroke();
          }
        }
      }

      // Tapered stardust trails
      for (let i = 0; i < BOID_COUNT; i++) {
        const b = boids[i];
        const rgb = PALETTE[b.colorIdx].rgb;
        for (let t = TRAIL_LEN - 1; t > 0; t--) {
          const frac = 1 - t / TRAIL_LEN;
          ctx.beginPath();
          ctx.moveTo(b.trailX[t], b.trailY[t]);
          ctx.lineTo(b.trailX[t - 1], b.trailY[t - 1]);
          ctx.strokeStyle = 'rgba(' + rgb + ', ' + (frac * 0.38 * swarmAlpha).toFixed(3) + ')';
          ctx.lineWidth = Math.max(0.5, b.size * frac * 0.9);
          ctx.stroke();
        }
      }

      // Additive luminous firefly orbs
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < BOID_COUNT; i++) {
        const b = boids[i];
        const pulse = 0.75 + 0.25 * Math.sin(now * 0.0045 + b.pulsePhase);
        const drawSize = b.size * 8.5;
        ctx.globalAlpha = Math.min(1, swarmAlpha * pulse);
        ctx.drawImage(glowSprites[b.colorIdx], b.x - drawSize / 2, b.y - drawSize / 2, drawSize, drawSize);
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    // Gentle neon click ripples
    for (let i = 0; i < ripples.length; i++) {
      const rp = ripples[i];
      const p = rp.life / rp.dur;
      const alpha = (1 - p) * 0.55;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(' + rp.rgb + ', ' + alpha.toFixed(3) + ')';
      ctx.lineWidth = 1.6 * (1 - p * 0.6);
      ctx.stroke();
    }
  }

  function animate(now) {
    if (isPausedState()) {
      pauseAndClear();
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    updatePhysics(dt, now);
    renderFrame(now);

    if (!isActive && swarmAlpha <= 0.008 && ripples.length === 0) {
      swarmAlpha = 0;
      clearCanvas();
      stopLoop();
      return;
    }

    animId = requestAnimationFrame(animate);
  }

  document.addEventListener('mousemove', (e) => {
    const cx = e.clientX;
    const cy = e.clientY;
    const wasCold = !hasPointer || swarmAlpha < 0.02;
    hasPointer = true;
    mouseX = cx;
    mouseY = cy;
    lastMoveTime = performance.now();

    if (isPausedState()) return;
    if (wasCold) snapBoidsToCursor(cx, cy);
    isActive = true;
    targetAlpha = 1;
    startLoop();
  }, { passive: true });

  document.addEventListener('mousedown', (e) => {
    lastBurstTime = performance.now();
    mouseX = e.clientX;
    mouseY = e.clientY;
    triggerBurst(e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener('click', (e) => {
    const now = performance.now();
    if (now - lastBurstTime <= 250) return;
    const hasCoords = e.clientX !== 0 || e.clientY !== 0;
    const bx = hasCoords ? e.clientX : mouseX;
    const by = hasCoords ? e.clientY : mouseY;
    if (bx < 0 || by < 0) return;
    mouseX = bx;
    mouseY = by;
    triggerBurst(bx, by);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    isActive = false;
    targetAlpha = 0;
  }, { passive: true });

  window.addEventListener('blur', () => {
    isActive = false;
    targetAlpha = 0;
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else if (!isPausedState() && (isActive || swarmAlpha > 0.008 || ripples.length > 0)) {
      startLoop();
    }
  });

  if (typeof MutationObserver !== 'undefined') {
    const bodyObserver = new MutationObserver(() => {
      if (document.body.classList.contains('lite-mode')) {
        pauseAndClear();
      } else if (!isPausedState() && hasPointer) {
        if (swarmAlpha < 0.02) snapBoidsToCursor(mouseX, mouseY);
        lastMoveTime = performance.now();
        isActive = true;
        targetAlpha = 1;
        startLoop();
      }
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (e) => {
      if (e.matches) {
        pauseAndClear();
        canvas.style.display = 'none';
      } else if (window.innerWidth >= 768) {
        resizeCanvas();
      }
    });
  }

  window.addEventListener('resize', debounce(resizeCanvas, 200), { passive: true });
  resizeCanvas();
})();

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

// ============================================================
// 1. SOUND & MUSIC ENGINE (Web Audio API Synthesizer - 0 Dependency)
// ============================================================
const SoundEngine = (function() {
  let ctx = null;
  let isMusicPlaying = false;
  let musicTimer = null;
  let step = 0;

  function getCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Soft sound effects
  function playTone(freq, type = 'sine', duration = 0.15, gainVal = 0.12) {
    try {
      const c = getCtx();
      if (!c) return;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime);
      gain.gain.setValueAtTime(gainVal, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + duration);
    } catch (e) {}
  }

  function playPop() {
    playTone(420, 'sine', 0.08, 0.08);
  }

  function playDing() {
    playTone(880, 'sine', 0.35, 0.1);
    setTimeout(() => playTone(1320, 'sine', 0.45, 0.08), 80);
  }

  function playSparkle() {
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
      setTimeout(() => playTone(freq, 'triangle', 0.28, 0.07), i * 70);
    });
  }

  // Lofi Background Chords: Cmaj7 -> Am7 -> Fmaj7 -> G7
  const chords = [
    [261.63, 329.63, 392.00, 493.88], // Cmaj7
    [220.00, 261.63, 329.63, 392.00], // Am7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 349.23]  // G7
  ];

  function playChordNote(freq, delay, dur) {
    try {
      const c = getCtx();
      if (!c || !isMusicPlaying) return;
      setTimeout(() => {
        if (!isMusicPlaying) return;
        const osc = c.createOscillator();
        const gain = c.createGain();
        const filter = c.createBiquadFilter();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, c.currentTime);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, c.currentTime);

        gain.gain.setValueAtTime(0.001, c.currentTime);
        gain.gain.linearRampToValueAtTime(0.045, c.currentTime + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(c.destination);

        osc.start();
        osc.stop(c.currentTime + dur);
      }, delay);
    } catch (e) {}
  }

  function nextMusicStep() {
    if (!isMusicPlaying) return;
    const chord = chords[step % chords.length];
    chord.forEach((freq, i) => {
      playChordNote(freq, i * 140, 3.2);
    });
    step++;
    musicTimer = setTimeout(nextMusicStep, 2600);
  }

  function toggleMusic() {
    const ctrl = document.getElementById('audioController');
    getCtx();
    isMusicPlaying = !isMusicPlaying;
    if (ctrl) ctrl.classList.toggle('playing', isMusicPlaying);
    if (isMusicPlaying) {
      nextMusicStep();
    } else {
      clearTimeout(musicTimer);
    }
    return isMusicPlaying;
  }

  return { playPop, playDing, playSparkle, toggleMusic };
})();

// Attach Audio Toggle
document.addEventListener('click', (e) => {
  if (e.target.closest('#audioToggleBtn')) {
    SoundEngine.toggleMusic();
  }
});

// Attach subtle sound to buttons
document.addEventListener('click', (e) => {
  if (e.target.closest('button, .filter-pill, .poll-opt-btn, .gb-emoji-btn')) {
    SoundEngine.playPop();
  }
}, { passive: true });


// ============================================================

// ============================================================
// 3. CLASS SUPERLATIVES & POLLS ("Bình Chọn A1")
// ============================================================
(function initPollsSystem() {
  const pollsGrid = document.getElementById('pollsGrid');
  if (!pollsGrid) return;

  const defaultPolls = [
    {
      id: 'cai_hai',
      title: '🎭 Cây hài số 1 lớp A1',
      options: [
        { id: 'nam_khanh', name: 'Lại Vũ Nam Khánh', votes: 18 },
        { id: 'phuc_hung', name: 'Nguyễn Đình Phúc Hưng', votes: 14 },
        { id: 'tung_bach', name: 'Nguyễn Tùng Bách', votes: 9 },
        { id: 'lam_tue', name: 'Bùi Lâm Tuệ', votes: 11 }
      ]
    },
    {
      id: 'hoc_ba',
      title: '🧠 Học bá toàn năng',
      options: [
        { id: 'thuy_chi', name: 'Nguyễn Thùy Chi', votes: 22 },
        { id: 'gia_linh_ngo', name: 'Ngô Gia Linh', votes: 16 },
        { id: 'gia_linh_tran', name: 'Trần Gia Linh', votes: 19 },
        { id: 'thanh_binh', name: 'Dương Thanh Bình', votes: 12 }
      ]
    },
    {
      id: 'the_thao',
      title: '⚡ Chiến thần thể thao',
      options: [
        { id: 'minh_khang_le', name: 'Lê Minh Khang', votes: 20 },
        { id: 'minh_khang_nguyen', name: 'Nguyễn Minh Khang', votes: 15 },
        { id: 'minh_quan', name: 'Trần Minh Quân', votes: 17 },
        { id: 'xuan_phuc', name: 'Vũ Xuân Phúc', votes: 10 }
      ]
    },
    {
      id: 'sleep_master',
      title: '😴 Thánh ngủ gật đỉnh cao',
      options: [
        { id: 'thuy_an', name: 'Phạm Thúy An', votes: 26 },
        { id: 'bao_minh', name: 'Lê Duy Bảo Minh', votes: 13 },
        { id: 'nguyen_khoi', name: 'Đỗ Khắc Nguyên Khôi', votes: 8 },
        { id: 'cam_tu', name: 'Hoàng Cẩm Tú', votes: 10 }
      ]
    }
  ];

  // Load from localStorage or default
  function getPollsState() {
    try {
      const local = localStorage.getItem('a1_polls_data');
      if (local) return JSON.parse(local);
    } catch(e) {}
    return defaultPolls;
  }

  function savePollsState(data) {
    try {
      localStorage.setItem('a1_polls_data', JSON.stringify(data));
    } catch(e) {}
  }

  let currentPolls = getPollsState();

  function renderPolls() {
    pollsGrid.innerHTML = '';
    currentPolls.forEach(poll => {
      const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0) || 1;
      const userVoted = localStorage.getItem('a1_voted_' + poll.id);

      const card = document.createElement('div');
      card.className = 'poll-card';

      const optionsHtml = poll.options.map(opt => {
        const pct = Math.round((opt.votes / totalVotes) * 100);
        const isSelected = userVoted === opt.id;
        return `
          <button type="button" class="poll-opt-btn ${isSelected ? 'user-voted' : ''}" data-poll="${poll.id}" data-opt="${opt.id}" ${userVoted ? 'disabled' : ''}>
            <div class="poll-bar-fill" style="width: ${pct}%"></div>
            <div class="poll-opt-content">
              <span class="poll-candidate-name">${isSelected ? '✅ ' : ''}${opt.name}</span>
              <span class="poll-candidate-pct">${pct}% (${opt.votes})</span>
            </div>
          </button>
        `;
      }).join('');

      card.innerHTML = `
        <div class="poll-title">
          <span>${poll.title}</span>
          ${userVoted ? '<span class="poll-voted-badge" style="font-size:12px;color:#00f5d4;font-weight:700;">Đã bình chọn ✅</span>' : ''}
        </div>
        <div class="poll-options">${optionsHtml}</div>
      `;

      pollsGrid.appendChild(card);
    });
  }

  renderPolls();

  // Handle voting
  pollsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.poll-opt-btn');
    if (!btn || btn.disabled) return;

    const pollId = btn.dataset.poll;
    const optId = btn.dataset.opt;
    if (localStorage.getItem('a1_voted_' + pollId)) return;

    // Update local state
    const poll = currentPolls.find(p => p.id === pollId);
    if (!poll) return;
    const opt = poll.options.find(o => o.id === optId);
    if (!opt) return;

    opt.votes++;
    localStorage.setItem('a1_voted_' + pollId, optId);
    savePollsState(currentPolls);

    // Sync to Firebase if available
    try {
      if (typeof firebase !== 'undefined' && firebase.database) {
        firebase.database().ref(`polls/${pollId}/${optId}`).transaction(curr => (curr || 0) + 1);
      }
    } catch(err) {}

    SoundEngine.playDing();
    if (typeof spawnConfetti === 'function') spawnConfetti(35);
    renderPolls();
  });

  // Realtime Firebase sync listener
  try {
    if (typeof firebase !== 'undefined' && firebase.database) {
      firebase.database().ref('polls').on('value', (snap) => {
        const val = snap.val();
        if (val) {
          currentPolls.forEach(poll => {
            if (val[poll.id]) {
              poll.options.forEach(opt => {
                if (typeof val[poll.id][opt.id] === 'number') {
                  opt.votes = Math.max(opt.votes, val[poll.id][opt.id]);
                }
              });
            }
          });
          savePollsState(currentPolls);
          renderPolls();
        }
      });
    }
  } catch(e) {}
})();

// ============================================================
// 4. REALTIME GUESTBOOK ENGINE ("Lưu Bút Thanh Xuân 💌")
// ============================================================
(function initGuestbook() {
  const wall = document.getElementById('guestbookWall');
  const select = document.getElementById('gbSenderSelect');
  const customInput = document.getElementById('gbCustomName');
  const msgInput = document.getElementById('gbMessageInput');
  const submitBtn = document.getElementById('gbSubmitBtn');
  const avatarImg = document.getElementById('gbAvatarPreview');
  const avatarBadge = document.getElementById('gbAvatarBadge');
  const emojisWrap = document.getElementById('gbQuickEmojis');

  if (!wall || !select || !msgInput || !submitBtn) return;

  // Pre-seed default messages
  const defaultMessages = [
    {
      id: 'msg_1',
      author: 'Phạm Thúy An',
      avatar: 'assets/PhamThuyAn.jpg',
      text: 'Chúc đại gia đình A1 chúng mình luôn đoàn kết, học thật giỏi và giữ mãi những nụ cười đẹp nhất của tuổi học trò nhé! Mãi yêu A1 💖✨',
      time: 'Vừa xong',
      likes: 12
    },
    {
      id: 'msg_2',
      author: 'Lại Vũ Nam Khánh',
      avatar: 'assets/LaiVuNamKhanh.jpg',
      text: 'Mong cả lớp thi cử đỗ đạt hết, sau này 10 năm họp lớp ai cũng thành đạt và nhớ về những ngày tháng quậy banh nóc cùng nhau nhé haha! 💻🚀',
      time: '1 giờ trước',
      likes: 9
    },
    {
      id: 'msg_3',
      author: 'Nguyễn Thùy Linh (GVCN)',
      avatar: 'assets/Teacher.jpg',
      text: 'Cô chúc tập thể A1 luôn chăm ngoan, đoàn kết và cùng nhau tạo nên những năm tháng thanh xuân rực rỡ nhất dưới mái trường CVA! 🎓💐',
      time: 'Hôm nay',
      likes: 24
    },
    {
      id: 'msg_4',
      author: 'Trần Gia Linh (Lớp Trưởng)',
      avatar: 'assets/TranGiaLinh.jpg',
      text: 'Lớp trưởng chúc 7A1 năm nào cũng giật giải Nhất phong trào, thể thao và học tập nha! Mãi là số 1! 🌟💪',
      time: 'Hôm qua',
      likes: 15
    }
  ];

  function getLocalMessages() {
    try {
      const data = localStorage.getItem('a1_guestbook_msgs');
      if (data) return JSON.parse(data);
    } catch(e) {}
    return defaultMessages;
  }

  function saveLocalMessages(msgs) {
    try {
      localStorage.setItem('a1_guestbook_msgs', JSON.stringify(msgs));
    } catch(e) {}
  }

  let messages = getLocalMessages();

  // Populate sender dropdown from members
  function populateDropdown() {
    window.populateGuestbookDropdown = populateDropdown;
    const defaultOpt = select.firstElementChild;
    const guestOpt = select.lastElementChild;
    select.innerHTML = '';
    select.appendChild(defaultOpt);

    members.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m.name;
      opt.textContent = m.name + (m.nick && m.nick !== '...' ? ` (${m.nick})` : '');
      opt.dataset.img = getImgUrl(m.img);
      select.appendChild(opt);
    });

    select.appendChild(guestOpt);
  }
  populateDropdown();

  // On dropdown change
  select.addEventListener('change', () => {
    const val = select.value;
    if (val === 'guest') {
      if (customInput) customInput.style.display = 'block';
      if (avatarImg) avatarImg.src = 'assets/Logolop.jpeg';
      if (avatarBadge) avatarBadge.textContent = 'Khách';
    } else {
      if (customInput) customInput.style.display = 'none';
      const selectedOpt = select.options[select.selectedIndex];
      const imgSrc = selectedOpt?.dataset?.img || 'assets/Logolop.jpeg';
      if (avatarImg) avatarImg.src = imgSrc;
      if (avatarBadge) avatarBadge.textContent = 'A1';
    }
  });

  // Quick emojis
  if (emojisWrap) {
    emojisWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.gb-emoji-btn');
      if (!btn) return;
      msgInput.value += ' ' + btn.dataset.emoji + ' ';
      msgInput.focus();
    });
  }

  // Render wall
  function renderWall() {
    wall.innerHTML = '';
    messages.forEach(msg => {
      const card = document.createElement('div');
      card.className = 'gb-card reveal';
      const isLiked = localStorage.getItem('a1_gb_liked_' + msg.id);

      card.innerHTML = `
        <div>
          <div class="gb-card-top">
            <img src="${msg.avatar || 'assets/Logolop.jpeg'}" onerror="this.src='assets/Logolop.jpeg'" alt="${msg.author}" class="gb-card-avatar">
            <div>
              <div class="gb-card-author">${msg.author}</div>
              <div class="gb-card-time">${msg.time}</div>
            </div>
          </div>
          <div class="gb-card-text" style="margin-top:12px;">${msg.text}</div>
        </div>
        <div class="gb-card-bottom">
          <button type="button" class="gb-like-btn ${isLiked ? 'liked' : ''}" data-id="${msg.id}">
            <span>${isLiked ? '❤️' : '🤍'}</span>
            <span class="like-count">${msg.likes || 0}</span>
          </button>
        </div>
      `;
      wall.appendChild(card);
    });
    if (typeof observeReveals === 'function') observeReveals();
  }
  renderWall();

  // Handle Likes
  wall.addEventListener('click', (e) => {
    const btn = e.target.closest('.gb-like-btn');
    if (!btn) return;
    const msgId = btn.dataset.id;
    const msg = messages.find(m => m.id === msgId);
    if (!msg) return;

    const likedKey = 'a1_gb_liked_' + msgId;
    const isLiked = localStorage.getItem(likedKey);

    if (isLiked) {
      msg.likes = Math.max(0, (msg.likes || 1) - 1);
      localStorage.removeItem(likedKey);
    } else {
      msg.likes = (msg.likes || 0) + 1;
      localStorage.setItem(likedKey, 'true');
      SoundEngine.playDing();
    }

    saveLocalMessages(messages);
    renderWall();

    // Sync like to Firebase
    try {
      if (typeof firebase !== 'undefined' && firebase.database) {
        firebase.database().ref(`guestbook/${msgId}/likes`).transaction(curr => Math.max(0, (curr || 0) + (isLiked ? -1 : 1)));
      }
    } catch(err) {}
  });

  // Handle Submit
  submitBtn.addEventListener('click', () => {
    const val = select.value;
    const custom = customInput?.value?.trim() || '';
    const text = msgInput.value.trim();

    if (!val && !custom) {
      alert('Vui lòng chọn tên của bạn trong lớp hoặc nhập tên khách!');
      select.focus();
      return;
    }
    if (!text) {
      alert('Vui lòng nhập nội dung lưu bút!');
      msgInput.focus();
      return;
    }

    let author = val;
    let avatar = 'assets/Logolop.jpeg';
    if (val === 'guest') {
      author = custom || 'Khách ghé thăm ✨';
    } else {
      const selectedOpt = select.options[select.selectedIndex];
      avatar = selectedOpt?.dataset?.img || 'assets/Logolop.jpeg';
    }

    const newMsg = {
      id: 'msg_' + Date.now(),
      author: author,
      avatar: avatar,
      text: text,
      time: 'Vừa xong',
      likes: 1,
      timestamp: Date.now()
    };

    messages.unshift(newMsg);
    saveLocalMessages(messages);
    renderWall();

    // Reset input
    msgInput.value = '';
    SoundEngine.playSparkle();
    if (typeof spawnConfetti === 'function') spawnConfetti(50);

    // Sync to Firebase
    try {
      if (typeof firebase !== 'undefined' && firebase.database) {
        firebase.database().ref('guestbook/' + newMsg.id).set(newMsg);
      }
    } catch(err) {}
  });

  // Listen for realtime Firebase messages
  try {
    if (typeof firebase !== 'undefined' && firebase.database) {
      firebase.database().ref('guestbook').limitToLast(20).on('child_added', (snap) => {
        const val = snap.val();
        if (val && val.id && !messages.some(m => m.id === val.id)) {
          messages.unshift(val);
          saveLocalMessages(messages);
          renderWall();
        }
      });
    }
  } catch(err) {}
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

// ====== LITE MODE / CHẾ ĐỘ SIÊU MƯỢT ======
(function initLiteMode() {
  const btn = document.getElementById('perfModeBtn');
  const mBtn = document.getElementById('mobilePerfModeBtn');
  
  function applyMode(enable) {
    document.body.classList.toggle('lite-mode', enable);
    if (btn) {
      btn.classList.toggle('active', enable);
      btn.innerHTML = enable ? '⚡ Đang bật mượt' : '⚡ Siêu mượt';
    }
    if (mBtn) {
      mBtn.classList.toggle('active', enable);
      mBtn.innerHTML = enable ? '⚡ Đang bật chế độ mượt' : '⚡ Bật chế độ mượt (Giảm lag)';
    }
    try {
      localStorage.setItem('a1_lite_mode', enable ? '1' : '0');
    } catch(e){}
    // Tạm dừng video preview nếu bật lite mode
    if (enable) {
      document.querySelectorAll('.memories-a1-preview-video').forEach(v => {
        try { v.pause(); } catch(err){}
      });
    }
  }

  // Tự động kiểm tra cấu hình thiết bị: nếu yếu thì mặc định bật chế độ mượt
  let saved = null;
  try { saved = localStorage.getItem('a1_lite_mode'); } catch(e){}
  
  const shouldAutoLite = (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) ||
                         (navigator.deviceMemory && navigator.deviceMemory < 4);

  if (saved === '1' || (saved === null && shouldAutoLite)) {
    applyMode(true);
  }

  const toggle = () => {
    const isNow = !document.body.classList.contains('lite-mode');
    applyMode(isNow);
  };

  if (btn) btn.addEventListener('click', toggle);
  if (mBtn) mBtn.addEventListener('click', toggle);
})();

