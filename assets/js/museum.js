const grid = document.querySelector('#collection');
const template = document.querySelector('#exhibit');
const surprise = document.querySelector('#surprise');

// Only the homepage ornament opens the viewer. Keep the viewer's own footer decorative.
const entrance = document.querySelector('#viewer-entrance');
if (entrance) {
  const openViewer = () => location.assign('./component-viewer.html');
  let lastTap = -Infinity;
  entrance.addEventListener('dblclick', openViewer);
  entrance.addEventListener('click', event => {
    // Keyboard and assistive technology activate buttons with a zero click count.
    if (event.detail === 0) return openViewer();
    if (event.pointerType === 'touch' || (!event.pointerType && matchMedia('(hover: none)').matches)) {
      if (event.timeStamp - lastTap < 400) return openViewer();
      lastTap = event.timeStamp;
    }
  });
}

// Observe the card itself. Its preview starts clipped below the artwork, so
// native lazy loading on that image can wait for a scroll that never happens.
const nearViewport = typeof IntersectionObserver === 'undefined' ? null :
  new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      nearViewport.unobserve(target);
      const preview = target.querySelector('.preview');
      preview.src = preview.dataset.src;
    }
  }, { rootMargin: '350px' });

function addExhibit(project, index) {
  const link = template.content.firstElementChild.cloneNode(true);
  const url = new URL(project.url, document.baseURI);
  const localFile = location.protocol === 'file:' && url.protocol === 'file:';
  if (!localFile && !['https:', 'http:'].includes(url.protocol)) throw Error('Invalid project URL');
  link.href = url.href;
  link.id = project.id;
  link.dataset.style = project.style || 'default';
  const art = link.querySelector('img');
  if (index > 2) art.loading = 'lazy';
  art.src = project.thumbnail;
  if (project.preview) {
    const preview = new Image();
    preview.alt = '';
    preview.className = 'preview';
    preview.fetchPriority = 'low';
    // Keep the illustration visible until the preview is ready, even on a slow connection.
    preview.addEventListener('load', () => link.classList.add('ready'));
    link.querySelector('.strip').append(preview);
    if (index > 2 && nearViewport) {
      preview.dataset.src = project.preview;
      nearViewport.observe(link);
    } else {
      preview.src = project.preview;
    }
  }
  link.querySelector('.name').textContent = project.title;
  link.querySelector('.subtitle').textContent = project.subtitle || project.description || '';
  if (project.description) {
    // Keep the link name short and let the fuller description explain the project.
    link.setAttribute('aria-label', project.title);
    const description = link.querySelector('.description');
    description.id = project.id + '-description';
    description.textContent = project.description;
    link.setAttribute('aria-describedby', description.id);
  }
  grid.append(link);
}

// A tap on the illustration previews it. A second tap or either text line opens it.
let touchedCard;
document.addEventListener('pointerdown', event => {
  const card = event.target.closest('.card');
  if (touchedCard && (card !== touchedCard || event.pointerType !== 'touch')) {
    touchedCard.classList.remove('peek');
    touchedCard = null;
  }
});
grid.addEventListener('click', event => {
  const card = event.target.closest('.card.ready');
  const touch = event.pointerType === 'touch' || (!event.pointerType && matchMedia('(hover: none)').matches);
  if (!touch || !event.detail || !card || card === touchedCard || !event.target.closest('.picture')) return;
  event.preventDefault();
  card.classList.add('peek');
  touchedCard = card;
});

try {
  projects.forEach(addExhibit);
  surprise.hidden = projects.length < 2;
  surprise.addEventListener('click', () => {
    grid.children[Math.floor(Math.random() * grid.children.length)].click();
  });
} catch (error) {
  console.error(error);
  document.querySelector('#error').hidden = false;
}
