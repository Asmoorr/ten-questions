import { createStage } from './stage.js';

const questions = [
  'Десять вопросов',
  'Какое было самое счастливое время в вашей жизни? Почему?',
  'Какие 3 качества вы бы в себе изменили?',
  'Какие 3 качества вы в себе цените?',
  'Существует ли любовь? Что вы об этом думаете?',
  'Что такое для вас дом? Вы сейчас дома?',
  'Какая у вас сейчас цель?',
  'Нужно ли для счастья много денег?',
  'Умирать или убивать?',
  'Что такое искусство? Вы считаете себя его частью?',
  'Есть 2 бассейна: с говном и со спермой. Куда сам нырнёшь, куда кента свалишь?'
];
const colors = ['#fff0f4','#fff0e9','#fdeaf6','#fff1f4','#ffe9ef','#fff1e9','#f6eefb','#fff3e9','#f3ecfa','#feeaf2','#ffeff5'];
const title = document.querySelector('h1');
const number = document.querySelector('#number');
const next = document.querySelector('#next');
const prev = document.querySelector('#prev');
const stage = createStage(document.querySelector('#stage'));
let current = 0;

const dots = questions.map((_, index) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label', index ? 'Вопрос ' + index : 'Титульный слайд');
  button.addEventListener('click', () => go(index));
  document.querySelector('#dots').append(button);
  return button;
});

function show() {
  const index = Number(location.hash.slice(1));
  current = Number.isInteger(index) && index >= 0 && index < questions.length ? index : 0;
  title.textContent = questions[current];
  number.textContent = current ? String(current).padStart(2, '0') : '';
  document.body.classList.toggle('cover', current === 0);
  document.body.style.backgroundColor = colors[current];
  prev.disabled = current === 0;
  next.disabled = current === questions.length - 1;
  dots.forEach((dot, index) => dot.setAttribute('aria-current', String(index === current)));
  stage(current);
}

function go(index) {
  if (index >= 0 && index < questions.length && index !== current) location.hash = String(index);
}
prev.onclick = () => go(current - 1);
next.onclick = () => go(current + 1);
window.addEventListener('hashchange', show);
window.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
  const moves = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: questions.length - 1 };
  if (!(event.key in moves)) return;
  event.preventDefault();
  go(moves[event.key]);
});
let start;
document.querySelector('main').addEventListener('touchstart', event => { start = event.changedTouches[0].clientX; }, { passive: true });
document.querySelector('main').addEventListener('touchend', event => {
  const delta = event.changedTouches[0].clientX - start;
  if (Math.abs(delta) > 55) go(current - Math.sign(delta));
}, { passive: true });
show();
