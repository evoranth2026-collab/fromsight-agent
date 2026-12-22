import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {z} from 'zod'
import sharp from 'sharp'
import {realpath,open,mkdtemp,writeFile,lstat} from 'node:fs/promises'
import {isAbsolute,join,parse} from 'node:path'
import {createHash} from 'node:crypto'

const dir=process.argv[2]
if(!dir||!isAbsolute(dir))throw Error('Supply an absolute path to a dedicated input folder')
const root=await realpath(dir)
if(root===parse(root).root||!(await lstat(root)).isDirectory())throw Error('Choose a dedicated folder')
const server=new McpServer({name:'fromsight-flow',version:'1.4.0'})
const names=z.array(z.string().regex(/^[^/\\:\x00-\x1f<>|?*]{1,180}\.(png|jpe?g|webp)$/i)
.refine(n=>!n.startsWith('.')&&!/^(con|prn|aux|nul|com\d|lpt\d)\./i.test(n))).min(1).max(100)
const settings={files:names,prefix:z.string().regex(/^[a-zA-Z0-9_-]{1,40}$/).default('Flow'),
 format:z.enum(['jpeg','png','webp','original']).default('original'),quality:z.number().int().min(1).max(100).default(82),
 maxEdge:z.number().int().min(64).max(4096).optional(),deduplicate:z.boolean().default(false)}
const reply=(data,isError=false)=>({content:[{type:'text',text:JSON.stringify(data)}],isError})
let busy=false
async function run(o,mode){
 if(busy)return reply({error:'busy'},true)
 busy=true
 let folder
 try{
  const seen=new Map(),outputs=[],duplicates=[]
  let inputBytes=0,outputBytes=0
  for(const [index,name] of o.files.entries()){
   const path=join(root,name),st=await lstat(path)
   if(!st.isFile()||st.nlink!==1||await realpath(path)!==path||st.size>33554432||st.size+inputBytes>268435456)throw Error()
   const f=await open(path,'r')
   let data
   try{
    const actual=await f.stat()
    if(actual.ino!==st.ino||actual.dev!==st.dev||actual.size!==st.size)throw Error()
    data=await f.readFile()
   }finally{await f.close()}
   inputBytes+=data.length
   if(!['89504e47','ffd8ff','52494646'].some(sig=>data.subarray(0,4).toString('hex').startsWith(sig)))throw Error()
   const img=sharp(data,{limitInputPixels:24000000}),meta=await img.metadata()
   if(!['jpeg','png','webp'].includes(meta.format)||meta.pages>1||meta.width*meta.height>24000000)throw Error()
   const hash=createHash('sha256').update(data).digest('hex')
   if(seen.has(hash)){
    duplicates.push([index+1,seen.get(hash)])
    if(o.deduplicate)continue
   }else seen.set(hash,index+1)
   if(mode==='find_duplicates')continue
   const fmt=o.format==='original'?meta.format:o.format
   if(o.format!=='original'||o.maxEdge||mode==='compress_images'){
    img.rotate()
    if(o.maxEdge)img.resize(o.maxEdge,o.maxEdge,{fit:'inside',withoutEnlargement:true})
    if(fmt==='jpeg')img.flatten({background:'#fff'})
    data=await img.toFormat(fmt,fmt==='png'?{compressionLevel:9}:{quality:o.quality}).toBuffer()
   }
   outputBytes+=data.length
   if(outputBytes>268435456)throw Error()
   folder??=await mkdtemp(join(root,'Flow-'))
   const file=o.prefix+'-'+String(outputs.length+1).padStart(3,'0')+'.'+fmt
   await writeFile(join(folder,file),data,{flag:'wx',mode:0o600})
   outputs.push(file)
  }
  return reply({inputBytes,outputBytes,duplicates,folder,outputs,...(mode==='prepare_transfer'?{status:'review_required',open:'https://fromsight.com/drop',sent:false}:{})})
 }catch{return reply({error:'Check names, still image format and limits. No files sent.',partialFolder:folder},true)}
 finally{busy=false}
}
for(const [name,description] of Object.entries({
 find_duplicates:'Report exact duplicate image pairs by 1-based position without writing files.',
 prepare_files:'Create numbered image copies in a fresh local folder. Original keeps bytes unless resized.',
 compress_images:'Re-encode still images, optionally resize. PNG compression is lossless.',
 convert_images:'Convert to the requested image format in a new folder.',
 prepare_transfer:'Stage numbered copies for user review and manual selection in FromSight. Does not send.'
})){
 const inputSchema=name==='find_duplicates'?{files:names}:name==='convert_images'?{...settings,format:z.enum(['webp','png','jpeg'])}:settings
 server.registerTool(name,{description,inputSchema,annotations:{readOnlyHint:name==='find_duplicates',destructiveHint:false,openWorldHint:false}},args=>run(args,name))
}
await server.connect(new StdioServerTransport())
