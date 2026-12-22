// Run after npm ci from a clean checkout. No credentials, website or user files.
import {cpSync,existsSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
const file='fromsight-flow.mcpb',out='bundle'
if(existsSync(out)||existsSync(file))throw Error('Use a clean build directory')
mkdirSync(out)
for(const x of ['LICENSE','manifest.json','server.mjs','package.json','node_modules'])cpSync(x,join(out,x),{recursive:true,filter:f=>!/[\\/](?:\.bin|\.cache|\.package-lock.json)$/.test(f)})
if(!process.argv.includes('--local')){
 for(const [os,cpu] of [['win32','x64'],['win32','arm64'],['darwin','arm64'],['darwin','x64'],['linux','arm64']]){
  const dir='target-'+os+'-'+cpu
  mkdirSync(dir)
  for(const f of ['package.json','package-lock.json'])cpSync(f,join(dir,f))
  execFileSync('npm',['ci','--ignore-scripts','--no-fund','--no-audit','--os='+os,'--cpu='+cpu],{cwd:dir,stdio:'inherit'})
  const img=join(dir,'node_modules','@img')
  for(const n of readdirSync(img))if(n.endsWith('-'+os+'-'+cpu))cpSync(join(img,n),join(out,'node_modules','@img',n),{recursive:true})
  if(!existsSync(join(out,'node_modules','@img','sharp-'+os+'-'+cpu)))throw Error('missing platform '+os+cpu)
 }
}
execFileSync('tar',process.platform==='win32'?['-a','-cf','package.zip','-C',out,'.']:['--version'])
if(process.platform==='win32')cpSync('package.zip',file)
else execFileSync('zip',['-qr','../'+file,'.'],{cwd:out})
const sha=createHash('sha256').update(readFileSync(file)).digest('hex')
const repo='https://github.com/evoranth2026-collab/fromsight-agent'
const {version}=JSON.parse(readFileSync('manifest.json'))
const entry={$schema:'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',name:'io.github.evoranth2026-collab/fromsight-flow',title:'FromSight Flow',description:'Resize, convert, number and deduplicate local photos in a dedicated folder before sharing.',repository:{url:repo,source:'github'},websiteUrl:'https://fromsight.com/developers',version,packages:[{registryType:'mcpb',identifier:repo+'/releases/download/v'+version+'/'+file,fileSha256:sha,transport:{type:'stdio'}}]}
writeFileSync('server.json',JSON.stringify(entry,null,2)+'\n')
console.log(sha)
