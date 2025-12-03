let count = 0;
const countEl = document.getElementById('count');
const btn = document.getElementById('increment-btn');

btn.addEventListener('click', function() {
  count++;
  countEl.innerText = count;
});