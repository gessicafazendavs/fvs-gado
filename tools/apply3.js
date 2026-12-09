const fs=require("fs");const F="portal/src/index.js";let s=fs.readFileSync(F,"utf8");
const rd=p=>fs.readFileSync("tools/edits3/"+p,"utf8").replace(/\n$/,"");
for(const [f,r] of [["f1","r1"],["f2","r2"],["f3","r3"]]){const find=rd(f),repl=rd(r);const n=s.split(find).length-1;if(n!==1){console.error("ABORT "+f+" ocor="+n);process.exit(2);}s=s.split(find).join(repl);console.log(f+"->ok");}
fs.writeFileSync(F,s);console.log("bytes="+Buffer.byteLength(s));
