const P={
 bdb1:{n:"Bain de bouche Violet · 1 boîte",p:19.90,e:"square"},
 bdb2:{n:"Bain de bouche Violet · 2 boîtes",p:32.90,e:"square"},
 bdb3:{n:"Bain de bouche Violet · 3 boîtes",p:44.90,e:"square"},
 bandes:{n:"Bandes éclat sans peroxyde (14)",p:16.90,e:"strips"},
 pastilles:{n:"Pastilles dentifrice menthe (60)",p:12.90,e:"tabs"},
 kit:{n:"Kit Sourire Complet",p:39.90,e:"flat"},
 duo:{n:"Duo Fraîcheur",p:27.90,e:"travel"}
};
const FREE=30;
const fmt=v=>v.toFixed(2).replace('.',',')+' €';
const get=()=>JSON.parse(localStorage.getItem('lumi_cart')||'[]');
const save=c=>{localStorage.setItem('lumi_cart',JSON.stringify(c));render()};
function add(id,sub,qty){const c=get();const k=id+(sub?'|s':'');const f=c.find(x=>x.k===k);if(f)f.q+=qty||1;else c.push({k,id,sub:!!sub,q:qty||1});save(c);toast('Ajouté au panier');openCart()}
function price(i){return P[i.id].p*(i.sub?.85:1)}
function total(){return get().reduce((s,i)=>s+price(i)*i.q,0)}
function setQ(k,d){const c=get();const f=c.find(x=>x.k===k);f.q+=d;save(c.filter(x=>x.q>0))}
function rm(k){save(get().filter(x=>x.k!==k))}
function line(i){const p=P[i.id];return `<div class="it"><div class="th"><img src="img/${p.e}.webp" alt=""></div><div class="in"><b>${p.n}</b>${i.sub?'<br><small style="color:var(--p)">Abonnement mensuel −15 %</small>':''}<br>${fmt(price(i))}<br><span class="qty"><button onclick="setQ('${i.k}',-1)">−</button><b>${i.q}</b><button onclick="setQ('${i.k}',1)">+</button></span> <button class="rm" onclick="rm('${i.k}')">Retirer</button></div><b>${fmt(price(i)*i.q)}</b></div>`}
function shipHTML(){const t=total();const left=FREE-t;return `${left>0?`Plus que <b>${fmt(left)}</b> pour la livraison offerte`:'Livraison offerte'}<div class="tr"><i style="width:${Math.min(100,t/FREE*100)}%"></i></div>`}
function render(){const c=get();const n=c.reduce((s,i)=>s+i.q,0);document.querySelectorAll('.count').forEach(e=>{e.textContent=n;e.style.display=n?'flex':'none'});
 const it=document.getElementById('dItems');if(it){it.innerHTML=c.length?c.map(line).join(''):'<div class="empty">Ton panier est vide.<br><br><a class="btn" href="boutique.html">Voir la boutique</a></div>';document.getElementById('dShip').innerHTML=shipHTML();document.getElementById('dTot').textContent=fmt(total())}
 const cp=document.getElementById('cartPage');if(cp){cp.innerHTML=c.length?c.map(line).join(''):'<div class="empty">Ton panier est vide.</div>';const t=total();const sh=t>=FREE||!t?0:4.90;document.getElementById('cpShip').innerHTML=shipHTML();document.getElementById('cpSub').textContent=fmt(t);document.getElementById('cpS').textContent=sh?fmt(sh):'Offerte';document.getElementById('cpTot').textContent=fmt(t+sh)}}
function openCart(){document.getElementById('drawer').classList.add('on');document.getElementById('dim').classList.add('on')}
function closeCart(){document.getElementById('drawer').classList.remove('on');document.getElementById('dim').classList.remove('on')}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1800)}
function checkout(){if(!get().length){toast('Ton panier est vide');return}closeCart();document.getElementById('co').classList.add('on')}
function menu(o){document.getElementById('menu').classList.toggle('on',o)}
document.addEventListener('DOMContentLoaded',()=>{render();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add('in');else io.observe(e)});
 const cd=document.querySelectorAll('.cdn');if(cd.length){const tick=()=>{const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);let s=Math.floor((m-n)/1000);const h=String(Math.floor(s/3600)).padStart(2,'0'),mi=String(Math.floor(s%3600/60)).padStart(2,'0'),se=String(s%60).padStart(2,'0');cd.forEach(e=>e.innerHTML=`<b>${h}</b>:<b>${mi}</b>:<b>${se}</b>`)};tick();setInterval(tick,1000)}
 const st=document.getElementById('sticky'),anchor=document.getElementById('addMain');if(st&&anchor){new IntersectionObserver(([e])=>st.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(anchor)}
 document.querySelectorAll('form.nl').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.innerHTML='<p style="font-weight:800">Merci, ton inscription est confirmée.</p>'});
});
/* product page */
let sel='bdb2',mode='one',ups=false;
function pick(id){sel=id;document.querySelectorAll('.pack').forEach(p=>p.classList.toggle('on',p.dataset.id===id));upd()}
function setMode(m){mode=m;document.querySelectorAll('.mode button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));upd()}
function upd(){const p=P[sel].p*(mode==='sub'?.85:1)+(ups?P.pastilles.p:0);document.querySelectorAll('.liveP').forEach(e=>e.textContent=fmt(p))}
function buyMain(){add(sel,mode==='sub');if(ups)add('pastilles')}
function thumb(i,b){document.querySelectorAll('.thumbs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.querySelectorAll('.gv').forEach((g,j)=>g.style.display=j===i?'block':'none')}
