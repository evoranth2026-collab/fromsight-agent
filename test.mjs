import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js'
import {mkdtemp,readFile,writeFile,rm,link} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import sharp from 'sharp'
import assert from 'node:assert/strict'
const root=await mkdtemp(join(tmpdir(),'flow-test-')),c=new Client({name:'flow-test',version:'1'})
try{
 const sample=await sharp({create:{width:200,height:90,channels:3,background:'green'}}).png().toBuffer()
 for(const f of ['a.png','b.png'])await writeFile(join(root,f),sample)
 await c.connect(new StdioClientTransport({command:process.execPath,args:['server.mjs',root]}))
 const call=(name,files=['a.png','b.png'])=>c.callTool({name,arguments:name==='find_duplicates'?{files}:{files,format:'webp',maxEdge:80,deduplicate:true}})
 const tools=(await c.listTools()).tools
 assert.equal(tools.length,5)
 for(const {name} of tools){
  const result=await call(name)
  assert.ok(!result.isError)
  const x=JSON.parse(result.content[0].text)
  assert.deepEqual(x.duplicates,[[2,1]])
  if(name==='find_duplicates')assert.equal(x.folder,undefined)
  else{
   assert.equal(x.outputs.length,1)
   assert.equal((await sharp(await readFile(join(x.folder,x.outputs[0]))).metadata()).width,80)
   if(name==='prepare_transfer')assert.equal(x.sent,false)
  }
 }
 await link(join(root,'a.png'),join(root,'linked.png'))
 for(const path of ['../a.png','linked.png','C:\\a.png','missing.png'])assert.ok((await call('prepare_files',[path])).isError)
 assert.deepEqual(await readFile(join(root,'a.png')),sample)
 console.log('PASS real stdio SDK, 5 tools, input containment, originals preserved')
}finally{await c.close();await rm(root,{recursive:true,force:true,maxRetries:5})}
