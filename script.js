const EDITOR_PASSWORD = 'feh4ever';

const DEFAULT_CREATOR_BIO = `✦ ꒰ My name is ███████, but You can call me by the name of My main Oc Ayumi
Ayu and Feh are for friends only (but you can use Feh if you're talking abt my sona)

✦ ꒰ I'm a minor

✦ ꒰ My pronouns are She/her

✦ ꒰ I'm straight and single💔😔

✦ ꒰ Unlike my OC Ayumi, who is serious and cold, I am a more emotional, silly, sweet, lazy and innocent person (trust).
Sometimes I like to tell funny and random things to cheer up the people around me (but sometimes I might do it at the wrong time without realizing it 💔)

✦ ꒰ My English isn't that perfect, but I can talk with people freely

✦ ꒰ I'm a multishiper and multifandom`;

let CREATOR_BIO = DEFAULT_CREATOR_BIO;

const DEFAULT_SOCIALS = [
  { label: 'Discord', url: 'https://discord.gg/FEMdzwageQ' },
  { label: 'YouTube', url: 'https://www.youtube.com/channel/UCNRbQ1dT0wJgyauvUUwHPuQ' },
  { label: 'Spotify', url: 'https://open.spotify.com/user/31qif3cslw6giulduaqe3u5v5gie' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@moon_d14m0nd' }
];
let SOCIALS_DATA = DEFAULT_SOCIALS.slice();

let UPDATES_LOG = [
  { date: '12/28/26', text: 'fixing issues & adding creator/OC photo tools' },
  { date: '12/28/26', text: 'update 1 (decor, etc)' },
  { date: '12/28/26', text: 'site creation' }
];
let CREATOR_PHOTO = '';

let OCS_DATA = [
  {
    id: 'oc-ayumi',
    name: 'Ayumi',
    age: '17',
    category: 'Main',
    pronouns: 'she/her',
    role: 'Main OC',
    shortDesc: 'Quiet observer of the midnight archive.',
    bio: 'Calm, observant, and guarded beneath a quiet midnight facade.',
    loreResume: 'Linked to the fracture of the first moon and the silent library logs.',
    more: 'Likes: black tea, rain on glass, star charts. Trivia: rarely blinks first.',
    relations: [{ name: 'Feh', label: 'companion / AU' }],
    image: '',
    moodboards: [],
    outfits: []
  },
  {
    id: 'oc-feh',
    name: 'Feh',
    age: '???',
    category: 'AU',
    pronouns: 'she/they',
    role: 'Sona / AU',
    shortDesc: 'Starry-eyed companion from side timelines.',
    bio: 'Starry-eyed companion from the Moonlight.X side archives.',
    loreResume: 'Carries spare ribbons and backup memory tapes across AUs.',
    more: 'Likes: stickers, late-night doodles, playlists.',
    relations: [{ name: 'Ayumi', label: 'main counterpart' }],
    image: '',
    moodboards: [],
    outfits: []
  }
];

let LORE_DATA = [
  {
    id: 'ch-1',
    category: 'Canon Lore',
    num: 'ENTRY.01',
    title: 'The Fracture of the First Moon',
    cw: 'Night, Mystery',
    readTime: '3 min read',
    body: 'Before the archive opened, a quiet tide washed over the observatory glass.',
    image: '',
    imageName: ''
  },
  {
    id: 'ch-2',
    category: 'AU',
    num: 'AU.01',
    title: 'Starfall AU — Rain on Noctis-09',
    summary: 'Warm tea, neon reflections, and stories traded after midnight.',
    cw: 'Slice of Life',
    readTime: '4 min read',
    body: 'Warm tea, neon reflections, and stories traded after midnight.',
    image: '',
    imageName: ''
  }
];

let TODO_ITEMS = [
  { text: 'draw Ayumi reference sheet', done: false },
  { text: 'write ENTRY.03 chapter', done: false },
  { text: 'organize AU character tags', done: true }
];

let SKETCHBOOK_WIPS = [
  {
    id: 'wip-1',
    title: 'Noctis-09 rooftop pose',
    note: 'Loose angle test for Ayumi holding an umbrella; might become a scene in Starfall AU.',
    image: ''
  }
];

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
  }, 2400);
}

function navigate(view) {
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${view}`);
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === view);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

function renderTodo() {
  const list = document.getElementById('todo-list');
  if (!list) return;
  list.innerHTML = TODO_ITEMS.map((item, idx) => `
    <li>
      <button type="button" onclick="toggleTodo(${idx})" class="w-full flex items-center gap-2.5 text-left px-2.5 py-1.5 rounded bg-[#e8f1ff] border border-twilight/15 hover:bg-pastel-200/70 transition">
        <span class="w-4 h-4 rounded-sm border border-midnight flex items-center justify-center text-[10px] ${item.done ? 'bg-midnight text-pastel-100' : 'bg-white text-transparent'}">✓</span>
        <span class="${item.done ? 'line-through text-twilight/55' : 'text-midnight font-semibold'}">${item.text}</span>
      </button>
    </li>
  `).join('');
}

function renderSocials() {
  const aboutList = document.getElementById('about-socials-list');
  if (aboutList) {
    aboutList.innerHTML = SOCIALS_DATA.map(item => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="scrap-btn px-3 py-2 rounded-lg bg-[#e8f1ff] border-2 border-twilight/20 hover:bg-pastel-200 text-midnight font-bold text-center">${item.label} ↗</a>
    `).join('');
  }

  const editorList = document.getElementById('editor-socials-list');
  if (editorList) {
    editorList.innerHTML = SOCIALS_DATA.map((item, idx) => `
      <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded bg-[#e8f1ff] border border-twilight/20">
        <span class="font-bold text-midnight truncate">${item.label}</span>
        <button type="button" onclick="deleteSocialLink(${idx})" class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 border border-rose-200 text-[10px]">×</button>
      </div>
    `).join('');
  }
}

function renderSketchbook() {
  const grid = document.getElementById('sketchbook-grid');
  if (grid) {
    if (!SKETCHBOOK_WIPS.length) {
      grid.innerHTML = `
        <div class="col-span-full rounded-xl border-2 border-pastel-200/30 bg-twilight/70 p-6 text-center font-mono text-xs text-pastel-200">
          no sketches or lore WIPs posted yet.
        </div>
      `;
    } else {
      grid.innerHTML = SKETCHBOOK_WIPS.map(wip => `
        <div class="rounded-xl overflow-hidden border-2 border-pastel-200/35 scrap-shadow bg-[#f6f9ff] text-midnight">
          <div class="retro-bar px-3.5 py-2 flex items-center justify-between font-mono text-[10px] font-bold text-pastel-100">
            <span>✎ wip</span>
            <span class="text-pastel-200">sketchbook.exe</span>
          </div>
          <div class="p-4 space-y-2.5">
            ${wip.image
              ? `<img src="${wip.image}" alt="${wip.title}" onclick="openLightbox(this.src, '${wip.title}', 'wip.png')" class="w-full h-44 object-cover rounded-lg border border-twilight/20 bg-white cursor-zoom-in hover:opacity-95 transition" />`
              : `<div class="h-28 rounded-lg border border-dashed border-twilight/25 bg-[#e8f1ff] flex items-center justify-center font-mono text-[11px] text-twilight/60">loose idea / no image</div>`}
            <h3 class="font-cute text-xl font-bold text-midnight">${wip.title}</h3>
            <p class="font-mono text-xs text-twilight/80 whitespace-pre-line">${wip.note || ''}</p>
          </div>
        </div>
      `).join('');
    }
  }

  const editorList = document.getElementById('editor-wips-list');
  if (editorList) {
    editorList.innerHTML = SKETCHBOOK_WIPS.map(wip => `
      <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded bg-[#e8f1ff] border border-twilight/20">
        <span class="font-bold text-midnight truncate">${wip.title}</span>
        <button type="button" onclick="deleteSketchWIP('${wip.id}')" class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 border border-rose-200 text-[10px]">×</button>
      </div>
    `).join('');
  }
}

function handleWIPPhotoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById('wip-image-data').value = reader.result;
    document.getElementById('wip-photo-name').textContent = file.name;
  };
  reader.readAsDataURL(file);
}

function addSketchWIP(e) {
  e.preventDefault();
  const titleEl = document.getElementById('wip-title');
  const noteEl = document.getElementById('wip-note');
  const imgEl = document.getElementById('wip-image-data');
  const nameEl = document.getElementById('wip-photo-name');
  const inputEl = document.getElementById('wip-photo-input');
  if (!titleEl) return;
  SKETCHBOOK_WIPS.unshift({
    id: `wip-${Date.now()}`,
    title: titleEl.value.trim(),
    note: (noteEl?.value || '').trim(),
    image: imgEl?.value || ''
  });
  try { localStorage.setItem('stardex_wips', JSON.stringify(SKETCHBOOK_WIPS)); } catch (err) {}
  titleEl.value = '';
  if (noteEl) noteEl.value = '';
  if (imgEl) imgEl.value = '';
  if (nameEl) nameEl.textContent = 'optional';
  if (inputEl) inputEl.value = '';
  renderSketchbook();
  showToast('WIP posted! ✎');
}

function deleteSketchWIP(id) {
  SKETCHBOOK_WIPS = SKETCHBOOK_WIPS.filter(w => w.id !== id);
  try { localStorage.setItem('stardex_wips', JSON.stringify(SKETCHBOOK_WIPS)); } catch (err) {}
  renderSketchbook();
  showToast('WIP removed');
}

function toggleTodo(idx) {
  if (!TODO_ITEMS[idx]) return;
  TODO_ITEMS[idx].done = !TODO_ITEMS[idx].done;
  try { localStorage.setItem('stardex_todo', JSON.stringify(TODO_ITEMS)); } catch (err) {}
  renderTodo();
}

function loadSavedData() {
  try {
    const updates = JSON.parse(localStorage.getItem('stardex_updates') || 'null');
    if (Array.isArray(updates) && updates.length) UPDATES_LOG = updates;

    const lore = JSON.parse(localStorage.getItem('stardex_lore') || 'null');
    if (Array.isArray(lore) && lore.length) LORE_DATA = lore;

    const todo = JSON.parse(localStorage.getItem('stardex_todo') || 'null');
    if (Array.isArray(todo) && todo.length) TODO_ITEMS = todo;

    const ocs = JSON.parse(localStorage.getItem('stardex_ocs') || 'null');
    if (Array.isArray(ocs) && ocs.length) OCS_DATA = ocs;

    const wips = JSON.parse(localStorage.getItem('stardex_wips') || 'null');
    if (Array.isArray(wips)) SKETCHBOOK_WIPS = wips;

    const socials = JSON.parse(localStorage.getItem('stardex_socials') || 'null');
    if (Array.isArray(socials) && socials.length) SOCIALS_DATA = socials;

    const bio = localStorage.getItem('stardex_creator_bio');
    if (bio && bio.trim()) CREATOR_BIO = bio;

    const photo = localStorage.getItem('stardex_creator_photo');
    if (typeof photo === 'string') CREATOR_PHOTO = photo;
  } catch (err) {}
}

function addSocialLink(e) {
  e.preventDefault();
  const labelEl = document.getElementById('social-label');
  const urlEl = document.getElementById('social-url');
  if (!labelEl || !urlEl) return;
  const label = labelEl.value.trim();
  const url = urlEl.value.trim();
  if (!label || !url) return;
  SOCIALS_DATA.push({ label, url });
  try { localStorage.setItem('stardex_socials', JSON.stringify(SOCIALS_DATA)); } catch (err) {}
  labelEl.value = '';
  urlEl.value = '';
  renderSocials();
  showToast('Social added! ☆');
}

function deleteSocialLink(idx) {
  SOCIALS_DATA.splice(idx, 1);
  try { localStorage.setItem('stardex_socials', JSON.stringify(SOCIALS_DATA)); } catch (err) {}
  renderSocials();
  showToast('Social removed');
}

function renderCreatorBio() {
  const bioContainer = document.getElementById('about-creator-bio-text') || document.querySelector('#view-about .space-y-4');
  const bioInput = document.getElementById('creator-bio-input');
  if (bioContainer) {
    const escaped = CREATOR_BIO
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/███████/g, '<span class="inline-block bg-midnight text-midnight px-1.5 rounded select-none">███████</span>');
    bioContainer.innerHTML = `<p class="whitespace-pre-line">${escaped}</p>`;
  }
  if (bioInput) {
    bioInput.value = CREATOR_BIO;
  }
}

function saveCreatorBio(e) {
  e.preventDefault();
  const input = document.getElementById('creator-bio-input');
  if (!input) return;
  CREATOR_BIO = input.value.trim() || DEFAULT_CREATOR_BIO;
  try { localStorage.setItem('stardex_creator_bio', CREATOR_BIO); } catch (err) {}
  renderCreatorBio();
  showToast('Creator bio saved! ✦');
}

function copySocialHandle() {
  const handle = '@moon_d14m0nd';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(handle).then(() => {
      showToast(`Copied ${handle} ✦`);
    }).catch(() => {
      showToast(handle);
    });
  } else {
    showToast(handle);
  }
}

function resetCreatorBio() {
  CREATOR_BIO = DEFAULT_CREATOR_BIO;
  localStorage.removeItem('stardex_creator_bio');
  renderCreatorBio();
  showToast('Creator bio reset');
}

function renderCreatorPhoto() {
  const polaroid = document.querySelector('#view-home .aspect-\\[4\\/3\\]');
  const aboutPhoto = document.getElementById('about-creator-photo');
  const preview = document.getElementById('editor-creator-preview');
  if (polaroid) {
    if (CREATOR_PHOTO) {
      polaroid.innerHTML = `<img src="${CREATOR_PHOTO}" alt="Creator photo" class="w-full h-full object-cover" />`;
    } else {
      polaroid.innerHTML = `
        <span class="absolute top-2.5 left-2.5 bg-pastel-100 text-midnight font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm">CREATOR</span>
        <div class="w-16 h-16 rounded-full border-2 border-dashed border-pastel-100/80 flex items-center justify-center mb-2">
          <svg class="w-8 h-8 text-pastel-100" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.5 3.2a8.8 8.8 0 1 0 8.3 11.7 7 7 0 0 1-8.3-11.7Z" />
            <path d="M18.5 4.2l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
          </svg>
        </div>
        <span class="font-mono text-[10px] tracking-widest uppercase text-pastel-100/90">creator ★</span>
      `;
    }
  }
  if (aboutPhoto) {
    aboutPhoto.innerHTML = CREATOR_PHOTO
      ? `<img src="${CREATOR_PHOTO}" alt="Creator photo" class="w-full h-full object-cover" />`
      : '☾';
  }
  if (preview) {
    preview.innerHTML = CREATOR_PHOTO
      ? `<img src="${CREATOR_PHOTO}" alt="Creator preview" class="w-full h-full object-cover" />`
      : '☾';
  }
}

function handleCreatorPhotoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    CREATOR_PHOTO = reader.result;
    try { localStorage.setItem('stardex_creator_photo', CREATOR_PHOTO); } catch (e) {}
    renderCreatorPhoto();
    showToast('Creator photo updated! 📷');
  };
  reader.readAsDataURL(file);
}

function clearCreatorPhoto() {
  CREATOR_PHOTO = '';
  localStorage.removeItem('stardex_creator_photo');
  renderCreatorPhoto();
  showToast('Creator photo reset');
}

function renderHome() {
  renderCreatorPhoto();
  const postit = document.getElementById('home-postit-updates');
  const winList = document.getElementById('home-updates-list');
  if (postit) {
    postit.innerHTML = UPDATES_LOG.map(u => `<li><span class="font-bold text-midnight">${u.date}</span> — ${u.text}</li>`).join('');
  }
  if (winList) {
    winList.innerHTML = UPDATES_LOG.map(u => `
      <div class="py-2.5 flex items-center gap-3">
        <span class="shrink-0 px-2 py-0.5 rounded bg-pastel-200 border border-twilight/20 text-[11px] font-bold">${u.date}</span>
        <span class="text-twilight">${u.text}</span>
      </div>
    `).join('');
  }
}

function renderOCs(filter = 'All') {
  const grid = document.getElementById('oc-grid');
  if (grid) {
    document.querySelectorAll('.oc-filter').forEach(btn => {
      const active = btn.dataset.ocFilter === filter;
      btn.className = active
        ? 'oc-filter px-3 py-1.5 rounded-lg bg-pastel-200 text-midnight font-semibold'
        : 'oc-filter px-3 py-1.5 rounded-lg bg-twilight text-pastel-100 border border-pastel-200/25';
    });
    const list = filter === 'All' ? OCS_DATA : OCS_DATA.filter(o => o.category === filter);
    grid.innerHTML = list.map(oc => `
      <button onclick="openOCModal('${oc.id}')" class="text-left bg-[#f8fbff] text-midnight p-3.5 pb-5 rounded-sm border border-twilight/20 scrap-shadow hover:-translate-y-1 transition-transform">
        <div class="aspect-[4/3] rounded-sm overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#93c5fd] flex items-center justify-center mb-3">
          ${oc.image
            ? `<img src="${oc.image}" alt="${oc.name}" class="w-full h-full object-cover" />`
            : `<span class="text-4xl text-pastel-100">☾</span>`}
        </div>
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-cute text-lg font-bold">${oc.name}</h3>
          <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-pastel-200">${oc.category}</span>
        </div>
        <p class="font-mono text-[11px] text-twilight/70 mt-1">${oc.role}</p>
      </button>
    `).join('');
  }
  renderEditorOCsList();
}

function renderEditorOCsList() {
  const list = document.getElementById('editor-ocs-list');
  if (!list) return;
  list.innerHTML = OCS_DATA.map(oc => `
    <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#e8f1ff] border border-twilight/20 font-mono text-xs">
      <div class="min-w-0">
        <div class="font-bold text-midnight truncate">${oc.name}</div>
        <div class="text-[10px] text-twilight/70">${oc.category}${oc.image ? ' • 📷' : ''}</div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" onclick="openEditOCModal('${oc.id}')" class="px-2 py-1 rounded bg-white border border-twilight/25 hover:bg-pastel-200">photo / edit</button>
        <button type="button" onclick="deleteOC('${oc.id}')" class="px-2 py-1 rounded bg-rose-100 text-rose-700 border border-rose-200 hover:bg-rose-200">×</button>
      </div>
    </div>
  `).join('');
}

function openAddOCModal() {
  document.getElementById('oc-form-title').textContent = 'add_oc.exe';
  document.getElementById('oc-edit-id').value = '';
  document.getElementById('oc-name').value = '';
  document.getElementById('oc-age').value = '';
  document.getElementById('oc-category').value = 'Main';
  document.getElementById('oc-pronouns').value = '';
  document.getElementById('oc-role').value = '';
  document.getElementById('oc-short-desc').value = '';
  document.getElementById('oc-bio').value = '';
  document.getElementById('oc-lore').value = '';
  document.getElementById('oc-more').value = '';
  document.getElementById('oc-relations').value = '';
  document.getElementById('oc-theme-title').value = '';
  document.getElementById('oc-theme-url').value = '';
  if (document.getElementById('oc-about-color-1')) document.getElementById('oc-about-color-1').value = '#ffffff';
  if (document.getElementById('oc-about-color-2')) document.getElementById('oc-about-color-2').value = '#dbe8ff';
  document.getElementById('oc-image-data').value = '';
  document.getElementById('oc-moodboards-data').value = '[]';
  document.getElementById('oc-outfits-data').value = '[]';
  document.getElementById('oc-photo-name').textContent = 'default moon';
  document.getElementById('oc-moodboards-count').textContent = '0 attached';
  document.getElementById('oc-outfits-count').textContent = '0 attached';
  document.getElementById('oc-form-modal').classList.remove('hidden');
}

function openEditOCModal(id) {
  const oc = OCS_DATA.find(o => o.id === id);
  if (!oc) return;
  const moods = Array.isArray(oc.moodboards) ? oc.moodboards : [];
  const outfits = Array.isArray(oc.outfits) ? oc.outfits : [];
  document.getElementById('oc-form-title').textContent = `edit_${oc.name.toLowerCase()}.exe`;
  document.getElementById('oc-edit-id').value = oc.id;
  document.getElementById('oc-name').value = oc.name;
  document.getElementById('oc-age').value = oc.age || '';
  document.getElementById('oc-category').value = oc.category;
  document.getElementById('oc-pronouns').value = oc.pronouns || '';
  document.getElementById('oc-role').value = oc.role || '';
  document.getElementById('oc-short-desc').value = oc.shortDesc || '';
  document.getElementById('oc-bio').value = oc.bio || '';
  document.getElementById('oc-lore').value = oc.loreResume || '';
  document.getElementById('oc-more').value = oc.more || '';
  document.getElementById('oc-relations').value = (Array.isArray(oc.relations) ? oc.relations : [])
    .map(r => `${r.name}: ${r.label || 'bond'}`)
    .join('\n');
  document.getElementById('oc-theme-title').value = oc.themeSongTitle || '';
  document.getElementById('oc-theme-url').value = oc.themeSongUrl || '';
  if (document.getElementById('oc-about-color-1')) document.getElementById('oc-about-color-1').value = oc.aboutColor1 || '#ffffff';
  if (document.getElementById('oc-about-color-2')) document.getElementById('oc-about-color-2').value = oc.aboutColor2 || '#dbe8ff';
  document.getElementById('oc-image-data').value = oc.image || '';
  document.getElementById('oc-moodboards-data').value = JSON.stringify(moods);
  document.getElementById('oc-outfits-data').value = JSON.stringify(outfits);
  document.getElementById('oc-photo-name').textContent = oc.image ? 'saved photo' : 'default moon';
  document.getElementById('oc-moodboards-count').textContent = `${moods.length} attached`;
  document.getElementById('oc-outfits-count').textContent = `${outfits.length} attached`;
  document.getElementById('oc-form-modal').classList.remove('hidden');
}

function handleOCPhotoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById('oc-image-data').value = reader.result;
    document.getElementById('oc-photo-name').textContent = file.name;
  };
  reader.readAsDataURL(file);
}

function handleOCGalleryUpload(event, kind) {
  const files = Array.from(event.target.files || []).filter(f => f.type.startsWith('image/'));
  if (!files.length) return;
  const inputId = kind === 'moodboards' ? 'oc-moodboards-data' : 'oc-outfits-data';
  const countId = kind === 'moodboards' ? 'oc-moodboards-count' : 'oc-outfits-count';
  let current = [];
  try { current = JSON.parse(document.getElementById(inputId).value || '[]'); } catch (e) {}

  Promise.all(files.map(file => new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  }))).then(results => {
    const merged = current.concat(results.filter(Boolean));
    document.getElementById(inputId).value = JSON.stringify(merged);
    document.getElementById(countId).textContent = `${merged.length} attached`;
    showToast(`${kind} attached! ✦`);
  });
}

function saveOC(e) {
  e.preventDefault();
  const id = document.getElementById('oc-edit-id').value;
  let moodboards = [];
  let outfits = [];
  try { moodboards = JSON.parse(document.getElementById('oc-moodboards-data').value || '[]'); } catch (err) {}
  try { outfits = JSON.parse(document.getElementById('oc-outfits-data').value || '[]'); } catch (err) {}
  const relations = (document.getElementById('oc-relations').value || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [name, ...rest] = line.split(':');
      return { name: (name || '').trim(), label: (rest.join(':') || 'bond').trim() };
    })
    .filter(r => r.name);
  const item = {
    id: id || `oc-${Date.now()}`,
    name: document.getElementById('oc-name').value,
    age: document.getElementById('oc-age').value || '???',
    category: document.getElementById('oc-category').value,
    pronouns: document.getElementById('oc-pronouns').value || 'she/her',
    role: document.getElementById('oc-role').value || 'OC',
    shortDesc: document.getElementById('oc-short-desc').value || '',
    bio: document.getElementById('oc-bio').value,
    loreResume: document.getElementById('oc-lore').value || '',
    more: document.getElementById('oc-more').value || '',
    relations,
    themeSongTitle: (document.getElementById('oc-theme-title').value || '').trim(),
    themeSongUrl: (document.getElementById('oc-theme-url').value || '').trim(),
    aboutColor1: document.getElementById('oc-about-color-1')?.value || '#ffffff',
    aboutColor2: document.getElementById('oc-about-color-2')?.value || '#dbe8ff',
    image: document.getElementById('oc-image-data').value || '',
    moodboards,
    outfits
  };
  if (id) {
    const idx = OCS_DATA.findIndex(o => o.id === id);
    if (idx >= 0) OCS_DATA[idx] = item;
  } else {
    OCS_DATA.unshift(item);
  }
  try {
    localStorage.setItem('stardex_ocs', JSON.stringify(OCS_DATA));
  } catch (err) {
    showToast('Photo too large for localStorage, saved in session');
  }
  renderOCs('All');
  closeModal('oc-form-modal');
  showToast('OC saved! ☆');
}

function deleteOC(id) {
  OCS_DATA = OCS_DATA.filter(o => o.id !== id);
  try {
    localStorage.setItem('stardex_ocs', JSON.stringify(OCS_DATA));
  } catch (err) {}
  renderOCs('All');
  showToast('OC removed');
}

function toggleThemeSongFields() {
  const titleInput = document.getElementById('oc-theme-title');
  const wrap = document.getElementById('oc-theme-fields');
  if (wrap) wrap.classList.remove('hidden');
  if (titleInput) {
    titleInput.focus();
    titleInput.select();
  }
  showToast('Add or change theme song 🎵');
}

function openOCModal(id) {
  const oc = OCS_DATA.find(o => o.id === id);
  if (!oc) return;
  const moods = Array.isArray(oc.moodboards) ? oc.moodboards : [];
  const outfits = Array.isArray(oc.outfits) ? oc.outfits : [];
  const relations = Array.isArray(oc.relations) ? oc.relations : [];
  const hasTheme = Boolean(oc.themeSongTitle || oc.themeSongUrl);
  document.getElementById('oc-modal-title').textContent = `${oc.name.toLowerCase()}_sheet.dat`;
  document.getElementById('oc-modal-body').innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      <div class="lg:col-span-4 rounded-xl border-2 border-twilight/25 bg-[#e8f1ff] p-3 flex flex-col">
        <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-twilight/70 mb-2">
          <span>ref_attachment</span>
          <span>${oc.category}</span>
        </div>
        <div class="flex-1 min-h-[300px] lg:min-h-[420px] rounded-lg border-2 border-dashed border-twilight/30 bg-white/70 overflow-hidden flex items-center justify-center">
          ${oc.image
            ? `<img src="${oc.image}" alt="${oc.name} reference" onclick="openLightbox(this.src, '${oc.name} — main ref', '${oc.name.toLowerCase()}-ref.png')" class="w-full h-full object-cover cursor-zoom-in hover:opacity-95 transition" />`
            : `<div class="text-center p-4 font-mono text-xs text-twilight/60"><div class="text-4xl mb-2">☾</div>attach main OC ref in admin</div>`}
        </div>
      </div>

      <div class="lg:col-span-8 space-y-3 font-mono text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="sm:col-span-2 rounded-lg border-2 border-twilight/20 bg-white px-4 py-3">
            <div class="text-[10px] uppercase text-twilight/60">name</div>
            <div class="font-cute text-2xl font-bold text-midnight leading-tight">${oc.name}</div>
            <div class="text-[11px] text-twilight/75">${oc.role || 'OC'}</div>
          </div>
          <div class="rounded-lg border-2 border-twilight/20 bg-[#e8f1ff] px-4 py-3 flex flex-col justify-center">
            <div class="text-[10px] uppercase text-twilight/60">age / pronouns</div>
            <div class="font-bold text-midnight text-sm">${oc.age || '???'} • ${oc.pronouns || 'she/her'}</div>
          </div>
        </div>

        <div class="rounded-lg border-2 border-twilight/20 bg-[#e8f1ff] px-4 py-3">
          <div class="text-[10px] uppercase text-twilight/60 mb-1">little description</div>
          <div class="text-midnight italic">${oc.shortDesc || oc.bio}</div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-lg border-2 border-twilight/20 p-3.5" style="background: linear-gradient(135deg, ${oc.aboutColor1 || '#ffffff'}, ${oc.aboutColor2 || '#dbe8ff'});">
            <div class="text-[10px] uppercase font-bold text-midnight mb-1.5 pb-1 border-b border-dashed border-twilight/25">about</div>
            <p class="text-twilight leading-relaxed whitespace-pre-line">${oc.bio}</p>
          </div>
          <div class="rounded-lg border-2 border-twilight/20 bg-white p-3.5">
            <div class="text-[10px] uppercase font-bold text-midnight mb-1.5 pb-1 border-b border-dashed border-twilight/25">lore resume</div>
            <p class="text-twilight leading-relaxed whitespace-pre-line">${oc.loreResume || 'No lore resume added yet.'}</p>
          </div>
        </div>

        <div class="rounded-lg border-2 border-twilight/20 bg-white p-3.5">
          <div class="text-[10px] uppercase font-bold text-midnight mb-1.5 pb-1 border-b border-dashed border-twilight/25">more</div>
          <p class="text-twilight leading-relaxed whitespace-pre-line">${oc.more || 'Extra trivia, likes & notes.'}</p>
        </div>

        ${hasTheme ? `
          <div class="rounded-lg overflow-hidden border-2 border-twilight/25 bg-[#e8f1ff]">
            <div class="retro-bar px-3 py-1.5 flex items-center justify-between text-[10px] font-bold text-pastel-100">
              <span>♫ now_playing</span>
              <span>theme song</span>
            </div>
            <div class="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="font-bold text-midnight truncate">${oc.themeSongTitle || 'Theme Song'}</div>
                ${oc.themeSongUrl ? `<div class="text-[10px] text-twilight/70 truncate">${oc.themeSongUrl}</div>` : ''}
              </div>
              ${oc.themeSongUrl
                ? `<a href="${oc.themeSongUrl}" target="_blank" rel="noopener noreferrer" class="scrap-btn px-3 py-1.5 rounded-lg bg-midnight text-pastel-100 font-bold text-[11px] shrink-0">listen ↗</a>`
                : `<span class="px-2.5 py-1 rounded bg-pastel-200 text-midnight font-bold text-[10px] shrink-0">tape</span>`}
            </div>
          </div>
        ` : ''}

        <div class="rounded-lg border-2 border-twilight/20 bg-white p-3.5">
          <div class="text-[10px] uppercase font-bold text-midnight mb-2 pb-1 border-b border-dashed border-twilight/25">♡ relationships / dynamics</div>
          ${relations.length ? `
            <div class="flex flex-wrap gap-2">
              ${relations.map(rel => {
                const target = OCS_DATA.find(o => o.name.toLowerCase() === rel.name.toLowerCase());
                return target
                  ? `<button type="button" onclick="openOCModal('${target.id}')" class="scrap-btn px-3 py-1.5 rounded-lg bg-[#e8f1ff] border-2 border-twilight/25 hover:bg-pastel-200 text-left"><span class="font-bold text-midnight">${rel.name}</span> <span class="text-[10px] text-twilight/75">• ${rel.label} ↗</span></button>`
                  : `<span class="px-3 py-1.5 rounded-lg bg-[#e8f1ff] border border-twilight/20"><span class="font-bold text-midnight">${rel.name}</span> <span class="text-[10px] text-twilight/75">• ${rel.label}</span></span>`;
              }).join('')}
            </div>
          ` : `<div class="text-[11px] text-twilight/60">no dynamics listed yet</div>`}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-lg border-2 border-twilight/20 bg-[#e8f1ff] p-3">
            <div class="text-[10px] uppercase font-bold text-midnight mb-2">✦ moodboards (${moods.length})</div>
            ${moods.length
              ? `<div class="grid grid-cols-2 gap-2">${moods.map((src, i) => `<img src="${src}" alt="Moodboard ${i + 1}" onclick="openLightbox(this.src, '${oc.name} — moodboard #${i + 1}', '${oc.name.toLowerCase()}-moodboard-${i + 1}.png')" class="w-full h-24 object-cover rounded border border-twilight/20 bg-white cursor-zoom-in hover:opacity-90 transition" />`).join('')}</div>`
              : `<div class="text-[11px] text-twilight/60">no moodboards attached</div>`}
          </div>
          <div class="rounded-lg border-2 border-twilight/20 bg-[#e8f1ff] p-3">
            <div class="text-[10px] uppercase font-bold text-midnight mb-2">👗 outfits (${outfits.length})</div>
            ${outfits.length
              ? `<div class="grid grid-cols-2 gap-2">${outfits.map((src, i) => `<img src="${src}" alt="Outfit ${i + 1}" onclick="openLightbox(this.src, '${oc.name} — outfit #${i + 1}', '${oc.name.toLowerCase()}-outfit-${i + 1}.png')" class="w-full h-24 object-cover rounded border border-twilight/20 bg-white cursor-zoom-in hover:opacity-90 transition" />`).join('')}</div>`
              : `<div class="text-[11px] text-twilight/60">no outfits attached</div>`}
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById('oc-modal').classList.remove('hidden');
}

function openRandomOC() {
  if (!Array.isArray(OCS_DATA) || !OCS_DATA.length) {
    showToast('No OCs available yet!');
    return;
  }
  const picked = OCS_DATA[Math.floor(Math.random() * OCS_DATA.length)];
  openOCModal(picked.id);
  showToast(`🎲 random_oc.exe → ${picked.name}`);
}

function renderLore() {
  const grid = document.getElementById('lore-grid');
  if (grid) {
    const activeLoreId = window.__activeLoreId || null;
    const backBtn = document.getElementById('lore-back-btn');
    const activeTag = window.__loreActiveTag || 'All';
    const query = (document.getElementById('lore-search-input')?.value || '').trim().toLowerCase();
    const readIds = getReadLoreIds();
    if (backBtn) backBtn.classList.toggle('hidden', !activeLoreId);

    document.querySelectorAll('.lore-tag-btn').forEach(btn => {
      const isActive = btn.dataset.loreTag === activeTag;
      btn.className = isActive
        ? 'lore-tag-btn px-3 py-1.5 rounded-lg bg-pastel-200 text-midnight font-semibold'
        : 'lore-tag-btn px-3 py-1.5 rounded-lg bg-twilight text-pastel-100 border border-pastel-200/25';
    });

    const baseList = activeLoreId
      ? LORE_DATA.filter(ch => ch.id === activeLoreId || ch.parentId === activeLoreId)
      : LORE_DATA.filter(ch => !ch.parentId);

    const orderedBase = activeLoreId
      ? baseList.slice().reverse()
      : baseList;

    const filtered = (orderedBase.length ? orderedBase : LORE_DATA).filter(ch => {
      const matchesTag = activeTag === 'All'
        || (ch.category || '').toLowerCase() === activeTag.toLowerCase()
        || (ch.cw || '').toLowerCase().includes(activeTag.toLowerCase());
      const matchesQuery = !query
        || (ch.title || '').toLowerCase().includes(query)
        || (ch.summary || '').toLowerCase().includes(query)
        || (ch.body || '').toLowerCase().includes(query)
        || (ch.cw || '').toLowerCase().includes(query)
        || (ch.num || '').toLowerCase().includes(query);
      return matchesTag && matchesQuery;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="col-span-full rounded-xl border-2 border-pastel-200/30 bg-twilight/70 p-6 text-center font-mono text-xs text-pastel-200">
          no chapters match this filter yet.
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map((ch, idx) => `
        <button type="button" onclick="${activeLoreId ? `openLoreModal('${ch.id}')` : `enterLoreHub('${ch.id}')`}" class="text-left rounded-xl overflow-hidden border-2 border-pastel-200/35 scrap-shadow bg-[#f6f9ff] text-midnight hover:-translate-y-1 transition-transform">
          <div class="retro-bar px-4 py-2 flex items-center justify-between font-mono text-[11px] font-bold text-pastel-100">
            <span>${activeLoreId ? `cap ${idx + 1} • ` : ''}${ch.num || 'CH.'} • ${ch.category || 'Lore'}</span>
            <span class="flex items-center gap-2 text-pastel-200">
              ${activeLoreId && readIds.includes(ch.id) ? `<span class="px-1.5 py-0.5 rounded bg-pastel-100 text-midnight text-[10px]">✓ read</span>` : ''}
              <span>${activeLoreId ? (ch.readTime || '') : 'open chapters →'}</span>
            </span>
          </div>
          <div class="p-4 space-y-2.5">
            ${ch.image ? `<img src="${ch.image}" alt="${ch.title}" class="w-full h-40 object-cover rounded-lg border border-twilight/20 bg-white" />` : ''}
            <h3 class="font-serif text-2xl text-midnight leading-snug">${ch.title}</h3>
            <p class="font-mono text-xs text-twilight/80 line-clamp-3">${ch.summary || ch.body}</p>
            <div class="pt-1 flex flex-wrap gap-1.5 font-mono text-[10px]">
              ${(ch.cw || '').split(',').map(t => t.trim()).filter(Boolean).map(tag => `<span class="px-2 py-0.5 rounded bg-pastel-200 text-midnight font-bold">${tag}</span>`).join('')}
            </div>
          </div>
        </button>
      `).join('');
    }
  }
}

function enterLoreHub(id) {
  window.__activeLoreId = id;
  renderLore();
}

function exitLoreHub() {
  window.__activeLoreId = null;
  renderLore();
}

function setLoreTag(tag) {
  window.__loreActiveTag = tag || 'All';
  renderLore();
}

let loreFontSize = 20;
let loreWideMode = false;

function adjustLoreFont(delta) {
  loreFontSize = Math.min(30, Math.max(14, loreFontSize + delta));
  applyLoreReaderPrefs();
}

function toggleLoreWidth() {
  loreWideMode = !loreWideMode;
  applyLoreReaderPrefs();
}

function applyLoreReaderPrefs() {
  const panel = document.getElementById('lore-modal-panel');
  const bodyEl = document.getElementById('lore-modal-body');
  const widthBtn = document.getElementById('lore-width-btn');
  if (panel) {
    panel.classList.toggle('max-w-2xl', !loreWideMode);
    panel.classList.toggle('max-w-4xl', loreWideMode);
  }
  if (bodyEl) {
    bodyEl.style.fontSize = `${loreFontSize}px`;
  }
  if (widthBtn) {
    widthBtn.textContent = loreWideMode ? 'narrow' : 'wide';
  }
}

function getReadLoreIds() {
  try {
    const raw = localStorage.getItem('stardex_read_lore');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function markLoreAsRead(id) {
  if (!id) return;
  const ids = getReadLoreIds();
  if (!ids.includes(id)) {
    ids.push(id);
    try { localStorage.setItem('stardex_read_lore', JSON.stringify(ids)); } catch (e) {}
  }
}

function openLoreModal(id) {
  const ch = LORE_DATA.find(c => c.id === id);
  if (!ch) return;

  markLoreAsRead(ch.id);
  renderLore();

  const hubId = ch.parentId || (LORE_DATA.some(c => c.parentId === ch.id) ? ch.id : null);
  const timeline = hubId
    ? LORE_DATA.filter(c => c.id === hubId || c.parentId === hubId).slice().reverse()
    : [ch];
  const currentIdx = Math.max(0, timeline.findIndex(c => c.id === ch.id));
  const prevCh = currentIdx > 0 ? timeline[currentIdx - 1] : null;
  const nextCh = currentIdx < timeline.length - 1 ? timeline[currentIdx + 1] : null;

  document.getElementById('lore-modal-title').textContent = `${ch.num || 'CH'} — ${ch.title}`;
  const bodyEl = document.getElementById('lore-modal-body');
  bodyEl.innerHTML = `
    ${ch.image ? `
      <div class="rounded-lg overflow-hidden border-2 border-twilight/20 bg-[#e8f1ff] p-2">
        <img src="${ch.image}" alt="${ch.title} illustration" onclick="openLightbox(this.src, '${ch.num || 'CH'} — ${ch.title}', '${(ch.num || 'chapter').toLowerCase()}.png')" class="max-h-96 w-full object-contain rounded mx-auto cursor-zoom-in hover:opacity-95 transition" />
      </div>
    ` : ''}
    <div class="whitespace-pre-line">${ch.body}</div>
    <div class="pt-4 mt-4 border-t border-dashed border-twilight/25 flex items-center justify-between gap-2 font-mono text-xs">
      <button type="button" ${prevCh ? `onclick="openLoreModal('${prevCh.id}')"` : 'disabled'} class="scrap-btn px-3 py-1.5 rounded-lg border-2 border-twilight/25 ${prevCh ? 'bg-[#e8f1ff] text-midnight font-bold hover:bg-pastel-200' : 'bg-white/50 text-twilight/40 cursor-not-allowed'}">
        ← anterior
      </button>
      <span class="text-[11px] text-twilight/75 font-bold">cap ${currentIdx + 1} / ${timeline.length}</span>
      <button type="button" ${nextCh ? `onclick="openLoreModal('${nextCh.id}')"` : 'disabled'} class="scrap-btn px-3 py-1.5 rounded-lg border-2 border-twilight/25 ${nextCh ? 'bg-[#e8f1ff] text-midnight font-bold hover:bg-pastel-200' : 'bg-white/50 text-twilight/40 cursor-not-allowed'}">
        próximo →
      </button>
    </div>
  `;
  applyLoreReaderPrefs();
  document.getElementById('lore-modal').classList.remove('hidden');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

let lightboxScale = 1;
let lightboxFilename = 'attachment.png';

function openLightbox(src, caption = 'attachment', filename = 'attachment.png') {
  if (!src) return;
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  if (!modal || !img) return;
  lightboxFilename = filename || 'attachment.png';
  img.src = src;
  if (cap) cap.textContent = caption || lightboxFilename;
  resetLightboxZoom();
  modal.classList.remove('hidden');
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  if (modal) modal.classList.add('hidden');
  if (img) img.src = '';
  lightboxScale = 1;
}

function adjustLightboxZoom(delta) {
  lightboxScale = Math.min(4, Math.max(0.5, Number((lightboxScale + delta).toFixed(2))));
  const img = document.getElementById('lightbox-img');
  const label = document.getElementById('lightbox-zoom-label');
  if (img) {
    img.style.transform = `scale(${lightboxScale})`;
    img.classList.toggle('cursor-zoom-out', lightboxScale > 1);
    img.classList.toggle('cursor-zoom-in', lightboxScale <= 1);
  }
  if (label) label.textContent = `${Math.round(lightboxScale * 100)}%`;
}

function resetLightboxZoom() {
  lightboxScale = 1;
  adjustLightboxZoom(0);
}

function toggleLightboxQuickZoom() {
  if (lightboxScale > 1) {
    resetLightboxZoom();
  } else {
    adjustLightboxZoom(1);
  }
}

function handleLightboxWheel(event) {
  event.preventDefault();
  adjustLightboxZoom(event.deltaY < 0 ? 0.25 : -0.25);
}

function downloadLightboxImage() {
  const img = document.getElementById('lightbox-img');
  if (!img || !img.src) return;
  const link = document.createElement('a');
  link.href = img.src;
  link.download = lightboxFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Saving image... ↓');
}

function renderEditorChaptersList() {
  syncLoreHubSelect();
  const list = document.getElementById('editor-chapters-list');
  if (!list) return;
  list.innerHTML = LORE_DATA.map(ch => `
    <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#e8f1ff] border border-twilight/20 font-mono text-xs">
      <div class="min-w-0">
        <div class="font-bold text-midnight truncate">${ch.num || 'CH'} — ${ch.title}</div>
        <div class="text-[10px] text-twilight/70 uppercase">${ch.category}${ch.image ? ' • 📎 img' : ''}</div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" onclick="editChapter('${ch.id}')" class="px-2 py-1 rounded bg-white border border-twilight/25 hover:bg-pastel-200">edit</button>
        <button type="button" onclick="deleteChapter('${ch.id}')" class="px-2 py-1 rounded bg-rose-100 text-rose-700 border border-rose-200 hover:bg-rose-200">×</button>
      </div>
    </div>
  `).join('');
}

function unlockEditor(e) {
  e.preventDefault();
  const input = document.getElementById('editor-pass-input');
  const err = document.getElementById('editor-pass-error');
  if (input && input.value === EDITOR_PASSWORD) {
    if (err) err.classList.add('hidden');
    document.getElementById('editor-lock').classList.add('hidden');
    document.getElementById('editor-panel').classList.remove('hidden');
    renderEditorChaptersList();
    showToast('Editor unlocked! ✦');
  } else if (err) {
    err.classList.remove('hidden');
  }
}

function lockEditor() {
  const input = document.getElementById('editor-pass-input');
  if (input) input.value = '';
  document.getElementById('editor-panel').classList.add('hidden');
  document.getElementById('editor-lock').classList.remove('hidden');
  showToast('Editor locked 🔒');
}

function setChapterImagePreview(dataUrl, fileName = 'attached illustration') {
  const hidden = document.getElementById('ch-image-data');
  const wrap = document.getElementById('ch-image-preview-wrap');
  const img = document.getElementById('ch-image-preview');
  const nameEl = document.getElementById('ch-image-name');
  const removeBtn = document.getElementById('ch-image-remove');
  if (hidden) hidden.value = dataUrl || '';
  if (dataUrl) {
    if (img) img.src = dataUrl;
    if (wrap) wrap.classList.remove('hidden');
    if (removeBtn) removeBtn.classList.remove('hidden');
    if (nameEl) nameEl.textContent = fileName;
  } else {
    if (img) img.src = '';
    if (wrap) wrap.classList.add('hidden');
    if (removeBtn) removeBtn.classList.add('hidden');
    if (nameEl) nameEl.textContent = 'no file selected';
  }
}

function handleChapterImageUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('Please choose an image file!');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    setChapterImagePreview(reader.result, file.name);
    showToast('Illustration attached! 📎');
  };
  reader.onerror = () => {
    showToast('Could not read image file');
  };
  reader.readAsDataURL(file);
}

function clearChapterImage() {
  const input = document.getElementById('ch-image-input');
  if (input) input.value = '';
  setChapterImagePreview('', 'no file selected');
}

function saveChapter(e) {
  e.preventDefault();
  const id = document.getElementById('ch-id').value;
  const existing = id ? LORE_DATA.find(c => c.id === id) : null;
  const imageData = document.getElementById('ch-image-data').value || (existing ? existing.image : '') || '';
  const imageName = document.getElementById('ch-image-name').textContent || (existing ? existing.imageName : '') || '';
  const summary = (document.getElementById('ch-summary')?.value || '').trim();
  const selectedHubId = document.getElementById('ch-cat').value;
  const selectedHub = LORE_DATA.find(c => c.id === selectedHubId);
  const item = {
    id: id || `ch-${Date.now()}`,
    parentId: selectedHub ? selectedHub.id : (existing ? existing.parentId : null),
    category: selectedHub ? selectedHub.category : selectedHubId,
    num: document.getElementById('ch-num').value || 'CH.',
    title: document.getElementById('ch-title').value,
    summary,
    cw: document.getElementById('ch-cw').value || 'none',
    readTime: document.getElementById('ch-time').value || '',
    body: document.getElementById('ch-body').value,
    image: imageData,
    imageName: imageName
  };
  if (id) {
    const idx = LORE_DATA.findIndex(c => c.id === id);
    if (idx >= 0) LORE_DATA[idx] = item;
  } else {
    LORE_DATA.unshift(item);
  }
  try {
    localStorage.setItem('stardex_lore', JSON.stringify(LORE_DATA));
  } catch (err) {
    showToast('Image too large for localStorage, saved in session');
  }
  renderLore();
  renderEditorChaptersList();
  resetChapterForm();
  showToast('Chapter saved! ✦');
}

function syncLoreHubSelect() {
  const sel = document.getElementById('ch-cat');
  if (!sel) return;
  const currentVal = sel.value;
  const hubs = LORE_DATA.filter(c => !c.parentId);
  if (!hubs.length) {
    sel.innerHTML = `<option value="Canon Lore">Canon Lore</option><option value="AU">AU</option>`;
    return;
  }
  sel.innerHTML = hubs.map(h => `<option value="${h.id}">${h.title}</option>`).join('');
  if (currentVal && hubs.some(h => h.id === currentVal)) {
    sel.value = currentVal;
  }
}

function createLoreHub(e) {
  e.preventDefault();
  const title = (document.getElementById('hub-title')?.value || '').trim();
  if (!title) return;
  const category = document.getElementById('hub-type')?.value || 'AU';
  const num = (document.getElementById('hub-num')?.value || '').trim() || (category === 'AU' ? 'AU.' : 'ENTRY.');
  const cw = (document.getElementById('hub-cw')?.value || '').trim() || category;
  const summary = (document.getElementById('hub-summary')?.value || '').trim() || 'New lore / AU archive.';
  const hub = {
    id: `hub-${Date.now()}`,
    parentId: null,
    category,
    num,
    title,
    summary,
    cw,
    readTime: 'hub',
    body: summary,
    image: '',
    imageName: ''
  };
  LORE_DATA.unshift(hub);
  try {
    localStorage.setItem('stardex_lore', JSON.stringify(LORE_DATA));
  } catch (err) {}
  document.getElementById('hub-title').value = '';
  document.getElementById('hub-num').value = '';
  document.getElementById('hub-cw').value = '';
  document.getElementById('hub-summary').value = '';
  renderLore();
  renderEditorChaptersList();
  const sel = document.getElementById('ch-cat');
  if (sel) sel.value = hub.id;
  showToast('Lore / AU created! ✦');
}

function editChapter(id) {
  syncLoreHubSelect();
  const ch = LORE_DATA.find(c => c.id === id);
  if (!ch) return;
  document.getElementById('ch-id').value = ch.id;
  const sel = document.getElementById('ch-cat');
  if (sel) {
    if (ch.parentId && LORE_DATA.some(h => h.id === ch.parentId)) {
      sel.value = ch.parentId;
    } else if (LORE_DATA.some(h => h.id === ch.id)) {
      sel.value = ch.id;
    }
  }
  document.getElementById('ch-num').value = ch.num;
  document.getElementById('ch-title').value = ch.title;
  const summaryEl = document.getElementById('ch-summary');
  if (summaryEl) summaryEl.value = ch.summary || '';
  document.getElementById('ch-cw').value = ch.cw;
  document.getElementById('ch-time').value = ch.readTime || '';
  document.getElementById('ch-body').value = ch.body;
  setChapterImagePreview(ch.image || '', ch.imageName || 'saved illustration');
}

function deleteChapter(id) {
  LORE_DATA = LORE_DATA.filter(c => c.id !== id);
  localStorage.setItem('stardex_lore', JSON.stringify(LORE_DATA));
  renderLore();
  showToast('Chapter removed');
}

function resetChapterForm() {
  document.getElementById('ch-id').value = '';
  document.getElementById('ch-num').value = '';
  document.getElementById('ch-title').value = '';
  const summaryEl = document.getElementById('ch-summary');
  if (summaryEl) summaryEl.value = '';
  document.getElementById('ch-cw').value = '';
  document.getElementById('ch-time').value = '';
  document.getElementById('ch-body').value = '';
  clearChapterImage();
}

function toggleChapterSummary() {
  const summaryEl = document.getElementById('ch-summary');
  if (!summaryEl) return;
  summaryEl.classList.remove('hidden');
  summaryEl.focus();
  summaryEl.select();
  showToast('Add chapter summary ✦');
}

function addUpdate(e) {
  e.preventDefault();
  const date = document.getElementById('upd-date').value;
  const text = document.getElementById('upd-text').value;
  UPDATES_LOG.unshift({ date, text });
  localStorage.setItem('stardex_updates', JSON.stringify(UPDATES_LOG));
  document.getElementById('upd-text').value = '';
  renderHome();
  showToast('Update added! ✦');
}

function exportBackupJSON() {
  const payload = {
    app: 'stardex',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      updates: UPDATES_LOG,
      lore: LORE_DATA,
      todo: TODO_ITEMS,
      ocs: OCS_DATA,
      creatorPhoto: CREATOR_PHOTO,
      creatorBio: CREATOR_BIO,
      socials: SOCIALS_DATA
    }
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'stardex-backup.json';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast('Backup exported! 💾');
}

function importBackupJSON(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const data = parsed && parsed.data ? parsed.data : parsed;
      if (!data || typeof data !== 'object') {
        showToast('Invalid backup file');
        return;
      }
      if (Array.isArray(data.updates)) {
        UPDATES_LOG = data.updates;
        localStorage.setItem('stardex_updates', JSON.stringify(UPDATES_LOG));
      }
      if (Array.isArray(data.lore)) {
        LORE_DATA = data.lore;
        localStorage.setItem('stardex_lore', JSON.stringify(LORE_DATA));
      }
      if (Array.isArray(data.todo)) {
        TODO_ITEMS = data.todo;
        localStorage.setItem('stardex_todo', JSON.stringify(TODO_ITEMS));
      }
      if (Array.isArray(data.ocs)) {
        OCS_DATA = data.ocs;
        localStorage.setItem('stardex_ocs', JSON.stringify(OCS_DATA));
      }
      if (typeof data.creatorPhoto === 'string') {
        CREATOR_PHOTO = data.creatorPhoto;
        localStorage.setItem('stardex_creator_photo', CREATOR_PHOTO);
      }
      if (typeof data.creatorBio === 'string' && data.creatorBio.trim()) {
        CREATOR_BIO = data.creatorBio;
        localStorage.setItem('stardex_creator_bio', CREATOR_BIO);
      }
      if (Array.isArray(data.socials) && data.socials.length) {
        SOCIALS_DATA = data.socials;
        localStorage.setItem('stardex_socials', JSON.stringify(SOCIALS_DATA));
      }
      if (Array.isArray(data.wips)) {
        SKETCHBOOK_WIPS = data.wips;
        localStorage.setItem('stardex_wips', JSON.stringify(SKETCHBOOK_WIPS));
      }
      renderCreatorBio();
      renderSocials();
      renderHome();
      renderOCs('All');
      renderLore();
      renderSketchbook();
      renderTodo();
      showToast('Backup restored! ✦');
    } catch (err) {
      showToast('Could not read backup JSON');
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file);
}

function initStars() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      a: Math.random() * 0.65 + 0.2,
      s: Math.random() * 0.015 + 0.005
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(st => {
      st.a += st.s;
      if (st.a > 0.9 || st.a < 0.15) st.s *= -1;
      ctx.fillStyle = `rgba(219, 232, 255, ${st.a})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener('resize', resize);
  draw();
}

function googleTranslateElementInit() {
  if (!window.google || !window.google.translate) return;
  new window.google.translate.TranslateElement({
    pageLanguage: 'en',
    autoDisplay: false
  }, 'google_translate_element');
}

function applySiteLanguage(mode = 'auto') {
  const saved = localStorage.getItem('stardex_lang') || 'auto';
  const chosen = mode === 'auto' && saved !== 'auto' && arguments.length === 0 ? saved : mode;
  try { localStorage.setItem('stardex_lang', chosen); } catch (e) {}

  const browserLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
  const targetLang = chosen === 'auto' ? browserLang : chosen;
  const selectEl = document.getElementById('lang-switcher');
  if (selectEl) selectEl.value = chosen;

  if (!targetLang || targetLang === 'en') {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    return;
  }

  document.cookie = `googtrans=/en/${targetLang}; path=/;`;
  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = targetLang;
    combo.dispatchEvent(new Event('change'));
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const lb = document.getElementById('lightbox-modal');
    if (lb && !lb.classList.contains('hidden')) {
      closeLightbox();
      return;
    }
    closeModal('oc-modal');
    closeModal('oc-form-modal');
    closeModal('lore-modal');
  }
});

document.addEventListener('copy', e => {
  if (e.target && e.target.closest && e.target.closest('#lore-modal-body, #view-lore, #oc-modal-body')) {
    e.preventDefault();
    showToast('Lore copy is disabled ✦');
  }
});

document.addEventListener('contextmenu', e => {
  if (e.target && e.target.closest && e.target.closest('#lore-modal-body, #view-lore')) {
    e.preventDefault();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  loadSavedData();
  renderCreatorBio();
  renderSocials();
  renderHome();
  renderOCs('All');
  renderLore();
  renderSketchbook();
  renderTodo();
  initStars();
  applySiteLanguage('auto');
  if (!document.getElementById('gt-script')) {
    const s = document.createElement('script');
    s.id = 'gt-script';
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(s);
  }
});
