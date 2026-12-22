if(location.pathname==='/drop'){
 const claim=async id=>{
  const payload=await chrome.runtime.sendMessage({id})
  window.postMessage({kind:'flow-quick-140',payload},location.origin)
 }
 chrome.runtime.onMessage.addListener(({id},sender,respond)=>{
  if(sender.id!==chrome.runtime.id||document.querySelector('#shareTray:not([hidden])'))return
  respond(true);claim(id)
 })
 const id=location.hash.match(/^#quick=([a-f0-9-]{36})$/)?.[1]
 if(id)window.addEventListener('DOMContentLoaded',()=>claim(id),{once:true})
}
