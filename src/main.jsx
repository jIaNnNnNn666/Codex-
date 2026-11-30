import projects from './projects.js';
import './styles.css';

const chosenProject = projects.find(project => project.id === new URLSearchParams(location.search).get('project'));
const coverAlt = project => `${project.title} 项目封面`;

function renderProjectCard(project) {
  return `
    <a class="project-card card-${project.id}" href="?project=${project.id}">
      <div class="card-cover">
        <img src="${project.cover}" alt="" loading="lazy" decoding="async">
      </div>
      <div class="card-content">
        <p class="card-category">${project.category}</p>
        <h3>${project.title}</h3>
        <p class="card-description">${project.description}</p>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </div>
    </a>`;
}

function renderProjectPage(project) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  document.title = `${project.title} · 刘伟键设计作品集`;
  document.querySelector('#home-view').hidden = true;
  const detail = document.querySelector('#detail-view');
  detail.hidden = false;
  detail.innerHTML = `
    <a class="back-link" href="./#work"><span aria-hidden="true">←</span> 返回项目列表</a>
    <div class="detail-heading">
      <div><p class="kicker">${project.category}</p><h1 id="detail-title">${project.title}</h1><p>${project.description}</p></div>
      <img src="${project.cover}" alt="${coverAlt(project)}" fetchpriority="high">
    </div>
    <div class="section-head detail-section-head"><div><p class="kicker">PROJECT GALLERY</p><h2>项目图集<span aria-hidden="true">✦</span></h2></div><p class="section-meta">${project.gallery.length} 张作品</p></div>
    <div class="gallery gallery-${project.id}">${project.gallery.map((item, index) => `
      <button class="gallery-item" type="button" data-image-index="${index}" aria-label="放大图片：${item.alt}">
        <img src="${item.image}" alt="${item.alt}" loading="lazy" decoding="async">
        <span class="gallery-expand" aria-hidden="true">↗</span>
      </button>`).join('')}</div>
    <a class="next-project" href="?project=${next.id}"><div><span>下一个项目</span><strong>${next.title}</strong></div><span class="card-arrow" aria-hidden="true">↗</span></a>`;
  wireLightbox(detail, project.gallery);
}

function wireLightbox(detail, gallery) {
  const dialog = document.querySelector('#lightbox');
  const image = document.querySelector('#lightbox-image');
  const stage = dialog.querySelector('.lightbox-stage');
  const counter = document.querySelector('#lightbox-counter');
  const caption = document.querySelector('#lightbox-caption');
  let currentIndex = 0;
  let opener;

  function showImage(index) {
    currentIndex = (index + gallery.length) % gallery.length;
    const current = gallery[currentIndex];
    image.src = current.image;
    image.alt = current.alt;
    counter.textContent = `${currentIndex + 1} / ${gallery.length}`;
    caption.textContent = current.alt;
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  }

  detail.addEventListener('click', event => {
    const button = event.target.closest('[data-image-index]');
    if (!button) return;
    opener = button;
    showImage(Number(button.dataset.imageIndex));
    dialog.showModal();
    document.documentElement.classList.add('has-dialog');
  });

  dialog.addEventListener('click', event => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'close' || event.target === dialog) dialog.close();
    if (action === 'prev') showImage(currentIndex - 1);
    if (action === 'next') showImage(currentIndex + 1);
  });

  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('has-dialog');
    opener?.focus({preventScroll: true});
  });
}

function wirePlushMoods() {
  const button = document.querySelector('#plush-moods');
  const status = document.querySelector('#plush-mood');
  const moods = [
    {label: '喜 · 挥手', image: button.querySelector('img')},
    {label: '怒 · 生闷气', src: new URL('./sky-assets/plush-angry.webp', import.meta.url).href},
    {label: '哀 · 抹泪', src: new URL('./sky-assets/plush-sad.webp', import.meta.url).href},
    {label: '乐 · 大笑', src: new URL('./sky-assets/plush-laugh.webp', import.meta.url).href},
  ];

  for (const mood of moods.slice(1)) {
    const image = new Image();
    image.className = 'plush-image';
    image.alt = '';
    image.decoding = 'async';
    image.fetchPriority = 'low';
    image.src = mood.src;
    mood.image = image;
    button.append(image);
  }

  let requested = 0;
  let visible = 0;

  async function changeMood(direction) {
    requested = (requested + direction + moods.length) % moods.length;
    const next = requested;
    const mood = moods[next];
    try {
      await mood.image.decode();
    } catch {
      return;
    }
    if (next !== requested || next === visible) return;

    moods[visible].image.classList.remove('is-current');
    mood.image.classList.add('is-current');
    status.textContent = mood.label;
    visible = next;
  }

  button.addEventListener('click', () => changeMood(1));
  button.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    changeMood(event.key === 'ArrowLeft' ? -1 : 1);
  });
}

if (chosenProject) {
  renderProjectPage(chosenProject);
} else {
  wirePlushMoods();
  document.querySelector('#work-grid').innerHTML = projects.map(renderProjectCard).join('');
  if (location.hash === '#work' || new URLSearchParams(location.search).get('return') === 'work') {
    requestAnimationFrame(() => document.querySelector('#work').scrollIntoView({behavior: 'instant'}));
  }
}
