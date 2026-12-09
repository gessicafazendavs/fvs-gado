const fs=require("fs");
const F="portal/src/index.js";
let s=fs.readFileSync(F,"utf8");
const rd=p=>fs.readFileSync("tools/edits/"+p,"utf8").replace(/\n$/,"");
const steps=[["f1","r1"],["f2","r2"],["f3","r3"],["f4","r4"],["f5","r5"]];
const log=[];
for(const [fn,rn] of steps){
  const find=rd(fn), repl=rd(rn);
  const n=find?s.split(find).length-1:0;
  if(n!==1){ console.error("ABORT "+fn+": ocorrencias="+n+" (esperado 1)"); process.exit(2); }
  s=s.split(find).join(repl);
  log.push(fn+"->ok");
}
fs.writeFileSync(F,s);
console.log(log.join("  ")+"  bytes="+Buffer.byteLength(s));
