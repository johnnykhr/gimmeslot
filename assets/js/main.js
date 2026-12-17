const games=['Book of Gold 2','Gates of Olympus','Buffalo King','Wild West Gold','Sweet Bonanza'];
const guides=[['What is RTP in slots?','Return to player is a theoretical percentage of total wagers returned over a very large number of plays. It does not predict individual results.'],['Slot volatility explained','Volatility describes the variability of outcomes. High volatility can involve long periods without payouts. All gambling carries risk.'],['Understanding slot risks','Random outcomes cannot be reliably predicted. No strategy guarantees profit. Set limits and avoid chasing losses.']];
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
function showSearch(){document.getElementById('modalTitle').textContent='Search game profiles';document.getElementById('modalContent').innerHTML='<input id="q" placeholder="Search by game name" aria-label="Search games"><div id="results"></div>';modal.showModal();const q=document.getElementById('q');function update(){document.getElementById('results').innerHTML=games.filter(x=>x.toLowerCase().includes(q.value.toLowerCase())).map(x=>'<p style="padding:8px 0;border-bottom:1px solid #eee">'+x+'</p>').join('')||'No matching games';}q.oninput=update;update();q.focus()}

const operatorLogo = op => `<img src="assets/images/operators/${op.logo}" alt="${op.name} logo">`;
document.getElementById('topThree').innerHTML = operators.slice(0, 3).map((op, i) => `
  <article class="feature-operator">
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

document.getElementById('gamesGrid').innerHTML=games.map((x,i)=>`<article class="game"><img src="assets/images/games/art${i}.png" alt="Illustrative ${x} artwork"><div class="body"><h3>${x}</h3><p>Sample game profile</p><div class="data"><div><small>RTP</small><strong>Unverified</strong></div><div><small>Type</small><strong>Slot</strong></div></div></div></article>`).join('');
document.getElementById('bars').innerHTML=['Provider A','Provider B','Provider C','Provider D','Provider E'].map((x,i)=>`<div class="bar"><span>${x}</span><div class="track"><div class="fill" style="width:${95-i*5}%"></div></div><strong>${(96.82-i*.08).toFixed(2)}%</strong></div>`).join('');
const guideSlugs=['what-is-rtp','slot-volatility-explained','responsible-gaming-basics'];
document.getElementById('articles').innerHTML=guides.map((x,i)=>`<article class="article"><img src="assets/images/guides/art${i+5}.png" alt="Guide illustration"><div class="body"><a href="/guides/${guideSlugs[i]}/" style="font-weight:800;color:inherit;text-decoration:none">${x[0]} →</a><p>${x[1].slice(0,84)}…</p><small>Educational guide · 4 min read</small></div></article>`).join('');
function draw(period){let pts=Array.from({length:25},(_,i)=>[56+i*21,184-i*(period===30?3.8:period===90?4.9:2.9)+Math.sin(i*1.7)*7]);let path=pts.map((p,i)=>(i?'L':'M')+p.join(' ')).join(' ');document.getElementById('chart').innerHTML=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffc400" stop-opacity=".35"/><stop offset="1" stop-color="#ffc400" stop-opacity="0"/></linearGradient></defs>${[40,80,120,160,200].map((y,i)=>`<path d="M55 ${y}H570" stroke="#e8e8e8"/><text x="0" y="${y+4}" font-size="11" fill="#777">${(97.2-i*.25).toFixed(2)}%</text>`).join('')}<path d="${path} L560 200 L56 200Z" fill="url(#g)"/><path d="${path}" fill="none" stroke="#efb500" stroke-width="3" stroke-linejoin="round"/><circle cx="${pts[24][0]}" cy="${pts[24][1]}" r="5" fill="#ffc400"/><text x="56" y="226" font-size="11" fill="#777">Start</text><text x="520" y="226" font-size="11" fill="#777">${period} days</text>`}
draw(90);document.querySelectorAll('#period button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#period button').forEach(x=>x.classList.remove('active'));b.classList.add('active');draw(+b.dataset.period)});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const observer = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}), {threshold:0.08});document.querySelectorAll('section .section-top, section .split, .tiles, .operator-showcase, .tablewrap, .gamegrid, .articles, .banner').forEach(el=>{el.classList.add('reveal');observer.observe(el)}); }
