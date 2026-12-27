// An editor for the viewer only. The shared catalog stays untouched until a user
// explicitly replaces projects.js with the exported file in their repository.
(() => {
  const collection = document.querySelector('#collection');
  const arrange = document.querySelector('#arrange');
  const panel = document.querySelector('#organizer-panel');
  const reset = document.querySelector('#reset-order');
  const download = document.querySelector('#export-order');
  const state = document.querySelector('#order-state');
  const message = document.querySelector('#order-message');
  const help = document.querySelector('#arrange-help');
  const previewHelp = document.querySelector('#preview-help');
  const surpriseButton = document.querySelector('#surprise');
  if (!collection || !arrange || typeof projects === 'undefined') return;

  const initial = Array.from(collection.children);
  const byId = new Map(projects.map(project => [project.id, project]));
  if (initial.length !== projects.length || byId.size !== initial.length ||
      !initial.every(card => byId.has(card.id))) return;
  if (initial.length < 2) return;

  const attributes = ['href', 'tabindex', 'role', 'aria-pressed', 'aria-describedby', 'draggable'];
  const original = new Map(initial.map(card => [
    card, attributes.map(name => [name, card.getAttribute(name)])
  ]));
  const imageDrag = new Map(initial.flatMap(card => Array.from(card.querySelectorAll('img'),
    img => [img, img.getAttribute('draggable')])));
  let editing = false;
  let picked = null;
  let dragging = null;
  let destination = null;

  const cards = () => Array.from(collection.children);
  const title = card => byId.get(card.id).title;
  const changed = () => cards().some((card, index) => card !== initial[index]);
  function update() {
    state.textContent = changed() ? 'Draft order • ' + initial.length + ' projects' : 'Catalog order • ' + initial.length + ' projects';
    reset.disabled = !changed();
    panel.hidden = !editing && !changed();
    help.hidden = !editing;
  }
  function pick(card) {
    if (picked) {
      picked.classList.remove('is-picked');
      if (editing) picked.setAttribute('aria-pressed', 'false');
    }
    picked = card;
    if (picked) {
      picked.classList.add('is-picked');
      picked.setAttribute('aria-pressed', 'true');
    }
  }
  function pointTo(card) {
    destination?.classList.remove('is-destination');
    destination = card;
    destination?.classList.add('is-destination');
  }
  function finishDrag() {
    dragging?.classList.remove('is-dragging');
    dragging = null;
    pointTo(null);
  }
  function setEditing(active) {
    finishDrag();
    pick(null);
    editing = active;
    collection.dataset.arranging = String(active);
    arrange.setAttribute('aria-pressed', String(active));
    arrange.querySelector('span').textContent = active ? 'Done arranging' : 'Arrange cards';
    surpriseButton.disabled = active;
    previewHelp.hidden = active;
    for (const card of initial) {
      if (active) {
        card.removeAttribute('href');
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-pressed', 'false');
        card.setAttribute('aria-describedby', [card.getAttribute('aria-describedby'), help.id].filter(Boolean).join(' '));
        card.draggable = true;
        card.classList.remove('peek');
      } else {
        for (const [name, value] of original.get(card)) {
          if (value === null) card.removeAttribute(name);
          else card.setAttribute(name, value);
        }
      }
    }
    for (const [img, value] of imageDrag) {
      if (active) img.draggable = false;
      else if (value === null) img.removeAttribute('draggable');
      else img.setAttribute('draggable', value);
    }
    message.textContent = active
      ? 'Choose a new position. Nothing is saved to the museum yet.'
      : 'Browse the draft order normally, or download it to keep your changes.';
    update();
  }

  function move(card, target, refocus = false) {
    if (!editing || !card || !target || card === target) return false;
    const order = cards();
    const from = order.indexOf(card);
    const to = order.indexOf(target);
    if (from === -1 || to === -1) return false;
    // Move into the target's old slot, shifting the intervening cards.
    collection.insertBefore(card, from < to ? target.nextElementSibling : target);
    if (refocus) card.focus({preventScroll:true});
    message.textContent = title(card) + ' moved to position ' + (to + 1) + ' of ' + order.length + '.';
    update();
    return true;
  }
  function activate(card) {
    if (picked === card) {
      pick(null);
      message.textContent = 'Selection cleared.';
    } else if (picked) {
      const source = picked;
      pick(null);
      move(source, card);
    } else {
      pick(card);
      message.textContent = title(card) + ' picked up. Choose its destination.';
    }
  }

  arrange.hidden = false;
  arrange.addEventListener('click', () => setEditing(!editing));
  collection.addEventListener('click', event => {
    if (!editing) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const card = event.target.closest('.card');
    if (card && !dragging) activate(card);
  }, true);

  collection.addEventListener('keydown', event => {
    if (!editing) return;
    const card = event.target.closest('.card');
    if (!card) return;
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      if (!event.repeat) activate(card);
    } else if (event.key === 'Escape') {
      pick(null);
      message.textContent = 'Selection cleared.';
    } else if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
      event.preventDefault();
      const order = cards();
      const index = order.indexOf(card);
      const to = event.key === 'Home' ? 0 : event.key === 'End' ? order.length - 1
        : index + (['ArrowUp','ArrowLeft'].includes(event.key) ? -1 : 1);
      pick(null);
      if (move(card, order[to], true)) card.scrollIntoView({block:'nearest', inline:'nearest'});
    }
  });

  // Native desktop dragging also handles dragging across rows and autoscrolling.
  // Tap-to-pick/drop remains available on devices without native drag and drop.
  collection.addEventListener('dragstart', event => {
    if (!editing) return;
    const card = event.target.closest('.card');
    if (!card || !event.dataTransfer) return;
    dragging = card;
    pick(card);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', card.id);
    card.classList.add('is-dragging');
  });
  collection.addEventListener('dragover', event => {
    if (!editing || !dragging) return;
    const card = event.target.closest('.card');
    if (card && card !== dragging) {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      if (destination !== card) pointTo(card);
    } else pointTo(null);
  });
  collection.addEventListener('dragleave', event => {
    if (destination && !destination.contains(event.relatedTarget)) pointTo(null);
  });
  collection.addEventListener('drop', event => {
    if (!editing || !dragging) return;
    event.preventDefault();
    const source = dragging;
    const target = event.target.closest('.card');
    finishDrag();
    pick(null);
    move(source, target);
  });
  collection.addEventListener('dragend', () => {
    finishDrag();
    if (editing) pick(null);
  });

  reset.addEventListener('click', () => {
    pick(null);
    finishDrag();
    collection.append(...initial);
    message.textContent = 'Restored the original catalog order.';
    update();
    if (panel.hidden) arrange.focus();
  });

  download.addEventListener('click', () => {
    const ordered = cards().map(card => byId.get(card.id));
    if (ordered.length !== projects.length || ordered.some(project => !project) ||
        new Set(ordered).size !== projects.length) {
      message.textContent = 'Cannot export an incomplete catalog. Reload the viewer and try again.';
      return;
    }
    const source = '// Classic script so this one catalog works on GitHub Pages and when opened from disk.\n'
      + 'const projects = ' + JSON.stringify(ordered, null, 2) + ';\n';
    const url = URL.createObjectURL(new Blob([source], {type:'text/javascript;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'projects.js';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    message.textContent = 'Replace the repository’s projects.js with the download, then review and commit through Git.';
  });
  update();
})();
