'use strict'
const $=s=>document.querySelector(s)
const home=$('#home'), leave=$('#leave'), sky=$('.kb-sky'), hero=$('.kb-hero'), sticker=$('.kb-sticker')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const track=$('.kb-track'), sheet=$('#kb-sheet'), album=$('#album')
const entries={
  here:['在在在','刚点名，本龙就到了！'],
  front:['前排有座','往这边坐，给你留了个小板凳。'],
  early:['早说嘛','早说嘛，本龙差点就下班了。'],
  busy:['已读乱回','已读。回的是上一条。'],
  human:['转人工','能转人工吗？本龙也想找客服。'],
  hard:['这题超纲','这题超纲了，换个简单的夸夸本龙。'],
  cast:['你来演','这集的主角，就决定是你了。'],
  gift:['新图到货','快拆快拆，里面还是本龙！'],
  welcome:['欢迎股东','欢迎股东，请坐。茶水自带。'],
  choose:['就你了','今天的奶茶赞助商，就你了。'],
  pat:['摸摸头','别停呀，另一边也要！'],
  protest:['本龙不服','本龙不服，申请当场复议！'],
  approved:['准了','本龙亲自监督你盖章。'],
  again:['睡醒再议','天大的事，睡醒再议。'],
  bye:['先撤啦','打卡成功，本龙先撤啦。'],
  nope:['本龙不干','不干了！除非加珍珠。'],
  four:['四个字','只剩四个字，批个假呗。'],
  ghost:['灵魂下班','活还没干完，额度先下班了。'],
  qaq:['键盘冒烟','本龙的眼泪，差点把键盘泡了。'],
  sit:['瘫坐','别扶，地上凉快。'],
  lost:['本龙懵了','咦？谁把电量表拔了？']
}
const webp=new Set(['pat','nope','ghost','four','choose','bye'])
const square=new Set(['welcome','approved','again','cast','sit'])
const total=Object.keys(entries).length, storage='dragon-stamps-v1'
const collected=new Set()
try{
  const read=JSON.parse(localStorage.getItem(storage))
  if(Array.isArray(read))for(const key of read)if(Object.hasOwn(entries,key))collected.add(key)
}catch{}
function mark(key){
  if(Object.hasOwn(entries,key)&&!collected.has(key)){
    collected.add(key)
    try{localStorage.setItem(storage,JSON.stringify([...collected]))}catch{}
  }
  $('#count').textContent=collected.size+'/'+total
}
mark()
function artPath(key,still=false){
  if(!Object.hasOwn(entries,key))return './art/'+key+'.webp'
  return './art/'+key+(still||motion.matches?'-still.webp':webp.has(key)?'.webp':'.gif')
}
function picture(parent,name){
  const frame=parent.querySelector('.kb-pic'), img=frame.firstElementChild
  const [key,side]=name.split('-')
  if(side)frame.dataset.split=side
  else delete frame.dataset.split
  frame.dataset.name=name
  frame.toggleAttribute('data-word',!!entries[key]&&!square.has(key)&&!['pat','qaq'].includes(key)||['huff','catch'].includes(key))
  frame.toggleAttribute('data-blanket',['sleep','peek','tooth','smug'].includes(key))
  frame.toggleAttribute('data-motion',!!entries[key])
  frame.toggleAttribute('data-square',square.has(key))
  img.src=artPath(key)
  img.alt=entries[key]?.[0]||'扣总'
  mark(key)
}
function pop(kind){
  if(motion.matches)return
  const host=$('.kb-pop')
  host.replaceChildren()
  const ns='http://www.w3.org/2000/svg'
  for(let i=0;i<8;i++){
    const svg=document.createElementNS(ns,'svg'),use=document.createElementNS(ns,'use')
    use.setAttribute('href','#kb-'+kind)
    svg.append(use)
    svg.style.left=(i%2?65+i*2:28-i*2)+'%'
    svg.style.top=(43+i*5)+'%'
    svg.style.animationDelay=(i*38)+'ms'
    svg.style.setProperty('--shift',(i%2?1:-1)*(10+Math.random()*27)+'px')
    svg.addEventListener('animationend',()=>svg.remove(),{once:true})
    host.append(svg)
  }
}
const stories={
  100:['董事长上任','honey','审批回笼觉。','approved',
    ['energy-r','满电！本龙要批个大项目！'],
    ['boss-l','董事长签字，财务盖章。'],
    ['approved','带薪回笼觉。准了！']],
  95:['董事会买单','peach','去找财务报销。','welcome',
    ['deal-l','今天本龙请全公司喝奶茶！'],
    ['boss-r','等等，董事会怎么有这么多人？'],
    ['deal-r','每人一颗珍珠，排好队。']],
  90:['扣总开机','grape','导演要挑演员。','cast',
    ['action','今天本龙亲自演打工人！'],
    ['work-l','你，对，就第一排那个。'],
    ['cast','打工那段你来演。']],
  85:['迷路探险家','leaf','还没找到工位。','front',
    ['map','本龙发现了一条下班的近路。'],
    ['point','过桥，左转，再穿过这片云！'],
    ['fold','……怎么又回工位了。']],
  80:['龙角维修队','honey','修一下静音键。','human',
    ['fix-0','听说有人嫌本龙太吵？'],
    ['fix-1','小问题，一锤子就好！'],
    ['fix-2','糟了，敲掉的是静音键。']],
  75:['语音突袭','peach','耳朵要休息。','hard',
    ['phone-1','粉丝给本龙发了条哄睡语音。'],
    ['phone-3','前五十八秒都在数羊……'],
    ['phone-2','最后一秒，谁喊的起床！']],
  70:['回车键惨案','blue','撤回一份文件。','busy',
    ['key','周报写完了！发送！'],
    ['shock-r','等一下，刚刚发出去的是……'],
    ['gift','本龙的十八张自拍。']],
  65:['小龙破案','honey','去抓偷电贼。','lost',
    ['sleuth','谁偷走了本龙的电？'],
    ['shock-l','查到了，半夜三点有条搜索。'],
    ['smug','「龙睡不着可以数自己吗」']],
  60:['海底接线员','ocean','下海捞网线。','here',
    ['buoy','为收你这条消息，本龙都下海了。'],
    ['cable','接上了！快看你发了什么！'],
    ['phone-5','……就一个「哦」？']],
  55:['摸鱼被抓','leaf','去给鱼换水。','early',
    ['front','来，给你留了个前排！'],
    ['peek','老板来了记得挡住本龙。'],
    ['huff','你就是老板？那你怎么也在摸鱼！']],
  50:['奶茶分杯','peach','去补半杯奶茶。','choose',
    ['milk-r','还剩一半。奶茶也分你一半！'],
    ['hard','你问哪一半是你的？'],
    ['bowl','本龙喝奶茶，你拿杯子。']],
  45:['五秒午休','grape','再睡五秒。','again',
    ['cloud-l','本龙就眯五秒，帮忙数一下。'],
    ['sleep','一……二……'],
    ['cloud-r','怎么天都黑了？！']],
  40:['超长回复','blue','给键盘放假。','busy',
    ['work-r','刚给你写了八百字回复。'],
    ['phone-0','你说，回一个字就行？'],
    ['busy','阅。']],
  35:['精打细算','honey','核对本周工时。','nope',
    ['math-l','本龙算过了，还够用七天。'],
    ['wink-l','先别鼓掌，还有个小条件……'],
    ['tooth','前提是本龙周休七天。']],
  30:['省电悄悄话','grape','申请静音办公。','four',
    ['milk-l','嘘，本龙发明了省电说话法。'],
    ['wink-r','后半句，你看本龙眼色。'],
    ['catch','……没忍住，还是想抱你！']]
}
const storyFor=n=>n>=30?stories[5*Math.floor(n/5)]:null
const beats=[2300,2200,3800]
let storyFrame=0
function tellStory(frame){
  const story=storyFor(sample?.remaining)
  if(!story)return
  clearScene()
  storyFrame=frame
  const [name,line]=story[4+frame]
  show(name,line)
  $('#next-beat').hidden=false
  $('#next-beat').setAttribute('aria-label','下一幕，当前第 '+(frame+1)+' 幕，共 3 幕')
  $('#next-beat').dataset.beat=frame
  if(motion.matches)return
  const pic=hero.querySelector('.kb-pic')
  if(frame){
    const surprised=['shock-r','phone-2','fix-2','huff','cloud-r','boss-r'].includes(name)
    pic.animate(surprised?[{translate:'0 8px'},{translate:'0 -11px',offset:.43},{translate:'0 0'}]:
      [{opacity:.6,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:surprised?355:240,easing:'ease-out'})
    if(name==='fix-1')$('.kb-scene').animate([{translate:'0 0'},{translate:'-3px 2px'},{translate:'3px -1px'},{translate:'0 0'}],{duration:180,iterations:2})
    if(name==='catch'||name==='tooth')pop('heart')
    if(name==='gift'||name==='approved')pop('star')
  }
  function advanceFrame(){
    if(home.hidden)return
    if(album.open||!sheet.hidden||document.hidden){sceneTimer=setTimeout(advanceFrame,1000);return}
    tellStory((frame+1)%3)
  }
  sceneTimer=setTimeout(advanceFrame,frame===2?9000:beats[frame])
}
$('#next-beat').onclick=()=>tellStory((storyFrame+1)%3)
const moods=[
  ['math-l','有什么话，尽量合并成一句。','申请省电模式。','nope'],
  ['bowl','董事会，看看孩子吧。','本龙想歇一小会儿。','four'],
  ['two','最后这 2%，本龙想留着跟你说晚安。','批、个、假、呗。','four'],
  ['tears-l','桥洞还有空位吗？','打包被子，准备搬家。','qaq'],
  ['ghost','活还没干完，额度先下班了。','碗比本龙的脸还干净。','sit'],
  ['lost','本龙还在，电量表摸鱼去了。','电量表请假，本龙陪同。','again']
]
function moodOf(n){
  if(n===null)return 5
  if(n===0)return 4
  if(n<=1)return 3
  if(n===2)return 2
  return n<10?1:n<30?0:-1
}
let mood=5, sample, previous, reading=false, hold, pats=0, tea=0, taps=0, tapReset, drawPrev
let sceneTimer
function clearScene(){
  clearTimeout(sceneTimer)
  clearTimeout(hold)
  $('#next-beat').hidden=true
  $('.kb-pop').replaceChildren()
  sky.classList.remove('reviving')
}
function show(name,line){
  picture(hero,name)
  $('.kb-say').textContent=line??entries[name][1]
}
function rest(){
  clearScene()
  if(storyFor(sample?.remaining)){tellStory(0);return}
  const state=moods[mood]
  show(state[0],state[1])
  if(mood===3&&!motion.matches){
    sceneTimer=setTimeout(()=>{
      show('tears-r','本龙就剩这么点了，哭也得省着点。')
      sceneTimer=setTimeout(()=>show(state[0],state[1]),2900)
    },1700)
  }
}
function react(name,line,burst='star'){
  clearScene()
  show(name,line)
  pop(burst)
  hold=setTimeout(rest,name==='pat'?7300:5300)
}
function revive(){
  clearScene()
  show('here','在在在！本龙又有电啦！')
  if(!motion.matches){
    sky.classList.add('reviving')
    pop('star')
    const box=$('.kb-pop')
    for(let i=0;i<35;i++){
      const bit=document.createElement('i')
      bit.style.left=(1+Math.random()*98)+'%'
      bit.style.animationDelay=(Math.random()*1.6)+'s'
      bit.style.setProperty('--drift',(Math.random()*85-43)+'px')
      bit.addEventListener('animationend',()=>bit.remove(),{once:true})
      box.append(bit)
    }
  }
  sceneTimer=setTimeout(()=>{
    show('energy-r','满血复活！谁还有梦想没实现？')
    sky.classList.remove('reviving')
    sceneTimer=setTimeout(rest,6500)
  },2400)
}
const touches=[['pat'],['tooth','左边摸完了，右边也要！'],['huff','再盘就包浆啦！'],['peek','怎么停了？本龙也没说不行呀。'],['here'],['cloud-l','好了，现在轮到本龙摸摸你。']]
const drinks=[['milk-r','奶茶 +1，额度 +0。好喝，再来。'],['bowl','杯子太小，下回用这个。'],['milk-l','嘘，别告诉董事会本龙喝了几杯。'],['choose'],['smug','奶茶喝够了，欠你一个晚安。']]
function pet(){const [name,line]=touches[pats++%touches.length];react(name,line,'heart')}
$('.kb-pat').onclick=hero.onclick=pet
$('.kb-boba').onclick=()=>react(...drinks[tea++%drinks.length])
$('#draw').onclick=()=>{
  const bag=['front','early','busy','human','hard','cast','gift','choose','here','nope','qaq','sit','lost','ghost','four','bye','welcome','again','pat']
  const fresh=bag.filter(key=>!collected.has(key))
  const pool=fresh.length?fresh:bag.filter(key=>key!==drawPrev)
  const key=pool[Math.floor(Math.random()*pool.length)]
  drawPrev=key
  react(key)
}
function openAlbum(){
  const grid=$('#grid')
  const tip=$('#tip')
  grid.replaceChildren()
  $('#collection').textContent='已收集 '+collected.size+' / '+total+' 张 · 点亮的表情可以再看'
  tip.textContent=collected.size===total?'全部集齐！本龙封你为首席表情收藏家。':'试试连戳首页左上角的蓝云三次，董事会就开门了。'
  for(const [key,[label]] of Object.entries(entries)){
    const b=document.createElement('button'), title=document.createElement('b')
    b.type='button'
    if(collected.has(key)){
      const img=new Image()
      img.alt=''
      img.src=artPath(key,true)
      b.append(img)
      title.textContent=label
      b.onclick=()=>{album.close();react(key)}
    }else{
      b.disabled=true
      const lock=document.createElement('span')
      lock.textContent='?'
      b.append(lock)
      title.textContent=['approved','protest'].includes(key)?'董事会':'未遇见'
    }
    b.append(title)
    grid.append(b)
  }
  grid.append(tip)
  album.showModal()
  album.scrollTop=0
}
$('#album-open').onclick=openAlbum
$('#album-close').onclick=()=>album.close()
album.onclick=e=>{
  const b=album.getBoundingClientRect()
  if(e.target===album&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))album.close()
}
function toggleInfo(on){
  sheet.hidden=!on
  $('.kb-info').setAttribute('aria-expanded',String(on))
  for(const item of sky.children)if(item!==sheet)item.inert=on
  $('#shelf').inert=on
  $('#letter').inert=on
  $(on?'.kb-close':'.kb-info').focus({preventScroll:true})
}
$('.kb-info').onclick=()=>toggleInfo(true)
$('.kb-close').onclick=()=>toggleInfo(false)
sheet.onclick=e=>{if(e.target===sheet)toggleInfo(false)}
const seals=[['准了','本龙明天还能找你批假吗？','approved'],['带薪','等等，本龙还有工资？！','bye'],['双休','本龙宣布，这就是本周最佳股东。','again'],['加餐','给你留了半杯奶茶。','catch']]
let step=-1, refused=false, opener
function slip(){
  const ok=step>=0, seal=$('.kb-seal')
  seal.hidden=!ok
  if(ok){
    $('.kb-seal strong').textContent=seals[step][0]
    if(!motion.matches)seal.animate([{scale:1.8,opacity:.3},{scale:.95,opacity:1},{scale:1}],{duration:260})
  }
  const current=storyFor(sample?.remaining)||moods[mood]
  picture(sticker,ok?seals[step][2]:refused?'protest':current[3])
  $('.kb-reason').textContent=ok?'补个觉。':refused?'申请复议！':current[2]
  $('.kb-verdict').textContent=ok?seals[step][1]:refused?'不批？那本龙换个姿势再请一次。':'这张假条，股东批不批？'
  $('.kb-deny').textContent=ok?'撤章':refused?'重填':'驳回'
  $('.kb-allow span').textContent=ok?'再盖一章':refused?'改判准假':'盖章准假'
}
function meeting(trigger){
  opener=trigger
  step=-1
  refused=false
  clearScene()
  home.hidden=true
  leave.hidden=false
  slip()
  $('.back').focus({preventScroll:true})
}
function exitMeeting(){
  home.hidden=false
  leave.hidden=true
  const recent=step
  step=-1
  refused=false
  if(recent>=0)react('bye','本龙先撤啦，股东也早点休息！')
  else rest()
  if(opener&&!opener.hidden)opener.focus({preventScroll:true})
  else $('.logo').focus({preventScroll:true})
}
$('.back').onclick=exitMeeting
$('.kb-allow').onclick=()=>{refused=false;step=(step+1)%seals.length;slip()}
$('.kb-deny').onclick=()=>{refused=step===-1&&!refused;step=-1;slip()}
$('#letter').onclick=e=>meeting(e.currentTarget)
$('.logo').onclick=e=>{
  clearTimeout(tapReset)
  taps++
  if(taps>=3){taps=0;meeting(e.currentTarget);return}
  react(taps===1?'here':'wink-r',taps===1?'谁在敲门？再敲两下试试。':'再敲一下，董事会就开门了。')
  tapReset=setTimeout(()=>{taps=0},3800)
}
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||album.open)return
  if(!sheet.hidden)toggleInfo(false)
  else if(!leave.hidden)exitMeeting()
})
motion.onchange=()=>{rest();if(!leave.hidden)slip()}

const now=()=>Math.floor(Date.now()/1000)
const dateFmt=new Intl.DateTimeFormat('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Shanghai'})
const displayTime=sec=>dateFmt.format(sec*1000)
function tick(){
  if(!sample)return
  const {remaining:n,updatedAt,resetAt}=sample
  const sec=now()
  const age=updatedAt?Math.max(0,sec-updatedAt):null
  if(n!==null && (sec>=resetAt||age>=1200)){
    showReading({remaining:null,updatedAt,resetAt:null})
    return
  }
  const last=age===null?'暂无读数':age<60?'刚刚同步':age<3600?Math.floor(age/60)+' 分钟前同步':age<86400?Math.floor(age/3600)+' 小时前同步':'超过一天未同步'
  for(const label of document.querySelectorAll('.kb-sync'))label.textContent=last
  let full='等待同步',short='等待同步'
  if(n!==null){
    const m=Math.ceil((resetAt-sec)/60)
    const days=Math.floor(m/1440),hours=Math.floor(m%1440/60)
    full='预计 '+(days?days+' 天 '+hours+' 小时':(hours?hours+' 小时 ':'')+m%60+' 分钟')+'后重置'
    short=days?'约'+days+'天'+hours+'小时后':(hours?hours+'小时':'')+m%60+'分钟后'
  }
  $('#home .kb-reset').textContent=full
  $('#leave .kb-reset').textContent=short
  $('#sample-time').textContent=updatedAt?'上次同步 '+displayTime(updatedAt)+'（北京时间）':'尚未取得有效读数'
  $('#reset-time').textContent=resetAt?'预计重置 '+displayTime(resetAt)+'，以新读数为准。':'额度表在休息，稍后会自动再试。'
}
function showReading(next){
  const n=next.remaining
  sample=next
  const state=moodOf(n)
  if(n!==previous){
    const old=previous
    previous=n
    mood=state
    sky.dataset.story=storyFor(n)?.[1]||''
    sky.dataset.low=String(n!==null&&n<10)
    sky.dataset.fog=String(n===null)
    sky.dataset.empty=String(n===0)
    $('.bridge').toggleAttribute('hidden',n!==0)
    $('#letter').hidden=n===null||n>=10
    for(const num of document.querySelectorAll('.kb-num')){
      num.textContent=n===null?'—':String(n)
      if(n!==null){
        const small=document.createElement('small')
        small.textContent='%'
        num.append(small)
      }
    }
    $('.kb-capt').lastChild.nodeValue=n===null?'本周共享额度待同步':'本周共享额度剩余'
    $('#leave .kb-left span').textContent=n===null?'本周共享额度待同步':'本周共享额度剩余'
    track.firstElementChild.style.width=(n??0)+'%'
    if(n===null){track.removeAttribute('aria-valuenow');track.setAttribute('aria-hidden','true')}
    else{track.setAttribute('aria-valuenow',String(n));track.removeAttribute('aria-hidden')}
    if(!leave.hidden){clearScene();slip()}
    else if(n===100&&typeof old==='number'&&old<100)revive()
    else rest()
  }
  tick()
}
async function refresh(){
  if(reading)return
  reading=true
  try{
    const res=await fetch('./status.json'+'?m='+Math.floor(Date.now()/60000),{mode:'same-origin',credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(6500)})
    if(!res.ok)throw Error()
    const data=await res.json(),n=data.remaining
    if(n!==null&&(!Number.isInteger(n)||data.updatedAt>Math.floor(Date.now()/1000)+60||data.resetAt<=data.updatedAt||data.resetAt-data.updatedAt>604800||n<0||n>100||!Number.isInteger(data.updatedAt)||!Number.isInteger(data.resetAt)))throw Error()
    showReading(data)
  }catch{
    if(sample?.remaining!=null){tick();return}
    showReading({remaining:null,updatedAt:sample?.updatedAt||null,resetAt:null})
  }finally{reading=false}
}
refresh()
setInterval(()=>{if(!document.hidden)refresh()},30000)
setInterval(tick,10000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();refresh()}})
