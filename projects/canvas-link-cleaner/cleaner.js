'use strict';

const input = document.getElementById('input');
const output = document.getElementById('output');
const topStatus = document.getElementById('status-top');
const bottomStatus = document.getElementById('status-bottom');

const allowed = new Set(['ol', 'ul', 'li', 'div', 'p', 'br', 'b', 'strong', 'i', 'em', 'u', 's', 'sub', 'sup', 'a']);
const discard = new Set(['script', 'style', 'template', 'noscript', 'iframe', 'object', 'embed', 'form', 'textarea', 'select', 'button', 'img', 'audio', 'video']);

function webLink(value) {
  try {
    const url = new URL(value);
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    // Missing, relative or malformed URLs keep their readable text.
  }
  return null;
}

// Build a new tree. Never adopt pasted nodes or copy arbitrary attributes.
function safeContent(source) {
  const fragment = document.createDocumentFragment();

  function copyChildren(parent, target) {
    for (const node of parent.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        target.append(document.createTextNode(node.data));
        continue;
      }
      if (node.namespaceURI !== 'http://www.w3.org/1999/xhtml') continue;
      const tag = node.localName;
      if (discard.has(tag)) continue;

      const href = tag === 'a' && webLink(node.getAttribute('href'));
      if (!allowed.has(tag) || (tag === 'a' && !href)) {
        copyChildren(node, target);
        continue;
      }

      const element = document.createElement(tag);
      if (href) element.href = href;
      if (tag === 'ol' || tag === 'li') {
        const attr = tag === 'ol' ? 'start' : 'value';
        const number = node.getAttribute(attr);
        if (/^-?\d+$/.test(number)) element.setAttribute(attr, number);
      }
      if (tag === 'ol') {
        if (node.hasAttribute('reversed')) element.reversed = true;
        const type = node.getAttribute('type');
        if (/^[1aAiI]$/.test(type)) element.type = type;
      }
      copyChildren(node, element);
      target.append(element);
    }
  }

  copyChildren(source, fragment);
  return fragment;
}

function clipboardContent(data) {
  const html = data.getData('text/html');
  if (html) {
    // Parse only inside an inert template. Its contents never enter the page.
    const template = document.createElement('template');
    template.innerHTML = html;
    const fragment = safeContent(template.content);
    if (fragment.textContent.trim()) return fragment;
  }

  const fragment = document.createDocumentFragment();
  data.getData('text/plain').split(/\r\n?|\n/).forEach((line, index) => {
    if (index) fragment.append(document.createElement('br'));
    if (line) fragment.append(document.createTextNode(line));
  });
  return fragment;
}

function paste(event) {
  event.preventDefault();
  if (!event.clipboardData) return;
  const fragment = clipboardContent(event.clipboardData);
  const last = fragment.lastChild;
  if (!last) return;

  const box = event.currentTarget;
  const selection = window.getSelection();
  const range = selection.rangeCount ? selection.getRangeAt(0) : document.createRange();
  if (!box.contains(range.commonAncestorContainer)) {
    range.selectNodeContents(box);
    range.collapse(false);
  }
  range.deleteContents();
  range.insertNode(fragment);
  range.setStartAfter(last);
  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
}

for (const box of [input, output]) {
  box.addEventListener('paste', paste);
  box.addEventListener('drop', event => event.preventDefault());
  box.addEventListener('beforeinput', event => {
    if (/^insertFrom(Paste|Drop)/.test(event.inputType)) event.preventDefault();
  });
  // If the script fails to load, neither field accepts unsanitized content.
  box.contentEditable = 'true';
}

function clean() {
  if (!input.textContent.trim()) {
    topStatus.textContent = 'Paste something first.';
    return;
  }

  const result = safeContent(input);
  const notice = /Links\s+to\s+an\s+external\s+site\.?/gi;
  // Canvas sometimes splits the notice across several elements inside a link.
  for (const link of result.querySelectorAll('a')) {
    const label = link.textContent.replace(notice, '').replace(/,\s*$/, '').trim();
    if (label) link.textContent = label;
    else link.remove();
  }
  result.normalize();
  const text = document.createTreeWalker(result, NodeFilter.SHOW_TEXT);
  while (text.nextNode()) {
    text.currentNode.data = text.currentNode.data.replace(notice, '');
  }
  output.replaceChildren(result);
  topStatus.textContent = 'Done — see cleaned result below.';
  bottomStatus.textContent = '';
}

async function copyResult() {
  if (navigator.clipboard?.write && window.ClipboardItem) {
    // Both formats come from the same rebuilt DOM, including any manual edits.
    const item = new ClipboardItem({
      'text/html': new Blob([output.innerHTML], { type: 'text/html' }),
      'text/plain': new Blob([output.innerText], { type: 'text/plain' })
    });
    await navigator.clipboard.write([item]);
    return true;
  }

  // Support browsers without rich clipboard writes.
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(output);
  selection.removeAllRanges();
  selection.addRange(range);
  try {
    return document.execCommand('copy');
  } finally {
    selection.removeAllRanges();
  }
}

async function copyOut() {
  if (!output.textContent.trim()) {
    bottomStatus.textContent = 'Nothing to copy yet.';
    return;
  }
  output.replaceChildren(safeContent(output));
  try {
    if (await copyResult()) {
      bottomStatus.textContent = 'Copied — paste into Google Docs.';
      setTimeout(() => { bottomStatus.textContent = ''; }, 3500);
      return;
    }
  } catch {
    // Clipboard permission was unavailable.
  }
  bottomStatus.textContent = 'Select the text above and copy manually.';
}

document.getElementById('clean').addEventListener('click', clean);
document.getElementById('copy').addEventListener('click', copyOut);
document.getElementById('clear').addEventListener('click', () => {
  input.replaceChildren();
  output.replaceChildren();
  topStatus.textContent = '';
  bottomStatus.textContent = '';
});
