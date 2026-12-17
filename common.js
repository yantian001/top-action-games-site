const games=[
 ['FPS Strike Ops','Modern Arena','com.ta.strike.ops',1,'Squad up and compete in real-time multiplayer FPS battles across modern combat arenas.','集结小队，在现代战场上展开实时多人第一人称射击对战。'],
 ['FPS Online Strike','PVP Shooter','com.ta.online.strike.fps',1,'Join online PvP matches and take on rival players in fast-paced firefights.','加入快节奏的在线对战，与其他玩家一较高下。'],
 ['Critical Action','Gun Strike Ops','com.bl.critical.strike',0,'Take on counter-terrorism missions in a 3D offline shooter.','在 3D 离线射击游戏中挑战反恐任务。'],
 ['Blaze Strike','Pixel Fury FPS','com.supershoot.pixel.ops',1,'Drop into a pixel world of battle royale, zombie encounters and team fights.','进入像素世界，体验大逃杀、僵尸挑战与团队对抗。'],
 ['FPS Offline Strike','Missions','com.ta.offline.strike.force',0,'Play solo shooting and sniper missions wherever you are, even without a connection.','随时挑战单人射击和狙击任务，无需联网。'],
 ['Cover Strike','3D Team Shooter','com.gun.black.ops',0,'Lead your team through offline 3v3 battles across a variety of maps.','在多张地图上带队参加离线 3 对 3 对战。']
]
const $=s=>document.querySelector(s)
let zh=new URLSearchParams(location.search).get('lang')==='zh'
const t=s=>s.split('|')[+zh]
const link=g=>'https://play.google.com/store/apps/details?id='+g[2]

const email=i=>(['com.ta.strike.ops','com.supershoot.pixel.ops'].includes(games[i][2])?'strikeops66':'topactionsgame')+'@gmail.com'
function translate(){
 document.documentElement.lang=zh?'zh-CN':'en'
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t))
 $('#lang span').textContent=zh?'EN':'中文'
 document.querySelectorAll('a[href*=".html"]').forEach(a=>{
  const [path,hash]=a.getAttribute('href').split('#')
  a.href=path.split('?')[0]+(zh?'?lang=zh':'')+(hash?'#'+hash:'')
 })
}
$('#lang').onclick=()=>{zh=!zh;render()}
