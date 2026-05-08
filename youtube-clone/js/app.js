// ═══════════════════════════════════════
//   YouTube Clone - app.js
//   by Parmar Mahiraj
// ═══════════════════════════════════════

let currentCategory = 'all';
let currentVideos = [...VIDEOS];

// ── Render Video Grid ──
function renderVideos(videos) {
  const grid = document.getElementById('videoGrid');
  if (videos.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>No videos found</h3>
        <p>Try a different search or filter.</p>
      </div>`;
    return;
  }

  grid.innerHTML = videos.map(v => `
    <div class="video-card" onclick="openModal(${v.id})">
      <div class="thumbnail-wrap">
        <div class="thumb-color" style="background:${v.thumbColor}">
          <span style="font-size:52px;">${v.emoji}</span>
        </div>
        <div class="duration">${v.duration}</div>
        <div class="play-overlay"><i class="fa-solid fa-circle-play"></i></div>
      </div>
      <div class="card-info">
        <div class="channel-icon" style="background:${v.avatarColor}">${v.avatar}</div>
        <div class="card-text">
          <div class="card-title">${v.title}</div>
          <div class="card-channel">${v.channel}</div>
          <div class="card-meta">${v.views} &bull; ${v.date}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ── Filter by Category ──
function filterVideos(category, btn) {
  currentCategory = category;

  // Update active chip
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');

  if (category === 'all') {
    currentVideos = [...VIDEOS];
  } else {
    currentVideos = VIDEOS.filter(v => v.category === category);
  }
  renderVideos(currentVideos);
}

// ── Search ──
function doSearch() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!q) {
    renderVideos(currentCategory === 'all' ? VIDEOS : VIDEOS.filter(v => v.category === currentCategory));
    return;
  }
  const results = VIDEOS.filter(v =>
    v.title.toLowerCase().includes(q) ||
    v.channel.toLowerCase().includes(q) ||
    v.category.toLowerCase().includes(q)
  );
  renderVideos(results);
}

document.getElementById('searchBtn').addEventListener('click', doSearch);
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') doSearch();
});

// ── Sidebar Toggle ──
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('collapsed');
});

// ── Modal ──
function openModal(id) {
  const v = VIDEOS.find(x => x.id === id);
  if (!v) return;

  document.getElementById('modalThumb').style.background = v.thumbColor;
  document.getElementById('modalTitle').textContent = v.title;
  document.getElementById('modalViews').textContent = v.views;
  document.getElementById('modalDate').textContent = v.date;
  document.getElementById('modalChannel').textContent = v.channel;
  document.getElementById('modalSubs').textContent = v.subscribers;
  document.getElementById('modalLikes').textContent = v.likes;
  document.getElementById('modalDesc').textContent = v.description;
  document.getElementById('modalAvatar').textContent = v.avatar;
  document.getElementById('modalAvatar').style.background = v.avatarColor;

  // Add play icon to thumb
  document.getElementById('modalThumb').innerHTML = `
    <span style="font-size:72px;">${v.emoji}</span>
    <i class="fa-solid fa-circle-play modal-play-icon" style="position:absolute;font-size:60px;color:rgba(255,255,255,0.85);"></i>
  `;
  document.getElementById('modalThumb').style.position = 'relative';
  document.getElementById('modalThumb').style.display = 'flex';
  document.getElementById('modalThumb').style.alignItems = 'center';
  document.getElementById('modalThumb').style.justifyContent = 'center';
  document.getElementById('modalThumb').style.flexDirection = 'column';
  document.getElementById('modalThumb').style.gap = '12px';

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ── Init ──
renderVideos(VIDEOS);
