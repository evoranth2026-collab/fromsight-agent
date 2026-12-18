import {readFile,writeFile,stat} from 'node:fs/promises'
import {extname} from 'node:path'
import sharp from 'sharp'
const [cmd,src,dst,edge='1600']=process.argv.slice(2)
const formats=new Map([['.jpg','jpeg'],['.jpeg','jpeg'],['.webp','webp'],['.png','png']])
function format(path){
 const f=formats.get(extname(path).toLowerCase())
 if(!f)throw Error('Expected JPEG, PNG or WebP')
 return f
}
async function api(path,method='GET',body){
 const token=process.env.FLOW_LOCAL_TOKEN
 if(!/^fsl_[a-f0-9]{64}$/.test(token))throw Error('Set FLOW_LOCAL_TOKEN securely')
 const r=await fetch('http://127.0.0.1:47836/api/v1/'+path,{redirect:'error',method,body,signal:AbortSignal.timeout(60000),
 headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'image/'+format(src)}:{})}})
 if(!r.ok)throw Error('HTTP '+r.status)
 return r
}
async function main(){
 if(cmd==='host'&&dst&&dst!=='s3')throw Error('Expected s3 or no destination')
 if(cmd==='list')return (await api('images')).json()
 if(cmd==='revoke'&&/^[a-f0-9]{32}$/.test(src))return (await api('images/'+src,'DELETE')).json()
 if(!['local','optimize','host'].includes(cmd)||!src||(!dst&&cmd!=='host'))throw Error('Usage: local|optimize IN OUT [EDGE], host IN [s3], list, revoke ID')
 const width=Number(edge)
 if(!Number.isInteger(width)||width<64||width>3000)throw Error('Edge must be 64–3000')
 format(src)
 if(cmd==='local'){
 const image=sharp(src,{limitInputPixels:64000000})
 if(!['jpeg','png','webp'].includes((await image.metadata()).format))throw Error('Unsupported image')
 const pipeline=image.rotate().resize(width,width,{fit:'inside',withoutEnlargement:true})
 if(format(dst)==='jpeg')pipeline.flatten({background:'#fff'})
 const data=await pipeline.toFormat(format(dst),{quality:82}).toBuffer()
 await writeFile(dst,data,{flag:'wx'})
 }else{
 const info=await stat(src)
 if(!info.isFile()||info.size>8000000)throw Error('Expected a file up to 8 MB')
 const path=cmd==='host'?(dst==='s3'?'images?store=s3':'images'):'optimize?width='+width+'&format='+format(dst).replace('jpeg','jpg')
 const r=await api(path,'POST',await readFile(src))
 if(cmd==='host')return r.json()
 await writeFile(dst,new Uint8Array(await r.arrayBuffer()),{flag:'wx'})
 }
 return {output:dst}
}
main().then(x=>console.log(JSON.stringify(x))).catch(e=>{console.error(e.message);process.exitCode=1})


