(() => {
  const tools = document.querySelector('.feed-tools');
  const input = tools.querySelector('input');
  const buttons = tools.querySelectorAll('button');
  const empty = document.querySelector('.feed-empty');
  const guides = document.querySelector('#guides');
  const jump = document.querySelector('.guide-jump');
  const grids = document.querySelectorAll('main .grid');
  const normalize = text => text.toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  let category = 'All';

  // New posts can set data-category explicitly or use the editorial topic.
  const posts = [...document.querySelectorAll('main .card')].map(card => {
    const label = card.querySelector('.eyebrow')?.textContent || '';
    const title = card.querySelector('h2').textContent;
    const inferred = /\b(events?|conference|expo|summit|webinar)\b/i.test(label) ? 'Events'
      : /^(how|what|why|when|can|does|understanding)\b/i.test(title) || /guide|education|analysis|explainer|article/i.test(label) ? 'Articles' : 'News';
    const type = card.dataset.category || inferred;
    return {card, type, text: normalize([type, ...Array.from(card.children, el => el.textContent)].join(' '))};
  });

  function filter() {
    const words = normalize(input.value).split(' ');
    let count = 0;
    for (const {card, type, text} of posts) {
      card.hidden = (category !== 'All' && type !== category) || !words.every(word => text.includes(word));
      if (!card.hidden) count++;
    }
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.textContent === category)));
    grids.forEach(grid => grid.hidden = !grid.querySelector('.card:not([hidden])'));
    guides.hidden = jump.hidden = guides.nextElementSibling.hidden;
    empty.hidden = count !== 0;
    empty.querySelector('p').textContent = category === 'Events' && !posts.some(p => p.type === 'Events')
      ? 'No events published yet.' : 'No matching posts. Try another search or category.';
    document.querySelector('.feed-status').textContent = count + (count === 1 ? ' post' : ' posts');
  }
  input.addEventListener('input', filter);
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.textContent;
    filter();
  }));
  empty.querySelector('button').addEventListener('click', () => {
    input.value = '';
    category = 'All';
    filter();
    input.focus();
  });
  tools.hidden = false;
  filter();
})();
