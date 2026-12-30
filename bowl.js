// "Build your bowl": draws the choices and hands the noodle type to the recipe
(() => {
  const form = document.getElementById('bowl-form');
  const bowl = document.getElementById('bowl');
  const names = { frozen: 'frozen', precooked: 'pre-cooked', semidried: 'semi-dried' };
  function draw() {
    const data = new FormData(form);
    const tops = data.getAll('top');
    const cold = data.get('temp') === 'cold';
    bowl.classList.toggle('cold', cold);
    bowl.querySelectorAll('[data-t]').forEach((g) => g.classList.toggle('on', tops.includes(g.dataset.t)));
    const list = [...form.querySelectorAll('[name="top"]:checked')].map((i) => i.nextElementSibling.textContent.toLowerCase());
    document.getElementById('bowl-text').textContent =
      `${cold ? 'Cold bukkake' : 'Hot kake'} udon, ${names[data.get('noodle')]} noodles${list.length ? ', with ' + list.join(', ') : ''}`;
    document.getElementById('bowl-tip').textContent = cold
      ? 'For cold udon: after boiling, rinse the noodles in iced water and pour over a little chilled, concentrated sauce instead of hot broth.'
      : 'For hot udon: follow the recipe steps and serve straight away.';
  }
  form.addEventListener('change', draw);
  document.getElementById('bowl-cook').addEventListener('click', () => {
    document.querySelector(`.noodle-tab[data-type="${new FormData(form).get('noodle')}"]`).click();
    document.getElementById('cook').scrollIntoView();
  });
  draw();
})();
