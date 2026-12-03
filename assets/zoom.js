const gallery = document.querySelector('.content');
const toolbar = document.createElement('div');
toolbar.className = 'zoom-controls';
toolbar.setAttribute('role', 'group');
toolbar.setAttribute('aria-label', '作品图缩放');
const levels = [.5, .75, 1, 1.25, 1.5, 2, 3];
let step = 2;
function resize(next) {
  step = next;
  gallery.style.setProperty('--image-width', levels[step] * 100 + '%');
  gallery.style.setProperty('--image-limit', levels[step] * 900 + 'px');
  toolbar.firstElementChild.disabled = step === 0;
  toolbar.lastElementChild.disabled = step === levels.length - 1;
}
for (const [label, mark, action] of [
  ['缩小', 'M5 9h8', () => resize(step - 1)],
  ['恢复默认大小', 'M7 7l2-1v7', () => resize(2)],
  ['放大', 'M5 9h8m-4-4v8', () => resize(step + 1)]
]) {
  const button = document.createElement('button');
  button.title = label;
  button.setAttribute('aria-label', label);
  button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="9" r="7"/><path d="M14 14l7 7"/><path d="' + mark + '"/></svg>';
  button.addEventListener('click', action);
  toolbar.append(button);
}
document.body.append(toolbar);
