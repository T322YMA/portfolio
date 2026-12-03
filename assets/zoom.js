const gallery = document.querySelector('.content');
const toolbar = document.createElement('div');
toolbar.className = 'zoom-controls';
toolbar.setAttribute('role', 'group');
toolbar.setAttribute('aria-label', '作品图缩放');
const levels = [.5, .75, 1, 1.25, 1.5, 2, 3];
let step = 2;
const viewport = gallery.parentElement;
const images = [...gallery.querySelectorAll('img')];
function layout() {
  const padding = parseFloat(getComputedStyle(gallery).paddingLeft) * 2;
  const base = Math.min(900, viewport.clientWidth);
  gallery.style.setProperty('--gallery-width', (base - padding) * levels[step] + padding + 'px');
}
layout();
window.addEventListener('resize', layout);
function resize(next) {
  const x = viewport.clientWidth / 2;
  const y = (document.querySelector('.top-bar').getBoundingClientRect().bottom + innerHeight) / 2;
  const anchor = images.find(image => image.getBoundingClientRect().bottom >= y) || images.at(-1);
  const before = anchor.getBoundingClientRect();
  const fx = (x - before.left) / before.width;
  const fy = (y - before.top) / before.height;
  step = next;
  layout();
  const after = anchor.getBoundingClientRect();
  viewport.scrollLeft += after.left + fx * after.width - x;
  window.scrollBy({ top: after.top + fy * after.height - y, behavior: 'instant' });
  toolbar.firstElementChild.disabled = step === 0;
  toolbar.lastElementChild.disabled = step === levels.length - 1;
}
for (const [label, mark, action] of [
  ['缩小', 'M7.2 10h5.6', () => resize(step - 1)],
  ['恢复默认大小', 'M8.7 8l1.8-1v6', () => resize(2)],
  ['放大', 'M7.2 10h5.6M10 7.2v5.6', () => resize(step + 1)]
]) {
  const button = document.createElement('button');
  button.title = label;
  button.setAttribute('aria-label', label);
  button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"><circle cx="10" cy="10" r="7.4"/><path d="M15.4 15.4l5.3 5.3"/><path d="' + mark + '"/></svg>';
  button.addEventListener('click', action);
  toolbar.append(button);
}
document.querySelector('.top-bar').append(toolbar);
