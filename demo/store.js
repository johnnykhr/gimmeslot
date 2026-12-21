const $ = s => document.querySelector(s);
const themes = {
  'All games': catalog,
  'Mythology': [20,1,2,7,13],
  'Candy': [21,27,3,15,16,28],
  'Adventure': [23,4,6,10,12,18],
  'Animals': [22,26,17,19],
  'Fishing': [25,0,5,14],
  'Fantasy': [24,8,9,11]
};
let theme = 'All games', slide = 0;
const highlights = [20,21,23].map(i => catalog[i]);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let autoPaused = reducedMotion.matches;
let slideTimer;
const slideDelay = 5000;
function scheduleSlide() {
  clearTimeout(slideTimer);
  if (!$('#hero') || autoPaused || document.hidden) return;
  slideTimer = setTimeout(() => {
    const hero = $('#hero');
    if (hero && !hero.matches(':hover') && !hero.contains(document.activeElement) && !$('dialog').open) {
      slide = (slide + 1) % highlights.length;
      banner(true);
    }
    scheduleSlide();
  }, slideDelay);
}
const icon = g => '<img alt="" width="62" height="62" src="/demo/icons/'+g.slug+'.webp">';
function card(g) {
  return `<a class="entry" href="#${g.slug}">${icon(g)}<span>${g.title}<small>RTP ${g.rtp}%</small></span><b>View</b></a>`;
}
function banner(animate = false) {
  const g = highlights[slide];
  $('#hero').innerHTML = `<img class="art" src="/demo/${g.slug}.webp" alt="">
    <div class="caption"><strong>GAME SPOTLIGHT</strong><h2>${g.title}</h2>
    <p>Pragmatic Play · Default RTP ${g.rtp}%</p><a href="#${g.slug}">Play demo →</a></div>
    <div class="dots">${highlights.map((item,i)=>`<button aria-label="Show ${item.title}" data-slide="${i}" aria-pressed="${i===slide}"></button>`).join('')}<button type="button" class="rotation-toggle" data-rotation aria-label="${autoPaused?'Start':'Pause'} automatic slides" title="${autoPaused?'Play':'Pause'}">${autoPaused?'▶':'Ⅱ'}</button></div>`;
  if (animate && !reducedMotion.matches) {
    for (const element of $('#hero').querySelectorAll('.art,.caption')) {
      element.animate([{opacity:.25},{opacity:1}],{duration:450,easing:'ease-out'});
    }
  }
}
function shelf(label,games,kind='grid') {
  return `<h2>${label}</h2><div class="${kind}">${games.map(card).join('')}</div>`;
}
function render() {
  clearTimeout(slideTimer);
  const q = $('input').value.toLowerCase().trim();
  const all = theme === 'All games';
  const list = (all ? catalog : themes[theme].map(i=>catalog[i])).filter(g=>g.title.toLowerCase().includes(q));
  const container = $('#shelves');
  if (q || !all) {
    container.innerHTML = list.length ? shelf(theme+' · '+list.length,list) :
      '<h2>No matches</h2><button id="clear">Clear search and filters</button>';
    return;
  }
  container.innerHTML = '<div id="hero"></div>'+
    shelf('Editor’s picks',catalog.slice(20,29))+
    shelf('Five to try',[0,1,3,4,8].map(i=>catalog[i]),'rail')+
    shelf('More from Pragmatic Play',catalog.slice(0,20).filter(g=>![0,1,3,4,8].map(i=>catalog[i]).includes(g)));
  banner();
  scheduleSlide();
}
$('#themes').innerHTML = Object.keys(themes).map(t=>`<button aria-pressed="${t===theme}">${t}</button>`).join('');
$('input').oninput = render;
$('#themes').onclick = e => {
  if (!e.target.matches('button')) return;
  theme = e.target.textContent;
  for (const b of $('#themes').children) b.setAttribute('aria-pressed',b===e.target);
  render();
};
$('#shelves').onclick = e => {
  if (e.target.id==='clear') {
    $('input').value='';
    $('#themes button').click();
    $('input').focus();
  } else if (e.target.hasAttribute('data-rotation')) {
    autoPaused = !autoPaused;
    e.target.textContent = autoPaused ? '▶' : 'Ⅱ';
    e.target.setAttribute('aria-label', (autoPaused?'Start':'Pause')+' automatic slides');
    e.target.title = autoPaused?'Play':'Pause';
    if (!autoPaused && !e.target.matches(':focus-visible')) e.target.blur();
    scheduleSlide();
  } else if (e.target.hasAttribute('data-slide')) {
    slide=Number(e.target.dataset.slide);
    const keyboard = e.target.matches(':focus-visible');
    banner(true);
    if (keyboard) $('.dots [aria-pressed=true]').focus({preventScroll:true});
    scheduleSlide();
  }
};
const dialog = $('dialog');
let revealTimer;
function showGame() {
  const game = catalog.find(g=>g.slug===location.hash.slice(1));
  if (!game) return dialog.close();

  // Launch the public supplier demo directly. The supplier accepts cur=MYR.
  const url = new URL('https://demogamesfree.pragmaticplay.net/gs2c/openGame.do');
  url.searchParams.set('gameSymbol',game.gameSymbol);
  url.searchParams.set('websiteUrl','https://demogamesfree.pragmaticplay.net');
  url.searchParams.set('jurisdiction','99');
  url.searchParams.set('lobby_url','https://www.pragmaticplay.com/en/');
  url.searchParams.set('lang','en');
  url.searchParams.set('cur','MYR');

  $('#title').textContent=game.title;
  $('#info').textContent='Pragmatic Play · Default RTP '+game.rtp+'% · Free demo · 18+. Availability varies by region.';
  $('#source').href='https://i-gaming.tools/slot-games/'+game.slug+'/';
  $('#open').href=url.href;
  $('#player').innerHTML=`<div class="demo-shell loading">
    <iframe src="${url.href}" title="${game.title} demo" sandbox="allow-scripts allow-same-origin" allow="autoplay; fullscreen" allowfullscreen></iframe>
    <div class="demo-cover" aria-live="polite"><span class="loader"></span><strong>Loading ${game.title}</strong><small>Demo mode</small></div>
  </div>`;

  clearTimeout(revealTimer);
  // Brief site loading state, followed by the supplier's native game loader.
  revealTimer=setTimeout(()=>$('.demo-shell')?.classList.remove('loading'),3200);
  if (!dialog.open) dialog.showModal();
}
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{
  clearTimeout(revealTimer);
  $('#player').replaceChildren();
  if (location.hash) history.replaceState(null,'',location.pathname);
};
window.addEventListener('hashchange',showGame);
document.addEventListener('visibilitychange', scheduleSlide);
reducedMotion.addEventListener('change', () => {
  autoPaused = reducedMotion.matches;
  const toggle = $('[data-rotation]');
  if (toggle) {
    toggle.textContent = autoPaused?'▶':'Ⅱ';
    toggle.setAttribute('aria-label',(autoPaused?'Start':'Pause')+' automatic slides');
    toggle.title = autoPaused?'Play':'Pause';
  }
  scheduleSlide();
});
render();
showGame();
