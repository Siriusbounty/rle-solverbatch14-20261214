import e from'fs'
let[i]=e.readdirSync('/input');e.writeFileSync('/output/'+i.replace(/in$/,'out'),(''+e.readFileSync('/input/'+i)).replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))