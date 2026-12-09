const fs=require("fs");
const s=fs.readFileSync(process.argv[2],"utf8");
const p=process.argv[3];const W=Number(process.argv[4]||260);
let i=-1,n=0;
while((i=s.indexOf(p,i+1))>=0 && n<12){console.log("\n--- idx="+i+" ---");console.log(JSON.stringify(s.slice(i-30,i+W)));n++;}
console.log("\nTOTAL="+n);
