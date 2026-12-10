import fs from'node:fs'
let a=process.argv,i=a[2]||'/input/'+fs.readdirSync('/input')[0],o=a[3]||'/output/'+i.split('/').pop().replace(/\.in$/,'.out'),l=fs.readFileSync(i,'utf8').split('\n'),r=[]
for(let k=1;k<=+l[0];k++)r.push(l[k].replace(/(.)\1*/g,m=>m.length+m[0]))
fs.mkdirSync(o.split('/').slice(0,-1).join('/')||'.',{recursive:true})
fs.writeFileSync(o,r.join('\n')+'\n')
