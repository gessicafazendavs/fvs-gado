const fs=require("fs");
const s=fs.readFileSync(process.argv[2],"utf8");
const pats=process.argv.slice(3);
for(const p of pats){
  const idx=s.indexOf(p);
  console.log("\n===== ["+p+"] idx="+idx+" =====");
  if(idx>=0) console.log(JSON.stringify(s.slice(idx-20, idx+420)));
}
