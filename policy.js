const game=$('#game')
const kind=$('#kind')
const inbox='topactionsgame@gmail.com'
function compose(){
 const choice=games.findIndex(g=>g[2]===game.value)
 const to=choice<0?inbox:email(choice)
 const title=choice<0?t('[Enter game name]|[请填写游戏名称]'):game.selectedOptions[0].textContent
 const scope=kind.value==='account'
  ?t('Please delete my game account and the personal data associated with it.|请删除我的游戏账号及关联个人数据。')
  :t('Please delete only these records and keep my account if applicable: [specify records].|请仅删除以下记录，保留已有账号：[请注明记录]。')
 const subject=kind.selectedOptions[0].textContent+' - '+title
 const body=[title,scope,t('Player ID or nickname (if available): |玩家 ID 或昵称（如有）：'),t('Please confirm the outcome by email.|请通过邮件告知处理结果。')].join('\r\n')
 $('#recipient').textContent=to
 $('#recipient').href='mailto:'+to
 $('#compose').href='mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
}
function render(){
 translate()
 if(!game)return
 game.options[0].textContent=t('Other or unlisted game|其他游戏或未列出的游戏')
 kind.options[0].textContent=t('Delete account and associated data|删除账号及关联数据')
 kind.options[1].textContent=t('Delete specific data only|仅删除指定数据')
 compose()
}
if(game){
 for(const g of games) game.add(new Option(g[0]+' · '+g[1],g[2]))
 game.onchange=kind.onchange=compose
 $('.enhance').hidden=false
}
render()
const listings=$('#listings')
if(listings){
 for(const g of games){
  const item=document.createElement('li')
  const a=document.createElement('a')
  a.href='https://play.google.com/store/apps/datasafety?id='+encodeURIComponent(g[2])
  a.textContent=g[0]+' · '+g[1]+' ↗'
  item.append(a)
  listings.querySelector('ul').append(item)
 }
 listings.hidden=false
}
