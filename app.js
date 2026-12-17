let current=0, filter=0
const icon=id=>'<svg><use href="#'+id+'"/></svg>'
const pad=i=>String(i+1).padStart(2,'0')
function feature(i){
 current=(i+games.length)%games.length
 const g=games[current]
 $('#art').src='assets/'+current+'.webp'
 $('#copy').innerHTML=`<div class="label">${t('Featured game|精选游戏')}</div>
 <h1>${g[0]}<span>${g[1]}</span></h1><p>${g[4+Number(zh)]}</p>
 <a class="cta" href="${link(g)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 26" fill="currentColor"><path d="M2 2v22l11-11zM3 1l11 11 3.7-3.7zM3 25l11-11 3.7 3.7zM15 13l4-4 4 2.5q2 1.5 0 3L19 17z"/></svg>${t('Get it on Google Play|前往 Google Play 下载')}</a>`
 $('#steps').innerHTML=pad(current)+games.map((x,k)=>`<button aria-label="${x[0]}" class="${current===k?'on':''}" onclick="feature(${k})"></button>`).join('')+'<span>'+String(games.length).padStart(2,'0')+'</span>'
}
function catalog(){
 $('#filters').innerHTML=['All|全部','Online|在线','Offline|离线'].map((v,i)=>`<button aria-pressed="${filter===i}" onclick="filter=${i};catalog()">${t(v)}</button>`).join('')
 $('#grid').innerHTML=games.map((g,i)=>filter&&filter!==2-g[3]?'':`<a class="card" href="${link(g)}" target="_blank" rel="noopener">
 <div class="thumb"><img src="assets/${i}.webp" alt=""><small>${t(g[3]?'Online|在线':'Offline|离线')}</small></div>
 <div class="row"><div><h3>${g[0]}</h3>${g[1]}</div>${icon('external')}</div></a>`).join('')
}
function render(){
 translate()
 $('#contacts').innerHTML=games.map((g,i)=>`<a class="row" href="mailto:${email(i)}?subject=${encodeURIComponent(g[0])}">${g[0]}${icon('external')}</a>`).join('')
 $('#contacts').insertAdjacentHTML('beforeend','<a class="row" href="mailto:topactionsgame@gmail.com">'+t('Other games|其他游戏')+icon('external')+'</a>')
 feature(current);catalog()
}

$('#prev').onclick=()=>feature(current-1)
$('#next').onclick=()=>feature(current+1)
document.querySelectorAll('.help').forEach(b=>b.onclick=()=>$('dialog').showModal())
$('#close').onclick=()=>$('dialog').close()
function highlight(){
 const down=$('#games').getBoundingClientRect().top<innerHeight*.45
 document.querySelectorAll('nav a').forEach((a,i)=>a.classList.toggle('active',i===+down))
}
addEventListener('scroll',highlight)
render();highlight()

