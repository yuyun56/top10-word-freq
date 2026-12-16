import {readFileSync,readdirSync} from 'fs';
let buf;
try{buf=readFileSync(0);}catch{buf=Buffer.alloc(0);}
if(!buf.length){try{const f=readdirSync('/input').filter(x=>x.endsWith('.in')).sort()[0];if(f)buf=readFileSync('/input/'+f);}catch{}}
const counts=new Map();
let start=-1;
for(let i=0;i<=buf.length;i++){
  const c=i<buf.length?buf[i]:32;
  if(c>32){if(start<0)start=i;}
  else if(start>=0){
    const w=buf.toString('latin1',start,i);
    counts.set(w,(counts.get(w)||0)+1);
    start=-1;
  }
}
const top=[];
for(const [w,c] of counts){
  let i=top.length;
  if(i===10&&!(c>top[9][1]||(c===top[9][1]&&w<top[9][0])))continue;
  while(i>0&&(c>top[i-1][1]||(c===top[i-1][1]&&w<top[i-1][0])))i--;
  top.splice(i,0,[w,c]);
  if(top.length>10)top.pop();
}
process.stdout.write(top.map(([w,c])=>w+' '+c).join('\n')+(top.length?'\n':''));
