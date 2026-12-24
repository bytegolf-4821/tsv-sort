import{readdirSync as d,readFileSync as r,writeFileSync as w}from'fs'
let e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',f=d(i)[0],a=(r(i+'/'+f)+'').split`\n`
a.pop()
let m=Math.max(1,...((a+'').match(/\d+/g)||[]).map(t=>t.replace(/^0+/,'').length))
w(o+'/'+f.slice(0,-2)+'out',a.map(x=>[x.split`\t`[1].replace(/\d+/g,t=>t.replace(/^0+/,'').padStart(m,0)),x]).sort((p,q)=>(p[0]>q[0])-(p[0]<q[0])).map(x=>x[1]).join`\n`+'\n')
