const zh=chrome.i18n.getUILanguage().startsWith('zh')
const url='https://fromsight.com/drop'+(zh?'?lang=zh':'')
chrome.runtime.onInstalled.addListener(async()=>{
 await chrome.contextMenus.removeAll()
 for(const [id,en,cn] of [['selection','selection','选中文字'],['image','image','图片'],['link','link','链接'],['page','page URL','当前网址']])
  chrome.contextMenus.create({id,title:zh?'用 FromSight 分享'+cn:'Share '+en+' with FromSight',contexts:[id],documentUrlPatterns:['http://*/*','https://*/*']})
})
function safe(s){
 try{const u=new URL(s);return /^https?:$/.test(u.protocol)&&!u.username&&!u.password&&s.length<=4096?s:''}catch{return ''}
}
async function stage(payload){
 const id=crypto.randomUUID()
 const key='share-'+id
 if(!payload.data&&!payload.text||payload.text?.length>4096||payload.data?.length>7500000)payload={error:true}
 await chrome.storage.session.set({[key]:{payload,until:Date.now()+60000}})
 try{
  const [target]=await chrome.tabs.query({url:'https://fromsight.com/drop*',currentWindow:true})
  if(target&&new URL(target.url).pathname==='/drop'){
   const ack=await chrome.tabs.sendMessage(target.id,{id}).catch(()=>null)
   if(ack){await chrome.tabs.update(target.id,{active:true});return}
  }
  await chrome.tabs.create({url:url+'#quick='+id})
 }finally{
  const all=await chrome.storage.session.get(null)
  await chrome.storage.session.remove(Object.keys(all).filter(k=>all[k].until<Date.now()))
  setTimeout(()=>chrome.storage.session.remove(key),61000)
 }
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{
 if(!s.url||new URL(s.url).origin!=='https://fromsight.com'||new URL(s.url).pathname!=='/drop'||s.frameId!==0||!/^[a-f0-9-]{36}$/.test(m.id))return
 const k='share-'+m.id
 chrome.storage.session.get(k).then(async v=>{
  await chrome.storage.session.remove(k)
  reply(v[k]?.until>Date.now()?v[k].payload:{error:true})
 })
 return true
})
chrome.contextMenus.onClicked.addListener(async(i,t)=>{
 if(i.menuItemId==='image'){
  try{
   const [{result}]=await chrome.scripting.executeScript({target:{tabId:t.id,frameIds:[i.frameId??0]},args:[i.srcUrl],func:src=>{
    const img=Array.from(document.images).find(x=>x.currentSrc===src)
    if(!img||!img.naturalWidth||img.naturalWidth*img.naturalHeight>12000000)return
    const c=document.createElement('canvas')
    c.width=img.naturalWidth;c.height=img.naturalHeight
    c.getContext('2d').drawImage(img,0,0)
    const data=c.toDataURL()
    return data.length<7500000?data:null
   }})
   if(result)return stage({data:result})
  }catch{}
  return stage({text:safe(i.srcUrl)})
 }
 return stage({text:i.menuItemId==='selection'?i.selectionText:safe(i.menuItemId==='link'?i.linkUrl:i.pageUrl)})
})
chrome.action.onClicked.addListener(async tab=>{
 if(!safe(tab.url)||!tab.active)return
 try{
  const data=await chrome.tabs.captureVisibleTab(tab.windowId,{format:'png'})
  const [current]=await chrome.tabs.query({active:true,windowId:tab.windowId})
  if(current?.id===tab.id&&current.url===tab.url)await stage({data})
 }catch{await stage({error:true})}
})
