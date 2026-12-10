import fs from'node:fs'
let a=process.argv,i=a[2]||'/input/'+fs.readdirSync('/input')[0],o=a[3]||'/output/'+i.split('/').pop().replace(/\.in$/,'.out'),l=(fs.readFileSync(i)+'').split('\n')
l.shift()
fs.mkdirSync(o.replace(/[^/]+$/,'')||'.',{recursive:true})
fs.writeFileSync(o,l.map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
