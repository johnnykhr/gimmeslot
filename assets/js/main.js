// Source artwork, in order: iGaming Business's Playson launch listing,
// then Pragmatic Play's /game_pic/square/200/ supplier catalog.
const games = [
  {title:'Book of Gold 2: Double Hit', icon:'book-of-gold-2'},
  {title:'Gates of Olympus', icon:'gates-of-olympus'},
  {title:'Buffalo King', icon:'buffalo-king'},
  {title:'Wild West Gold', icon:'wild-west-gold'},
  {title:'Sweet Bonanza', icon:'sweet-bonanza'}
];
const modal=document.getElementById('modal');
const operators = [
  {"name":"ACES8","logo":"aces8.png","bonus":"Bonus details pending confirmation","description":"Check the current eligibility and turnover requirements before claiming an offer."},
  {"name":"MSIA8","logo":"msia8.png","bonus":"Up to 1.4% daily slot rebate plus 12% weekly cashback","description":"Players who care more about steady rebate value on regular slot deposits than a one-time sign-up push"},
  {"name":"BK8","logo":"bk8logo.svg","bonus":"288% slots welcome bonus up to MYR 2,880","description":"Players who want strong welcome bonus value plus sports, live casino, and slots in one account"},
  {"name":"SureWin","logo":"SureWin.gif","bonus":"Welcome bonus package for new players plus slot and weekend promos"},
  {"name":"MD88","logo":"md88.png","bonus":"288% Welcome Lucky Bonus up to MYR 2,880 on slots"},
  {"name":"96M","logo":"96m.png","bonus":"288% Magnificent Welcome Bonus up to MYR 2,880"},
  {"name":"ME88","logo":"me88.webp","bonus":"288% Welcome Jackpot Bonus up to MYR 2,880"},
  {"name":"JK8","logo":"jk8.webp","bonus":"MYR 10 no-deposit welcome credit plus a 50% first deposit bonus up to RM 388"},
  {"name":"PLAYX","logo":"playx.png","bonus":"Unlimited 1.8% daily cashback with no cap"},
  {"name":"KK8","logo":"kk8.png","bonus":"388% welcome bonus plus RM18 free credit with no deposit"},
  {"name":"U88","logo":"u88.png","bonus":"100% welcome bonus up to RM 800 at 12x turnover"},
  {"name":"GOD55","logo":"god55.webp","bonus":"255% welcome bonus up to MYR 2,500 across your first three deposits","description":"Players who want a staged welcome package instead of putting everything on a single first deposit"}
];
function openInfo(t,c){document.getElementById('modalTitle').textContent=t;document.getElementById('modalContent').textContent=c;modal.showModal()}
function showSearch(){document.getElementById('modalTitle').textContent='Search game profiles';document.getElementById('modalContent').innerHTML='<input id="q" placeholder="Search by game name" aria-label="Search games"><div id="results"></div>';modal.showModal();const q=document.getElementById('q');function update(){document.getElementById('results').innerHTML=games.map(game=>game.title).filter(x=>x.toLowerCase().includes(q.value.toLowerCase())).map(x=>'<p style="padding:8px 0;border-bottom:1px solid #eee">'+x+'</p>').join('')||'No matching games';}q.oninput=update;update();q.focus()}

const operatorLogo = op => `<img src="assets/images/operators/${op.logo}" alt="${op.name} logo">`;
document.getElementById('topThree').innerHTML = operators.slice(0, 3).map((op, i) => `
  <article class="feature-operator" id="op-${i}">
    <div class="rank">TOP ${i+1}</div>
    ${operatorLogo(op)}
    <h3>${op.name}</h3>
    <div class="bonus"><small>Best bonus</small>${op.bonus}</div>
    <p>${op.description}</p>
  </article>`).join('');

const operatorRows = document.getElementById('operatorsBody');
operatorRows.innerHTML = operators.slice(3).map((op, i) => `
  <tr>
    <td>#${i+4}</td>
    <td><div class="operator-cell">${operatorLogo(op)}<strong>${op.name}</strong></div></td>
    <td class="offer-copy">${op.bonus}</td>
    <td><button class="btn outline" data-index="${i+3}" aria-label="Details for ${op.name}">Details →</button></td>
  </tr>`).join('');
operatorRows.addEventListener('click', event => {
  const button = event.target.closest('button[data-index]');
  if (!button) return;
  const op = operators[button.dataset.index];
  openInfo(op.name, [op.bonus, op.description, 'Offer unverified. Check eligibility, turnover and withdrawal limits in the current terms.'].filter(Boolean).join('\n\n'));
});

document.querySelector('.directory-grid').innerHTML = operators.map((op, i) =>
  i < 3 ? `<a href="#op-${i}">${operatorLogo(op)}</a>`
    : `<button type="button" data-index="${i}" aria-label="Details for ${op.name}">${operatorLogo(op)}</button>`
).join('');
document.querySelectorAll('.directory-grid button').forEach(button => {
  button.onclick = () => operatorRows.querySelector(`button[data-index="${button.dataset.index}"]`).click();
});
document.getElementById('gamesGrid').innerHTML = games.map(({title, icon}) =>
  `<figure class="featured-game">
    <div class="game-icon"><img src="/assets/images/games/${icon}.png" alt="" width="200" height="200" loading="lazy"></div>
    <figcaption><h3>${title}</h3><small>Slot</small></figcaption>
  </figure>`
).join('');

const ticker = document.querySelector('.ribbon');
const pause = ticker.querySelector('button');
pause.onclick = () => {
  const paused = ticker.classList.toggle('paused');
  pause.textContent = paused ? '▶' : 'Ⅱ';
  pause.setAttribute('aria-label', paused ? 'Play ticker' : 'Pause ticker');
};

const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('.about-us .wrap, #spotlight .wrap > *, #directory .wrap > *, .section-top, .feature-operator, .tablewrap, .notice, .featured-game, .articles, .banner, .community, footer .wrap').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Keep the homepage in sync with the newest-first Feeds listing.
// The embedded cards remain usable if the listing cannot be loaded.
async function refreshFeeds() {
  const grid = document.getElementById('latest-feeds');
  if (!grid) return;
  const response = await fetch('/news/', {cache: 'no-cache'});
  if (!response.ok) return;
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  const cards = [];
  for (const item of page.querySelectorAll('#news-list .card')) {
    const link = item.querySelector('h2 a[href]');
    if (!link) continue;
    const url = new URL(link.getAttribute('href'), response.url);
    if (url.origin !== location.origin || !url.pathname.startsWith('/news/')) continue;
    const card = grid.firstElementChild.cloneNode(true);
    card.href = url.href;
    card.querySelector('h3').textContent = link.textContent.trim();
    card.querySelector('small').textContent = item.querySelector('.meta')?.textContent.trim() || '';
    const src = item.querySelector('img')?.getAttribute('src');
    if (src) card.querySelector('img').src = new URL(src, response.url).href;
    else card.querySelector('img').remove();
    cards.push(card);
    if (cards.length === 3) break;
  }
  if (cards.length) grid.replaceChildren(...cards);
}
refreshFeeds().catch(error => console.warn('Using saved Feeds cards', error));
