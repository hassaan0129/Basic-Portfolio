// ============================================
// PROJECT PAGE — loads data from projects.js
// ============================================

// Get project id from URL
const params     = new URLSearchParams(window.location.search);
const currentId  = params.get('id');

// Find current project and its index
const idx        = PROJECTS.findIndex(p => p.id === currentId);
const project    = PROJECTS[idx];

// ── Populate project details ──────────────────
if (project) {
  document.title = `${project.title} — Your Name`;

  document.getElementById('projectTitle').textContent = project.title;
  document.getElementById('projectMeta').textContent  = project.meta;

  // Video embed
  const placeholder = document.getElementById('videoPlaceholder');
  const embedDiv    = document.getElementById('videoEmbed');

  if (project.embed && project.embed.includes('YOUR_VIDEO_ID_HERE')) {
    // No real video yet — show placeholder
    placeholder.style.display = 'flex';
    embedDiv.style.display    = 'none';
  } else {
    // Real embed
    placeholder.style.display = 'none';
    embedDiv.innerHTML        = project.embed;
  }
} else {
  document.getElementById('projectTitle').textContent = 'Project not found';
}

// ── Prev / Next ───────────────────────────────
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const prevProject = PROJECTS[idx - 1];
const nextProject = PROJECTS[idx + 1];

if (prevProject) {
  prevBtn.href = `project.html?id=${prevProject.id}`;
  prevBtn.textContent = `← ${prevProject.title}`;
} else {
  prevBtn.style.visibility = 'hidden';
}

if (nextProject) {
  nextBtn.href = `project.html?id=${nextProject.id}`;
  nextBtn.textContent = `${nextProject.title} →`;
} else {
  nextBtn.style.visibility = 'hidden';
}

// ── Thumbnail strip ───────────────────────────
const strip = document.getElementById('thumbStrip');

PROJECTS.forEach(p => {
  const a   = document.createElement('a');
  a.href    = `project.html?id=${p.id}`;
  if (p.id === currentId) a.classList.add('current');

  const img = document.createElement('img');
  img.src   = p.thumb;
  img.alt   = p.title;
  img.loading = 'lazy';

  a.appendChild(img);
  strip.appendChild(a);
});

// ── Hamburger nav ─────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });
}
